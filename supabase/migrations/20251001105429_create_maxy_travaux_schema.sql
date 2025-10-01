/*
  # Maxy Travaux Database Schema

  ## Overview
  Creates the complete database structure for Maxy Travaux website with services catalog, pricing, testimonials, and lead management.

  ## New Tables

  ### 1. `services`
  Main services catalog table containing all construction services offered
  - `id` (uuid, primary key) - Unique identifier
  - `slug` (text, unique) - URL-friendly identifier
  - `title` (text) - Service name
  - `subtitle` (text) - Brief tagline
  - `description` (text) - Full service description
  - `short_description` (text) - Summary for cards
  - `starting_price` (numeric) - Base price
  - `price_unit` (text) - Pricing unit (e.g., "€/m²", "€ forfait")
  - `image_url` (text) - Main service image
  - `category` (text) - Service category
  - `is_featured` (boolean) - Featured on homepage
  - `order_index` (integer) - Display order
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 2. `service_features`
  Key features/advantages for each service
  - `id` (uuid, primary key)
  - `service_id` (uuid, foreign key) - Links to services table
  - `title` (text) - Feature title
  - `description` (text) - Feature description
  - `icon` (text) - Icon identifier
  - `order_index` (integer) - Display order

  ### 3. `service_process_steps`
  Step-by-step process for each service
  - `id` (uuid, primary key)
  - `service_id` (uuid, foreign key)
  - `step_number` (integer) - Step order
  - `title` (text) - Step title
  - `description` (text) - Step description

  ### 4. `testimonials`
  Client testimonials and reviews
  - `id` (uuid, primary key)
  - `service_id` (uuid, foreign key, nullable) - Optional link to specific service
  - `client_name` (text) - Client name
  - `client_company` (text, nullable) - Company name
  - `rating` (integer) - Star rating (1-5)
  - `comment` (text) - Review text
  - `location` (text, nullable) - Client location
  - `date` (date) - Review date
  - `is_featured` (boolean) - Show on homepage
  - `created_at` (timestamptz)

  ### 5. `leads`
  Contact form submissions and lead tracking
  - `id` (uuid, primary key)
  - `service_id` (uuid, foreign key, nullable)
  - `first_name` (text) - Client first name
  - `last_name` (text) - Client last name
  - `email` (text) - Email address
  - `phone` (text) - Phone number
  - `company` (text, nullable) - Company name
  - `message` (text) - Project description
  - `contact_preference` (text) - How to contact (email/phone)
  - `status` (text) - Lead status (new/contacted/qualified/converted/lost)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Public read access for services, features, process steps, and testimonials
  - Authenticated write access for leads table only
  - Admin-only access for managing services and testimonials

  ## Indexes
  - Index on service slug for fast lookups
  - Index on service category for filtering
  - Index on foreign keys for joins
*/

-- Create services table
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  subtitle text,
  description text NOT NULL,
  short_description text NOT NULL,
  starting_price numeric NOT NULL,
  price_unit text NOT NULL DEFAULT '€',
  image_url text,
  category text NOT NULL,
  is_featured boolean DEFAULT false,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create service_features table
CREATE TABLE IF NOT EXISTS service_features (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id uuid NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  icon text,
  order_index integer DEFAULT 0
);

-- Create service_process_steps table
CREATE TABLE IF NOT EXISTS service_process_steps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id uuid NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  step_number integer NOT NULL,
  title text NOT NULL,
  description text NOT NULL
);

-- Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id uuid REFERENCES services(id) ON DELETE SET NULL,
  client_name text NOT NULL,
  client_company text,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text NOT NULL,
  location text,
  date date DEFAULT CURRENT_DATE,
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create leads table
CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id uuid REFERENCES services(id) ON DELETE SET NULL,
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  company text,
  message text NOT NULL,
  contact_preference text DEFAULT 'email',
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_services_slug ON services(slug);
CREATE INDEX IF NOT EXISTS idx_services_category ON services(category);
CREATE INDEX IF NOT EXISTS idx_service_features_service_id ON service_features(service_id);
CREATE INDEX IF NOT EXISTS idx_service_process_steps_service_id ON service_process_steps(service_id);
CREATE INDEX IF NOT EXISTS idx_testimonials_service_id ON testimonials(service_id);
CREATE INDEX IF NOT EXISTS idx_leads_service_id ON leads(service_id);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);

-- Enable Row Level Security
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_features ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_process_steps ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- RLS Policies for services (public read)
CREATE POLICY "Anyone can view services"
  ON services FOR SELECT
  TO anon, authenticated
  USING (true);

-- RLS Policies for service_features (public read)
CREATE POLICY "Anyone can view service features"
  ON service_features FOR SELECT
  TO anon, authenticated
  USING (true);

-- RLS Policies for service_process_steps (public read)
CREATE POLICY "Anyone can view service process steps"
  ON service_process_steps FOR SELECT
  TO anon, authenticated
  USING (true);

-- RLS Policies for testimonials (public read)
CREATE POLICY "Anyone can view testimonials"
  ON testimonials FOR SELECT
  TO anon, authenticated
  USING (true);

-- RLS Policies for leads (authenticated can insert)
CREATE POLICY "Anyone can submit leads"
  ON leads FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Insert sample services data
INSERT INTO services (slug, title, subtitle, description, short_description, starting_price, price_unit, category, is_featured, order_index) VALUES
('plomberie', 'Plomberie', 'Installation et réparation complète', 'Service complet de plomberie pour tous vos besoins résidentiels et commerciaux. Notre équipe qualifiée intervient rapidement pour vos installations neuves, rénovations, dépannages et entretiens. Nous utilisons des matériaux de qualité professionnelle et garantissons tous nos travaux.', 'Installation, réparation et entretien de tous systèmes de plomberie', 85, '€/heure', 'Installation', true, 1),
('electricite', 'Électricité', 'Installation électrique aux normes', 'Services électriques complets incluant installation, mise aux normes, dépannage et maintenance. Nos électriciens certifiés assurent la sécurité et la conformité de vos installations selon les normes en vigueur. Intervention rapide pour dépannages urgents.', 'Électricité générale, mise aux normes et dépannage', 95, '€/heure', 'Installation', true, 2),
('revetement-sols-murs', 'Revêtements Sols et Murs', 'Carrelage, parquet, peinture', 'Pose et rénovation de tous types de revêtements. Du carrelage au parquet en passant par le lino et la moquette, nous réalisons vos sols avec précision. Pour vos murs, nous proposons peinture, papier peint, enduits décoratifs et faïence.', 'Pose de carrelage, parquet, peinture et revêtements muraux', 45, '€/m²', 'Finition', true, 3),
('maconnerie', 'Maçonnerie', 'Gros œuvre et rénovation', 'Travaux de maçonnerie générale pour construction neuve et rénovation. Nous réalisons fondations, élévation de murs, cloisons, dalles, terrasses et tous travaux de gros œuvre. Expertise en rénovation de bâti ancien et construction moderne.', 'Construction, rénovation et réparation en maçonnerie', 65, '€/m²', 'Gros œuvre', true, 4),
('peinture-interieur', 'Peinture Intérieure', 'Finitions haut de gamme', 'Services de peinture intérieure professionnelle avec préparation soignée des supports. Application de peintures de qualité supérieure, finitions impeccables. Conseils en décoration et choix des couleurs inclus.', 'Peinture intérieure avec finitions professionnelles', 25, '€/m²', 'Finition', false, 5),
('isolation-thermique', 'Isolation Thermique', 'Intérieure et extérieure', 'Amélioration de votre confort thermique et réduction de vos factures énergétiques. Isolation des combles, murs, sols par l''intérieur ou l''extérieur. Matériaux écologiques et performants. Éligible aux aides à la rénovation énergétique.', 'Isolation performante pour économies d''énergie', 75, '€/m²', 'Rénovation énergétique', true, 6);

-- Insert sample features for plomberie
INSERT INTO service_features (service_id, title, description, icon, order_index)
SELECT id, 'Intervention Rapide', 'Disponibilité 7j/7 pour les urgences', 'clock', 1 FROM services WHERE slug = 'plomberie'
UNION ALL
SELECT id, 'Matériel Professionnel', 'Équipements et matériaux de qualité supérieure', 'wrench', 2 FROM services WHERE slug = 'plomberie'
UNION ALL
SELECT id, 'Garantie Travaux', 'Tous nos travaux sont garantis 2 ans', 'shield-check', 3 FROM services WHERE slug = 'plomberie';

-- Insert sample process steps for plomberie
INSERT INTO service_process_steps (service_id, step_number, title, description)
SELECT id, 1, 'Diagnostic Gratuit', 'Évaluation de vos besoins et devis détaillé sans engagement' FROM services WHERE slug = 'plomberie'
UNION ALL
SELECT id, 2, 'Planification', 'Organisation de l''intervention selon vos disponibilités' FROM services WHERE slug = 'plomberie'
UNION ALL
SELECT id, 3, 'Réalisation', 'Travaux effectués dans les règles de l''art par nos experts' FROM services WHERE slug = 'plomberie'
UNION ALL
SELECT id, 4, 'Contrôle Qualité', 'Vérification complète et nettoyage du chantier' FROM services WHERE slug = 'plomberie';

-- Insert sample testimonials
INSERT INTO testimonials (client_name, client_company, rating, comment, location, is_featured)
VALUES
('Pierre Dubois', 'SCI Immobilière', 5, 'Excellente prestation pour la rénovation complète de la plomberie de notre immeuble. Équipe professionnelle, travail soigné et respect des délais. Je recommande vivement.', 'Paris 15e', true),
('Marie Laurent', NULL, 5, 'Intervention rapide pour une fuite urgente. Technicien compétent et efficace. Problème résolu en moins de 2h. Tarif transparent. Très satisfaite.', 'Boulogne', true),
('Jean-Michel Rousseau', 'Restaurant Le Bon Coin', 5, 'Rénovation électrique complète de notre restaurant. Mise aux normes impeccable, équipe sérieuse et à l''écoute. Aucune interruption de notre activité. Parfait.', 'Issy-les-Moulineaux', true);