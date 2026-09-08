-- Free-text customer note (what's wrong with the car). Nullable, no backfill needed.
ALTER TABLE "Booking" ADD COLUMN "note" TEXT;
