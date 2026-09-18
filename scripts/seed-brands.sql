DELETE FROM brands;

INSERT INTO brands (id, slug, name, logo, country, description, website, featured) VALUES
(
  'chauvin-arnoux',
  'chauvin-arnoux',
  'Chauvin Arnoux',
  '/assets/brands/chauvin-arnoux-new.png',
  'France',
  'Designs, manufactures and commercializes a broad offering of portable and laboratory measuring instruments for the electrical and electronics sectors and for measuring physical quantities.',
  'https://www.chauvin-arnoux.com',
  true
),
(
  'doble',
  'doble',
  'Doble',
  '/assets/brands/doble.svg',
  'USA',
  'The world''s most trusted brand in electrical diagnostics - equipping power system operators with the tools, knowledge and insights to meet tomorrow''s demands.',
  'https://www.doble.com',
  true
),
(
  'tietzsch',
  'tietzsch',
  'Tietzsch',
  '/assets/brands/tietzsch-logo.png',
  'Germany',
  'Voltage testers and testing devices - trust in safety, 60+ years of experience and quality, including Ex-proof devices.',
  'https://www.tietzsch.de',
  true
);
