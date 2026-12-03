ALTER TABLE batch_image_jobs
    ADD COLUMN IF NOT EXISTS trace_id VARCHAR(128);

COMMENT ON COLUMN batch_image_jobs.trace_id IS
    'Consumer-side ccg-* correlation key captured when the async batch image job was accepted';
