/*
  # Create business_profile and technicians tables

  ## New Tables
  
  ### 1. business_profile
  Stores company settings and branding information (one record per user)
  - Business contact details (name, email, phone, address)
  - Branding (logo URL, website)
  - Tax configuration (tax ID, default tax rate)
  - Document numbering (invoice/quote prefixes and counters)
  - Field visibility settings for invoices and quotes
  
  ### 2. technicians
  Team members who can be assigned to leads and jobs
  - Name and basic information
  - Links to authenticated users
  
  ## Security
  - RLS enabled on both tables
  - Policies restrict access to authenticated users' own data only
*/

CREATE TABLE IF NOT EXISTS business_profile (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  business_name text NOT NULL,
  email text,
  phone text,
  address text,
  logo_url text,
  website text,
  tax_id text,
  default_tax_rate numeric DEFAULT 0,
  invoice_prefix text DEFAULT 'INV-',
  next_invoice_number integer DEFAULT 1,
  quote_prefix text DEFAULT 'QT-',
  next_quote_number integer DEFAULT 1,
  invoice_field_visibility jsonb DEFAULT '{"logo": true, "business_name": true, "address": true, "phone": true, "email": true, "website": true, "tax_id": true}'::jsonb,
  quote_field_visibility jsonb DEFAULT '{"logo": true, "business_name": true, "address": true, "phone": true, "email": true, "website": true, "tax_id": true}'::jsonb,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL,
  UNIQUE(user_id)
);

ALTER TABLE business_profile ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own business profile"
  ON business_profile FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own business profile"
  ON business_profile FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own business profile"
  ON business_profile FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own business profile"
  ON business_profile FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS technicians (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE technicians ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own technicians"
  ON technicians FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own technicians"
  ON technicians FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own technicians"
  ON technicians FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own technicians"
  ON technicians FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
