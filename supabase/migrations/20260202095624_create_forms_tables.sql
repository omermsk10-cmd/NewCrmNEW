/*
  # Create form templates and submissions tables

  ## New Tables
  
  ### 1. form_templates
  Custom lead capture forms for website embedding
  - Form configuration (name, active status)
  - Field definitions (JSON array with type, label, validation)
  - Embed code for integration
  - Submission counter for analytics
  
  ### 2. form_submissions
  Tracks all form submissions for analytics
  - Links to form template and optionally to lead record
  - Stores submission data as JSON
  - Timestamp for tracking
  
  ## Security
  - RLS enabled on both tables
  - form_templates: Users can only access their own forms
  - form_submissions: Users can view submissions for their forms, anyone can submit
*/

CREATE TABLE IF NOT EXISTS form_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  fields jsonb DEFAULT '[]'::jsonb,
  is_active boolean DEFAULT true,
  embed_code text,
  submission_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE form_templates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own form templates"
  ON form_templates FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own form templates"
  ON form_templates FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own form templates"
  ON form_templates FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own form templates"
  ON form_templates FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS form_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  form_id uuid REFERENCES form_templates(id) ON DELETE CASCADE,
  lead_id uuid REFERENCES leads(id) ON DELETE SET NULL,
  submission_data jsonb DEFAULT '{}'::jsonb,
  submitted_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE form_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view form submissions for their forms"
  ON form_submissions FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM form_templates
      WHERE form_templates.id = form_submissions.form_id
      AND form_templates.user_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can insert form submissions"
  ON form_submissions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
