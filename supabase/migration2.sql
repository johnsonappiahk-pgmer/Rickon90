-- Hero slides table
CREATE TABLE hero_slides (
  id BIGSERIAL PRIMARY KEY,
  image_url TEXT NOT NULL,
  title TEXT,
  subtitle TEXT,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Site settings table
CREATE TABLE site_settings (
  id BIGSERIAL PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  value TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default site settings
INSERT INTO site_settings (key, value) VALUES
('about_image', ''),
('about_text', 'Rickon90 Enterprise is a trusted name in the building and construction industry, delivering quality, reliability, and excellence.'),
('mission_text', 'To provide top-tier construction services that exceed client expectations through innovation, integrity, and craftsmanship.'),
('vision_text', 'To become Ghana''s most respected construction company, known for transforming spaces and building communities.');
