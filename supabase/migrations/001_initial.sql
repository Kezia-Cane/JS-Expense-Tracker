-- =========================================
-- John Salde Consulting Expense Intelligence System
-- Supabase Database Migration
-- =========================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =========================================
-- Categories Table
-- =========================================
CREATE TABLE IF NOT EXISTS categories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed default categories
INSERT INTO categories (name) VALUES
  ('Gas'),
  ('Car Rental'),
  ('Food'),
  ('Cafe Orders'),
  ('Office Supplies'),
  ('Utilities'),
  ('Transport'),
  ('Others')
ON CONFLICT (name) DO NOTHING;

-- =========================================
-- Expenses Table
-- =========================================
CREATE TABLE IF NOT EXISTS expenses (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  merchant_name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  amount DECIMAL(12,2) NOT NULL CHECK (amount > 0),
  expense_date DATE NOT NULL DEFAULT CURRENT_DATE,
  payment_method VARCHAR(50) NOT NULL DEFAULT 'Cash' CHECK (payment_method IN ('Cash', 'GCash', 'Bank')),
  notes TEXT DEFAULT '',
  receipt_url TEXT DEFAULT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Approved', 'Rejected')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for common queries
CREATE INDEX idx_expenses_user_id ON expenses(user_id);
CREATE INDEX idx_expenses_expense_date ON expenses(expense_date);
CREATE INDEX idx_expenses_category ON expenses(category);
CREATE INDEX idx_expenses_user_date ON expenses(user_id, expense_date DESC);

-- =========================================
-- Row Level Security (RLS)
-- =========================================

-- Enable RLS on expenses
ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only SELECT their own expenses
CREATE POLICY "Users can view own expenses"
  ON expenses
  FOR SELECT
  USING (auth.uid() = user_id);

-- Policy: Users can only INSERT their own expenses
CREATE POLICY "Users can insert own expenses"
  ON expenses
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Policy: Users can only UPDATE their own expenses
CREATE POLICY "Users can update own expenses"
  ON expenses
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Policy: Users can only DELETE their own expenses
CREATE POLICY "Users can delete own expenses"
  ON expenses
  FOR DELETE
  USING (auth.uid() = user_id);

-- Enable RLS on categories (read-only for all authenticated users)
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view categories"
  ON categories
  FOR SELECT
  TO authenticated
  USING (true);

-- =========================================
-- Storage Bucket for Receipts
-- =========================================
-- Run in Supabase Dashboard > Storage:
-- Create bucket: 'receipts' (private)
-- Policy: Authenticated users can upload/read their own receipts
--
-- INSERT policy: (auth.uid()::text = (storage.foldername(name))[1])
-- SELECT policy: (auth.uid()::text = (storage.foldername(name))[1])
