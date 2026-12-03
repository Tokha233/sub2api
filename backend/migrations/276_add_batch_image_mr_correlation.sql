-- Preserve submission correlation until an asynchronous image batch settles.
-- Jobs created before this migration continue to have NULL MR identifiers.
ALTER TABLE batch_image_jobs
    ADD COLUMN IF NOT EXISTS mr_trace_id VARCHAR(128),
    ADD COLUMN IF NOT EXISTS mr_request_id VARCHAR(128);

COMMENT ON COLUMN batch_image_jobs.mr_trace_id IS
    'MR gateway trace identifier captured when the async batch image job was accepted';

COMMENT ON COLUMN batch_image_jobs.mr_request_id IS
    'MR gateway request identifier captured when the async batch image job was accepted';
