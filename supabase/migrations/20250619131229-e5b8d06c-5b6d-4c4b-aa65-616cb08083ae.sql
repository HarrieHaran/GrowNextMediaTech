
-- Add new columns to the internship_applications table for dates and duration
ALTER TABLE public.internship_applications 
ADD COLUMN internship_start_date DATE,
ADD COLUMN internship_end_date DATE,
ADD COLUMN internship_duration_days INTEGER,
ADD COLUMN mobile_number TEXT;

-- Update the existing table structure to accommodate the new fields
-- The duration will be calculated automatically based on start and end dates
