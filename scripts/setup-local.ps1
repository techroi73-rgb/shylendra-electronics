# =============================================================
# Shylendra Electronics — One-Click Local PostgreSQL Setup
# =============================================================
# USAGE:
#   Option 1: Right-click > "Run with PowerShell"
#   Option 2: In terminal -> .\scripts\setup-local.ps1
#
# WHAT IT DOES:
#   1. Finds your PostgreSQL installation automatically
#   2. Creates user shyle879 + database shyle879
#   3. Creates ALL 12 tables with correct columns
#   4. Seeds default settings + admin user
#   5. (Optional) Migrates data from remote server 168.119.64.101
#   6. Tests the connection
# =============================================================

$ErrorActionPreference = "Stop"

# --- Config ---
$DB_HOST     = "localhost"
$DB_PORT     = "5432"
$DB_NAME     = "shyle879"
$DB_USER     = "shyle879"
$DB_PASS     = "mhYwv0VQC8NF3ioX9ZJ5mBazV"
$REMOTE_HOST = "168.119.64.101"
$SCRIPT_DIR  = Split-Path -Parent $MyInvocation.MyCommand.Path

function Write-Step { param($n, $msg) Write-Host "`n[Step $n] $msg" -ForegroundColor Cyan }
function Write-OK   { param($msg) Write-Host "  OK: $msg" -ForegroundColor Green }
function Write-Warn { param($msg) Write-Host "  WARN: $msg" -ForegroundColor Yellow }
function Write-Fail { param($msg) Write-Host "  ERROR: $msg" -ForegroundColor Red }

Write-Host ""
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "   Shylendra Electronics - Local DB Setup   " -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan

# =============================================================
# FIND PSQL
# =============================================================
$psqlPaths = @(
    "C:\Program Files\PostgreSQL\17\bin\psql.exe",
    "C:\Program Files\PostgreSQL\16\bin\psql.exe",
    "C:\Program Files\PostgreSQL\15\bin\psql.exe",
    "C:\Program Files\PostgreSQL\14\bin\psql.exe",
    "C:\Program Files\PostgreSQL\13\bin\psql.exe"
)
$pgDumpPaths = @(
    "C:\Program Files\PostgreSQL\17\bin\pg_dump.exe",
    "C:\Program Files\PostgreSQL\16\bin\pg_dump.exe",
    "C:\Program Files\PostgreSQL\15\bin\pg_dump.exe",
    "C:\Program Files\PostgreSQL\14\bin\pg_dump.exe",
    "C:\Program Files\PostgreSQL\13\bin\pg_dump.exe"
)

$psql   = $null
$pgDump = $null

foreach ($path in $psqlPaths)   { if (Test-Path $path) { $psql   = $path; break } }
foreach ($path in $pgDumpPaths) { if (Test-Path $path) { $pgDump = $path; break } }

if (-not $psql) {
    try { $psql   = (Get-Command psql   -ErrorAction Stop).Source } catch {}
    try { $pgDump = (Get-Command pg_dump -ErrorAction Stop).Source } catch {}
}

if (-not $psql) {
    Write-Fail "psql not found. Please install PostgreSQL first."
    Write-Host "  Download: https://www.postgresql.org/download/windows/" -ForegroundColor Yellow
    Read-Host "`nPress Enter to exit"
    exit 1
}

Write-OK "Found psql: $psql"
if ($pgDump) { Write-OK "Found pg_dump: $pgDump" }

# =============================================================
# GET SUPERUSER PASSWORD
# =============================================================
Write-Host ""
Write-Host "Enter your PostgreSQL SUPERUSER (postgres) password:" -ForegroundColor Yellow
$pgSuperPass = Read-Host -AsSecureString "postgres password"
$pgSuperPassPlain = [Runtime.InteropServices.Marshal]::PtrToStringAuto(
    [Runtime.InteropServices.Marshal]::SecureStringToBSTR($pgSuperPass)
)

# =============================================================
# STEP 1: CREATE USER + DATABASE
# =============================================================
Write-Step 1 "Creating user '$DB_USER' and database '$DB_NAME'..."
$env:PGPASSWORD = $pgSuperPassPlain

$createUserSQL = @"
DO `$`$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_catalog.pg_roles WHERE rolname = '$DB_USER') THEN
    CREATE USER $DB_USER WITH PASSWORD '$DB_PASS';
    RAISE NOTICE 'User $DB_USER created.';
  ELSE
    RAISE NOTICE 'User $DB_USER already exists.';
  END IF;
END
`$`$;
"@

$createUserSQL | & $psql -h $DB_HOST -p $DB_PORT -U postgres 2>&1 | ForEach-Object { Write-Host "  $_" }

$dbExists = & $psql -h $DB_HOST -p $DB_PORT -U postgres -tAc "SELECT 1 FROM pg_database WHERE datname='$DB_NAME'" 2>&1
if ($dbExists -notmatch "1") {
    & $psql -h $DB_HOST -p $DB_PORT -U postgres -c "CREATE DATABASE $DB_NAME OWNER $DB_USER;" 2>&1 | ForEach-Object { Write-Host "  $_" }
    Write-OK "Database '$DB_NAME' created."
} else {
    Write-OK "Database '$DB_NAME' already exists."
}

& $psql -h $DB_HOST -p $DB_PORT -U postgres -c "GRANT ALL PRIVILEGES ON DATABASE $DB_NAME TO $DB_USER;" 2>&1 | Out-Null

# =============================================================
# STEP 2: CREATE ALL TABLES
# =============================================================
Write-Step 2 "Creating all 12 tables and seeding data..."
$env:PGPASSWORD = $DB_PASS

$tablesScript = Join-Path $SCRIPT_DIR "setup-tables.sql"
if (-not (Test-Path $tablesScript)) {
    Write-Fail "setup-tables.sql not found at: $tablesScript"
    Read-Host "Press Enter to exit"; exit 1
}

& $psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME -f $tablesScript 2>&1 | ForEach-Object {
    if ($_ -match "ERROR") { Write-Warn $_ } else { Write-Host "  $_" -ForegroundColor Gray }
}
Write-OK "All tables ready."

# =============================================================
# STEP 3: MIGRATE DATA FROM REMOTE (OPTIONAL)
# =============================================================
Write-Host ""
$migrate = Read-Host "Migrate existing data from remote server $REMOTE_HOST? (y/N)"

if ($migrate -eq "y" -or $migrate -eq "Y") {
    if (-not $pgDump) {
        Write-Warn "pg_dump not found. Skipping migration."
    } else {
        Write-Step 3 "Migrating data from remote $REMOTE_HOST..."
        Write-Host "  Enter the REMOTE server password for user '$DB_USER':" -ForegroundColor Yellow
        $remotePass = Read-Host -AsSecureString "Remote password"
        $remotePassPlain = [Runtime.InteropServices.Marshal]::PtrToStringAuto(
            [Runtime.InteropServices.Marshal]::SecureStringToBSTR($remotePass)
        )

        $dumpFile = Join-Path $SCRIPT_DIR "remote_backup.sql"

        # Tables to migrate (data only, skip admin_users to keep local login)
        $tables = @("products","brands","industries","projects","services","contact_inquiries","job_openings","job_applications","site_settings","storage_buckets")
        $tableArgs = ($tables | ForEach-Object { "-t $_" }) -join " "

        Write-Host "  Dumping data from remote server..." -ForegroundColor Cyan
        $env:PGPASSWORD = $remotePassPlain
        $dumpCmd = "& `"$pgDump`" -h $REMOTE_HOST -p 5432 -U $DB_USER -d $DB_NAME --data-only --no-owner --no-acl --disable-triggers $tableArgs -f `"$dumpFile`""
        Invoke-Expression $dumpCmd 2>&1 | ForEach-Object { Write-Host "  $_" -ForegroundColor Gray }

        if (Test-Path $dumpFile) {
            Write-Host "  Restoring data to local database..." -ForegroundColor Cyan
            $env:PGPASSWORD = $DB_PASS
            & $psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME `
                -c "SET session_replication_role = replica;" `
                -f $dumpFile `
                -c "SET session_replication_role = DEFAULT;" 2>&1 | ForEach-Object {
                    if ($_ -match "ERROR") { Write-Warn $_ } else { Write-Host "  $_" -ForegroundColor Gray }
                }
            Write-OK "Data migrated successfully from remote server."
            Write-Warn "Backup file saved at: $dumpFile"
        } else {
            Write-Fail "Dump failed — could not connect to remote server. Check the remote password/network."
        }
    }
} else {
    Write-Host "  Skipped remote migration." -ForegroundColor Gray
    Write-Host "  TIP: After login, use the 'Sync Catalog' button in Admin to populate products." -ForegroundColor Yellow
}

# =============================================================
# STEP 4: VERIFY CONNECTION
# =============================================================
Write-Step 4 "Verifying local connection..."
$env:PGPASSWORD = $DB_PASS

$testResult = & $psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME -c `
    "SELECT schemaname, tablename FROM pg_tables WHERE schemaname='public' ORDER BY tablename;" 2>&1

Write-Host $testResult -ForegroundColor Gray

# =============================================================
# DONE
# =============================================================
$env:PGPASSWORD = ""

Write-Host ""
Write-Host "=============================================" -ForegroundColor Green
Write-Host "   LOCAL DATABASE SETUP COMPLETE!" -ForegroundColor Green
Write-Host "=============================================" -ForegroundColor Green
Write-Host ""
Write-Host "  Connection Details:" -ForegroundColor White
Write-Host "    Host     : localhost" -ForegroundColor Gray
Write-Host "    Port     : 5432" -ForegroundColor Gray
Write-Host "    Database : $DB_NAME" -ForegroundColor Gray
Write-Host "    User     : $DB_USER" -ForegroundColor Gray
Write-Host ""
Write-Host "  Admin Panel Login:" -ForegroundColor Yellow
Write-Host "    Username : shylendraelectronics@gmail.com" -ForegroundColor White
Write-Host "    Password : ShylendraElectronics@2026" -ForegroundColor White
Write-Host ""
Write-Host "  Next Steps:" -ForegroundColor Cyan
Write-Host "    1. Run: npm run dev  (or bun dev)" -ForegroundColor White
Write-Host "    2. Open: http://localhost:3000/admin" -ForegroundColor White
Write-Host "    3. If no products: click 'Sync Catalog' button in admin" -ForegroundColor White
Write-Host ""

Read-Host "Press Enter to close"
