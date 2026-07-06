-- Enable RLS on all tables
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE hero_slides ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE partners ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Public read access" ON products FOR SELECT USING (true);
CREATE POLICY "Public read access" ON gallery FOR SELECT USING (true);
CREATE POLICY "Public read access" ON contact_info FOR SELECT USING (true);
CREATE POLICY "Public read access" ON hero_slides FOR SELECT USING (true);
CREATE POLICY "Public read access" ON site_settings FOR SELECT USING (true);
CREATE POLICY "Public read access" ON partners FOR SELECT USING (true);

-- Authenticated full access
CREATE POLICY "Authenticated full access" ON products FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated full access" ON gallery FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated full access" ON contact_info FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated full access" ON hero_slides FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated full access" ON site_settings FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated full access" ON partners FOR ALL USING (auth.role() = 'authenticated');
