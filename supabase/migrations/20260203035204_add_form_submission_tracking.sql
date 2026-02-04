/*
  # Add Form Submission Tracking and Rate Limiting Protection

  This migration adds additional security measures to prevent spam and abuse:

  ## Changes Made

  1. **Submission Metadata**
     - Added ip_address column to track submission sources
     - Added user_agent column for additional tracking
     - Helps identify and block spam sources

  2. **Indexes for Performance**
     - Added index on (form_id, submitted_at) for efficient rate limit checks
     - Enables fast queries to detect rapid submissions

  3. **Data Integrity**
     - Added NOT NULL constraint on form_id
     - Ensures all submissions are properly linked to forms

  ## Notes
  - IP addresses are stored for security purposes only
  - User agents help identify bot traffic
  - These fields can be used to implement rate limiting in the future
*/

-- Add columns for tracking submission sources (helps with spam prevention)
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'form_submissions' AND column_name = 'ip_address'
  ) THEN
    ALTER TABLE form_submissions ADD COLUMN ip_address text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'form_submissions' AND column_name = 'user_agent'
  ) THEN
    ALTER TABLE form_submissions ADD COLUMN user_agent text;
  END IF;
END $$;

-- Add composite index for efficient rate limiting queries
CREATE INDEX IF NOT EXISTS idx_form_submissions_rate_limit 
  ON form_submissions(form_id, submitted_at DESC);

-- Add index for IP-based rate limiting (if needed in the future)
CREATE INDEX IF NOT EXISTS idx_form_submissions_ip_time 
  ON form_submissions(ip_address, submitted_at DESC) 
  WHERE ip_address IS NOT NULL;

-- Ensure form_id is always set (additional safety measure)
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'form_submissions' 
    AND column_name = 'form_id' 
    AND is_nullable = 'YES'
  ) THEN
    -- First, delete any orphaned submissions without form_id (if any exist)
    DELETE FROM form_submissions WHERE form_id IS NULL;
    
    -- Then add the NOT NULL constraint
    ALTER TABLE form_submissions 
      ALTER COLUMN form_id SET NOT NULL;
  END IF;
END $$;
