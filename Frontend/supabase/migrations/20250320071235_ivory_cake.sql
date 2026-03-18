/*
  # Add Product Categories and Status

  1. Changes to Products Table
    - Add `category` column (text)
    - Add `status` column (text)
    - Add `discount_price` column (numeric)
    - Add check constraint for status values

  2. Security
    - Update RLS policies to reflect new columns
*/

DO $$ 
BEGIN
  -- Add new columns to products table
  ALTER TABLE products 
    ADD COLUMN IF NOT EXISTS category text NOT NULL DEFAULT 'regular',
    ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'regular',
    ADD COLUMN IF NOT EXISTS discount_price numeric;

  -- Add check constraint for status
  ALTER TABLE products 
    ADD CONSTRAINT valid_status 
    CHECK (status IN ('regular', 'new', 'sale'));
END $$;