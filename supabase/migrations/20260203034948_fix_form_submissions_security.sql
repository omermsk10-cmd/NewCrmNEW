/*
  # Fix Form Submissions Security

  This migration addresses critical security vulnerabilities in the form submission system:

  ## Changes Made

  1. **Enhanced Form Templates Access**
     - Added SELECT policy for anonymous users to view only active forms
     - Allows public form embed pages to load form data securely
     - Restricts access to only forms with is_active = true

  2. **Secured Form Submissions**
     - Removed overly permissive INSERT policy (WITH CHECK true)
     - Added strict validation policy that:
       * Validates form_id is not null
       * Ensures form_id references an existing form
       * Verifies the form is active (is_active = true)
       * Prevents submissions to inactive or deleted forms

  3. **Performance Optimizations**
     - Added indexes on form_submissions.form_id for faster lookups
     - Added indexes on form_templates.is_active for query performance

  ## Security Impact

  Before: Anyone could insert submissions with any form_id (including non-existent ones)
  After: Submissions are validated against active forms only, with proper foreign key checks
*/

-- Add SELECT policy for anonymous users to view active forms (needed for embed pages)
CREATE POLICY "Anyone can view active forms"
  ON form_templates FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

-- Drop the insecure policy
DROP POLICY IF EXISTS "Anyone can insert form submissions" ON form_submissions;

-- Create a secure policy that validates form_id exists and form is active
CREATE POLICY "Allow submissions to active forms only"
  ON form_submissions FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    form_id IS NOT NULL
    AND EXISTS (
      SELECT 1 FROM form_templates
      WHERE form_templates.id = form_submissions.form_id
      AND form_templates.is_active = true
    )
  );

-- Add performance indexes
CREATE INDEX IF NOT EXISTS idx_form_submissions_form_id 
  ON form_submissions(form_id);

CREATE INDEX IF NOT EXISTS idx_form_templates_is_active 
  ON form_templates(is_active) 
  WHERE is_active = true;

CREATE INDEX IF NOT EXISTS idx_form_submissions_submitted_at 
  ON form_submissions(submitted_at DESC);
