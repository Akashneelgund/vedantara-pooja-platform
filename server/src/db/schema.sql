-- Vedantara Spiritual Services & Pooja Booking Platform
-- PostgreSQL Relational Schema (19 tables with FKs, constraints & indexes)
-- Uses built-in PostgreSQL 13+ gen_random_uuid() (compatible with both external Postgres and embedded PGlite)

-- 1. USERS
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(160) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin', 'pandit')),
  full_name VARCHAR(160) NOT NULL,
  phone VARCHAR(30),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. ADMINS
CREATE TABLE IF NOT EXISTS admins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  department VARCHAR(80) DEFAULT 'Operations',
  permissions JSONB NOT NULL DEFAULT '["all"]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. CUSTOMERS
CREATE TABLE IF NOT EXISTS customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  gotra VARCHAR(100),
  nakshatra VARCHAR(100),
  rashi VARCHAR(100),
  default_city VARCHAR(100),
  default_address TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. LOCATIONS
CREATE TABLE IF NOT EXISTS locations (
  id SERIAL PRIMARY KEY,
  city_name VARCHAR(100) NOT NULL,
  state_name VARCHAR(100) NOT NULL DEFAULT 'India',
  slug VARCHAR(120) UNIQUE NOT NULL,
  is_temple_destination BOOLEAN NOT NULL DEFAULT FALSE,
  temple_tag VARCHAR(100),
  temple_description TEXT,
  temple_poojas JSONB DEFAULT '[]'::jsonb,
  starting_price NUMERIC(10, 2),
  image_url TEXT,
  availability_note VARCHAR(160),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. LANGUAGES
CREATE TABLE IF NOT EXISTS languages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(60) UNIQUE NOT NULL,
  code VARCHAR(10) UNIQUE NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

-- 6. SERVICE CATEGORIES
CREATE TABLE IF NOT EXISTS service_categories (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(100) UNIQUE NOT NULL,
  name VARCHAR(120) NOT NULL,
  short_name VARCHAR(60) NOT NULL,
  description TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. SERVICES
CREATE TABLE IF NOT EXISTS services (
  id SERIAL PRIMARY KEY,
  category_id INT REFERENCES service_categories(id) ON DELETE SET NULL,
  slug VARCHAR(160) UNIQUE NOT NULL,
  name VARCHAR(200) NOT NULL,
  sanskrit_tag VARCHAR(200),
  short_desc TEXT NOT NULL,
  description TEXT NOT NULL,
  base_price NUMERIC(10, 2),
  samagri_price NUMERIC(10, 2) DEFAULT 1500,
  duration VARCHAR(80) NOT NULL,
  priests_count INT NOT NULL DEFAULT 1,
  is_enquiry_only BOOLEAN NOT NULL DEFAULT FALSE,
  is_popular BOOLEAN NOT NULL DEFAULT FALSE,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  rating_avg NUMERIC(3, 2) NOT NULL DEFAULT 4.90,
  reviews_count INT NOT NULL DEFAULT 0,
  image_url TEXT,
  fallback_image_url TEXT,
  priest_requirements TEXT,
  benefits JSONB NOT NULL DEFAULT '[]'::jsonb,
  procedure_steps JSONB NOT NULL DEFAULT '[]'::jsonb,
  samagri_items JSONB NOT NULL DEFAULT '[]'::jsonb,
  faqs JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. SERVICE <-> LANGUAGES JUNCTION
CREATE TABLE IF NOT EXISTS service_languages (
  service_id INT NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  language_id INT NOT NULL REFERENCES languages(id) ON DELETE CASCADE,
  PRIMARY KEY (service_id, language_id)
);

-- 9. SERVICE <-> LOCATIONS JUNCTION
CREATE TABLE IF NOT EXISTS service_locations (
  service_id INT NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  location_id INT NOT NULL REFERENCES locations(id) ON DELETE CASCADE,
  PRIMARY KEY (service_id, location_id)
);

-- 10. PANDITS & PUROHITS
CREATE TABLE IF NOT EXISTS pandits (
  id SERIAL PRIMARY KEY,
  user_id UUID UNIQUE REFERENCES users(id) ON DELETE SET NULL,
  slug VARCHAR(140) UNIQUE NOT NULL,
  name VARCHAR(160) NOT NULL,
  title VARCHAR(160) NOT NULL,
  experience_years INT NOT NULL DEFAULT 10,
  lineage VARCHAR(200),
  city VARCHAR(100) NOT NULL,
  specialties JSONB NOT NULL DEFAULT '[]'::jsonb,
  rating_avg NUMERIC(3, 2) NOT NULL DEFAULT 4.90,
  ceremonies_label VARCHAR(40) DEFAULT '500+',
  image_url TEXT,
  initials VARCHAR(8),
  is_verified BOOLEAN NOT NULL DEFAULT TRUE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. PANDIT <-> LANGUAGES JUNCTION
CREATE TABLE IF NOT EXISTS pandit_languages (
  pandit_id INT NOT NULL REFERENCES pandits(id) ON DELETE CASCADE,
  language_id INT NOT NULL REFERENCES languages(id) ON DELETE CASCADE,
  PRIMARY KEY (pandit_id, language_id)
);

-- 12. POOJA MATERIALS / SAMAGRI
CREATE TABLE IF NOT EXISTS pooja_materials (
  id SERIAL PRIMARY KEY,
  name VARCHAR(160) UNIQUE NOT NULL,
  item_count_label VARCHAR(80),
  description TEXT,
  price NUMERIC(10, 2) NOT NULL DEFAULT 0,
  stock_status VARCHAR(30) NOT NULL DEFAULT 'IN_STOCK',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 13. BOOKINGS
CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_code VARCHAR(32) UNIQUE NOT NULL,
  customer_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  service_id INT REFERENCES services(id) ON DELETE SET NULL,
  service_name_snapshot VARCHAR(200) NOT NULL,
  location_id INT REFERENCES locations(id) ON DELETE SET NULL,
  city_snapshot VARCHAR(100) NOT NULL,
  language_id INT REFERENCES languages(id) ON DELETE SET NULL,
  language_snapshot VARCHAR(60) NOT NULL,
  assigned_pandit_id INT REFERENCES pandits(id) ON DELETE SET NULL,
  venue_type VARCHAR(30) NOT NULL CHECK (venue_type IN ('home', 'office', 'temple', 'online')),
  ceremony_date DATE NOT NULL,
  time_slot VARCHAR(120) NOT NULL,
  samagri_option VARCHAR(20) NOT NULL CHECK (samagri_option IN ('complete', 'without', 'custom')),
  status VARCHAR(24) NOT NULL DEFAULT 'PENDING'
    CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED', 'ASSIGNED', 'COMPLETED', 'CANCELLED')),
  is_enquiry BOOLEAN NOT NULL DEFAULT FALSE,
  base_amount NUMERIC(10, 2) NOT NULL DEFAULT 0,
  samagri_amount NUMERIC(10, 2) NOT NULL DEFAULT 0,
  platform_fee NUMERIC(10, 2) NOT NULL DEFAULT 0,
  gst_amount NUMERIC(10, 2) NOT NULL DEFAULT 0,
  total_amount NUMERIC(10, 2) NOT NULL DEFAULT 0,
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 14. BOOKING DETAILS
CREATE TABLE IF NOT EXISTS booking_details (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID UNIQUE NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  full_name VARCHAR(160) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  email VARCHAR(160) NOT NULL,
  gotra VARCHAR(100),
  nakshatra VARCHAR(100),
  address TEXT,
  custom_samagri_note TEXT,
  special_instructions TEXT,
  e_pooja_mode VARCHAR(20),
  prasad_shipping_city VARCHAR(160)
);

-- 15. PAYMENTS
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  gateway VARCHAR(30) NOT NULL DEFAULT 'razorpay',
  gateway_order_id VARCHAR(120),
  gateway_payment_id VARCHAR(120),
  gateway_signature TEXT,
  amount NUMERIC(10, 2) NOT NULL,
  currency VARCHAR(10) NOT NULL DEFAULT 'INR',
  status VARCHAR(30) NOT NULL DEFAULT 'GATEWAY_PENDING'
    CHECK (status IN ('GATEWAY_PENDING', 'CREATED', 'CAPTURED', 'FAILED', 'REFUNDED')),
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 16. REVIEWS
CREATE TABLE IF NOT EXISTS reviews (
  id SERIAL PRIMARY KEY,
  service_id INT REFERENCES services(id) ON DELETE SET NULL,
  customer_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  reviewer_name VARCHAR(160) NOT NULL,
  city VARCHAR(100) NOT NULL,
  service_label VARCHAR(160) NOT NULL,
  rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  quote TEXT NOT NULL,
  is_approved BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 17. ENQUIRIES
CREATE TABLE IF NOT EXISTS enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name VARCHAR(160) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  email VARCHAR(160) NOT NULL,
  city VARCHAR(100),
  enquiry_type VARCHAR(40) NOT NULL DEFAULT 'GENERAL',
  temple_name VARCHAR(140),
  message TEXT NOT NULL,
  status VARCHAR(24) NOT NULL DEFAULT 'NEW' CHECK (status IN ('NEW', 'CONTACTED', 'RESOLVED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 18. NOTIFICATIONS
CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  booking_id UUID REFERENCES bookings(id) ON DELETE SET NULL,
  channel VARCHAR(20) NOT NULL CHECK (channel IN ('EMAIL', 'WHATSAPP', 'SMS', 'IN_APP')),
  recipient VARCHAR(180) NOT NULL,
  template VARCHAR(80) NOT NULL,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  status VARCHAR(32) NOT NULL DEFAULT 'QUEUED',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 19. SITE CONTENT (Editable CMS key-value store)
CREATE TABLE IF NOT EXISTS site_content (
  id SERIAL PRIMARY KEY,
  content_key VARCHAR(120) UNIQUE NOT NULL,
  section_name VARCHAR(100) NOT NULL,
  value_json JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- INDEXES
CREATE INDEX IF NOT EXISTS idx_services_category ON services(category_id);
CREATE INDEX IF NOT EXISTS idx_services_active ON services(is_active);
CREATE INDEX IF NOT EXISTS idx_bookings_customer ON bookings(customer_user_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_date ON bookings(ceremony_date);
CREATE INDEX IF NOT EXISTS idx_payments_booking ON payments(booking_id);
CREATE INDEX IF NOT EXISTS idx_reviews_approved ON reviews(is_approved);
CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries(status);
