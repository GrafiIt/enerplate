ALTER TABLE enerplate_notices 
ADD COLUMN IF NOT EXISTS attachments JSONB DEFAULT '[]'::jsonb;
