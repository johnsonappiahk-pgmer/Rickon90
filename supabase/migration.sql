-- Products table
CREATE TABLE products (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Gallery table
CREATE TABLE gallery (
  id BIGSERIAL PRIMARY KEY,
  image_url TEXT NOT NULL,
  caption TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Contact info table
CREATE TABLE contact_info (
  id BIGSERIAL PRIMARY KEY,
  phone TEXT,
  whatsapp TEXT,
  address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default contact info
INSERT INTO contact_info (phone, whatsapp, address)
VALUES ('+233000000000', '+233000000000', 'Accra, Ghana');
