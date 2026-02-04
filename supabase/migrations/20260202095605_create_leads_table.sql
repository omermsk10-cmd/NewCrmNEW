/*
  # Create leads table

  ## New Tables
  
  ### leads
  Central CRM table for managing customer leads and sales pipeline
  - Customer contact information (name, email, phone, company, job title)
  - Service details (service type, booking date/time, address, zip code)
  - Lead tracking (source, status, tags, notes)
  - Technician assignment (assigned_technician_id)
  - Financial data (deal amount, quoted price, loss amount)
  - Parts and materials (JSON array)
  - Follow-up tracking
  
  ## Indexes
  - user_id for filtering by owner
  - status for pipeline queries
  - assigned_technician_id for technician workload
  - created_at for chronological sorting
  
  ## Security
  - RLS enabled
  - Policies restrict access to authenticated users' own leads only
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  phone text,
  company text,
  job_title text,
  zip_code text,
  service_type text,
  address text,
  booking_date date,
  booking_time time,
  lead_source text,
  source text,
  status text DEFAULT 'New',
  tags jsonb DEFAULT '[]'::jsonb,
  notes jsonb DEFAULT '[]'::jsonb,
  assigned_technician_id uuid REFERENCES technicians(id) ON DELETE SET NULL,
  deal_amount numeric,
  quoted_price numeric,
  deal_loss_amount numeric,
  follow_up_required boolean DEFAULT false,
  parts_materials jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own leads"
  ON leads FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own leads"
  ON leads FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own leads"
  ON leads FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own leads"
  ON leads FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_leads_user_id ON leads(user_id);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_assigned_technician ON leads(assigned_technician_id);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);
