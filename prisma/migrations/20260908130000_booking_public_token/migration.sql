-- Add an unguessable public handle for the confirmation URL.
-- Nullable + backfill + NOT NULL so the migration is safe on a table that already has rows.

-- AlterTable
ALTER TABLE "Booking" ADD COLUMN "publicToken" TEXT;

-- Backfill existing rows
UPDATE "Booking" SET "publicToken" = gen_random_uuid()::text WHERE "publicToken" IS NULL;

-- Enforce the constraint
ALTER TABLE "Booking" ALTER COLUMN "publicToken" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Booking_publicToken_key" ON "Booking"("publicToken");
