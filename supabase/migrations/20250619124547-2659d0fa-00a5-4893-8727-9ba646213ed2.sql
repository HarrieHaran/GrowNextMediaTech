
-- Add new columns to the internship_applications table for additional details
ALTER TABLE public.internship_applications 
ADD COLUMN degree TEXT,
ADD COLUMN branch TEXT,
ADD COLUMN college_name TEXT;

-- Update the existing table to make degree, branch, and college_name required for new applications
-- We'll handle this in the application logic to avoid issues with existing data
