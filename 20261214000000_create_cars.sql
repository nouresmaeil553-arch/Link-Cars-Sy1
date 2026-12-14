CREATE SEQUENCE IF NOT EXISTS car_ref_seq START 101;
CREATE TABLE IF NOT EXISTS cars (
  id SERIAL PRIMARY KEY,
  ref_code INTEGER UNIQUE NOT NULL DEFAULT nextval('car_ref_seq'),
  listing_type TEXT NOT NULL DEFAULT 'sale' CHECK (listing_type IN ('sale','rent','both')),
  status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available','reserved','sold')),
  make TEXT NOT NULL, model TEXT NOT NULL, trim TEXT,
  manufacture_year INTEGER, registration_year INTEGER, color TEXT, fuel_type TEXT, transmission TEXT, engine_size TEXT, mileage_km INTEGER,
  paint_status TEXT, customs_status TEXT, governorate TEXT, transfer_type TEXT,
  price_usd NUMERIC, is_negotiable BOOLEAN NOT NULL DEFAULT false, accepts_trade BOOLEAN NOT NULL DEFAULT false,
  rent_daily_usd NUMERIC, rent_weekly_usd NUMERIC, rent_monthly_usd NUMERIC,
  notes TEXT, images JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS cars_status_idx ON cars (status, listing_type);
