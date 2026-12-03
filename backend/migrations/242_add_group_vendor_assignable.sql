-- +migrate Up
ALTER TABLE groups ADD COLUMN IF NOT EXISTS vendor_assignable BOOLEAN NOT NULL DEFAULT FALSE;

-- +migrate Down
ALTER TABLE groups DROP COLUMN IF EXISTS vendor_assignable;
