# =============================================================
# Shylendra Electronics — Start Local PostgreSQL Server
# Run this every time you start working on the project
# Usage: .\scripts\start-postgres.ps1
# =============================================================

$pg   = "C:\Users\LENOVO\Downloads\pgsql\bin"
$data = "C:\Users\LENOVO\Downloads\pgsql\data"

Write-Host ""
Write-Host "Starting PostgreSQL server..." -ForegroundColor Cyan

# Check if already running
$already = netstat -an | findstr ":5432"
if ($already) {
    Write-Host "PostgreSQL is already running on port 5432!" -ForegroundColor Green
    exit 0
}

$proc = Start-Process -FilePath "$pg\postgres.exe" `
    -ArgumentList "-D `"$data`"" `
    -WindowStyle Hidden `
    -PassThru

Start-Sleep -Seconds 5

$check = netstat -an | findstr ":5432"
if ($check) {
    Write-Host "PostgreSQL started! PID: $($proc.Id)" -ForegroundColor Green
    Write-Host "Listening on 127.0.0.1:5432" -ForegroundColor Gray
} else {
    Write-Host "Failed to start PostgreSQL. Check the data directory." -ForegroundColor Red
}
