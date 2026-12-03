-- 242_add_group_vendor_assignable.sql was accidentally authored with a
-- runnable Down statement.  The migration runner executes regular migration
-- files as-is (it does not interpret Up/Down sections), so that migration was
-- recorded while its column was immediately dropped.  Repair the schema in a
-- new forward-only migration; the applied 242 migration remains immutable.
ALTER TABLE groups
    ADD COLUMN IF NOT EXISTS vendor_assignable BOOLEAN NOT NULL DEFAULT FALSE;
