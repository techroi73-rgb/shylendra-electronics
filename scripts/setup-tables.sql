-- =============================================================
-- Shylendra Electronics — Full Table Schema + Seed Data
-- Run this connected to the shyle879 database
-- ALL tables are created with IF NOT EXISTS — safe to re-run
-- =============================================================

-- -------------------------------------------------------
-- 1. Storage Buckets
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS storage_buckets (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  public BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- -------------------------------------------------------
-- 2. Storage Files (Binary blobs in PostgreSQL)
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS storage_files (
  id VARCHAR(255) PRIMARY KEY,
  bucket_id VARCHAR(64) NOT NULL REFERENCES storage_buckets(id) ON DELETE CASCADE,
  filename VARCHAR(255) NOT NULL,
  original_name VARCHAR(255) NOT NULL,
  mime_type VARCHAR(128) NOT NULL,
  size BIGINT NOT NULL,
  data BYTEA NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- -------------------------------------------------------
-- 3. Products Catalog
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS products (
  id VARCHAR(255) PRIMARY KEY,
  slug VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(255) NOT NULL,
  brand VARCHAR(255) DEFAULT '',
  image TEXT,
  gallery TEXT[] DEFAULT '{}',
  description TEXT NOT NULL,
  overview TEXT,
  features TEXT[] DEFAULT '{}',
  specs JSONB DEFAULT '[]',
  applications TEXT[] DEFAULT '{}',
  industries TEXT[] DEFAULT '{}',
  downloads JSONB DEFAULT '[]',
  featured BOOLEAN DEFAULT false,
  power_sector_category VARCHAR(100),
  railway_category VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- -------------------------------------------------------
-- 4. Brands  (includes slug, country, featured used by API)
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS brands (
  id VARCHAR(255) PRIMARY KEY,
  slug VARCHAR(255) UNIQUE,
  name VARCHAR(255) NOT NULL,
  logo TEXT,
  country VARCHAR(100) DEFAULT '',
  description TEXT,
  website VARCHAR(255),
  featured BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- -------------------------------------------------------
-- 5. Industries
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS industries (
  id VARCHAR(255) PRIMARY KEY,
  slug VARCHAR(255) UNIQUE,
  name VARCHAR(255) NOT NULL,
  tagline VARCHAR(500) DEFAULT '',
  description TEXT DEFAULT '',
  banner_image TEXT DEFAULT '',
  icon_name VARCHAR(100) DEFAULT 'Zap',
  applications TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- -------------------------------------------------------
-- 6. Site Settings  (key-value store)
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS site_settings (
  key VARCHAR(100) PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- -------------------------------------------------------
-- 7. Services
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS services (
  id VARCHAR(255) PRIMARY KEY,
  slug VARCHAR(255) UNIQUE NOT NULL,
  route VARCHAR(255) NOT NULL,
  title VARCHAR(255) NOT NULL,
  short_desc TEXT NOT NULL,
  overview TEXT NOT NULL,
  image TEXT,
  provides TEXT[] DEFAULT '{}',
  benefits TEXT[] DEFAULT '{}',
  process JSONB DEFAULT '[]',
  industries TEXT[] DEFAULT '{}',
  product_categories TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- -------------------------------------------------------
-- 8. Projects / Case Studies
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS projects (
  id VARCHAR(255) PRIMARY KEY,
  slug VARCHAR(255) UNIQUE NOT NULL,
  title VARCHAR(255) NOT NULL,
  industry VARCHAR(255) NOT NULL,
  service_type VARCHAR(255),
  product_category VARCHAR(255),
  client_type VARCHAR(255),
  image TEXT,
  challenge TEXT NOT NULL,
  solution TEXT NOT NULL,
  result TEXT NOT NULL,
  products_used TEXT[] DEFAULT '{}',
  services_provided TEXT[] DEFAULT '{}',
  results_achieved TEXT[] DEFAULT '{}',
  gallery TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- -------------------------------------------------------
-- 9. Contact Inquiries
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS contact_inquiries (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  company VARCHAR(255),
  service_or_product VARCHAR(255),
  message TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'new',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- -------------------------------------------------------
-- 10. Job Openings
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS job_openings (
  id VARCHAR(255) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  department VARCHAR(255) NOT NULL,
  location VARCHAR(255) NOT NULL,
  type VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  requirements TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- -------------------------------------------------------
-- 11. Job Applications
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS job_applications (
  id SERIAL PRIMARY KEY,
  job_id VARCHAR(255) REFERENCES job_openings(id) ON DELETE SET NULL,
  job_title VARCHAR(255),
  applicant_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  resume_file_id VARCHAR(255),
  resume_url TEXT,
  message TEXT,
  status VARCHAR(50) DEFAULT 'submitted',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- -------------------------------------------------------
-- 12. Admin Users
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS admin_users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- =============================================================
-- SEED DATA
-- =============================================================

-- Storage buckets
INSERT INTO storage_buckets (id, name, public)
VALUES ('media', 'Media Uploads Bucket', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO storage_buckets (id, name, public)
VALUES ('resumes', 'Job Resumes Bucket', false)
ON CONFLICT (id) DO NOTHING;

-- Default site settings
INSERT INTO site_settings (key, value) VALUES
  ('company_name',    'Shylendra Electronics'),
  ('contact_email',   'info@shylendraelectronics.in'),
  ('contact_phone',   '+91 98451 86114'),
  ('landline_number', '+91-80-26633195'),
  ('whatsapp_number', '+91 98451 86114'),
  ('office_address',  '3rd Floor, 52, 9th Main Rd, Jaya Nagar 1st Block, Jayanagar 3rd Block, Jayanagar, Bengaluru, Karnataka 560011, India'),
  ('working_hours',   'Monday – Saturday: 9:00 AM – 6:30 PM'),
  ('google_maps_url', 'https://www.google.com/maps?q=3rd+Floor,+52,+9th+Main+Rd,+Jayanagar,+Bengaluru,+Karnataka+560011&output=embed')
ON CONFLICT (key) DO NOTHING;

-- Default admin user  (username: shylendraelectronics@gmail.com | password: ShylendraElectronics@2026)
INSERT INTO admin_users (username, password_hash, email, role)
VALUES (
  'shylendraelectronics@gmail.com',
  '$2b$10$wE9923i/bL1sO5h3eF4zdeH.p79vC0bZ.d3YcZl8lO1rL2PzN7n3.',
  'shylendraelectronics@gmail.com',
  'admin'
)
ON CONFLICT (username) DO NOTHING;

-- Grant permissions to app user
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO shyle879;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO shyle879;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO shyle879;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO shyle879;

\echo ''
\echo '==================================================='
\echo '  ALL TABLES CREATED SUCCESSFULLY!'
\echo '  Admin login -> username: shylendraelectronics@gmail.com | password: ShylendraElectronics@2026'
\echo '==================================================='
