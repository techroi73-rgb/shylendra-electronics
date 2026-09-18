-- =============================================================
-- Shylendra Electronics — Local PostgreSQL Setup Script
-- Run this as the PostgreSQL superuser (postgres)
-- =============================================================

-- 1. Create user
DO $$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_catalog.pg_roles WHERE rolname = 'shyle879') THEN
    CREATE USER shyle879 WITH PASSWORD 'mhYwv0VQC8NF3ioX9ZJ5mBazV';
    RAISE NOTICE 'User shyle879 created.';
  ELSE
    RAISE NOTICE 'User shyle879 already exists — skipping.';
  END IF;
END
$$;

-- 2. Create database
SELECT 'CREATE DATABASE shyle879 OWNER shyle879'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'shyle879')\gexec

-- 3. Grant privileges
GRANT ALL PRIVILEGES ON DATABASE shyle879 TO shyle879;
