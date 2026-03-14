-- SUPABASE SETUP SCRIPT
-- Copy and run this in the Supabase SQL Editor

-- 1. CREATE EXPENSES TABLE FIRST
create table if not exists public.expenses (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  merchant_name text not null,
  category text not null,
  amount decimal(12,2) not null,
  expense_date date not null,
  payment_method text not null,
  notes text,
  receipt_url text,
  status text default 'Approved',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. ENABLE REALTIME (Now that the table exists)
-- This allows the app to update instantly when data changes
alter publication supabase_realtime add table public.expenses;

-- 3. ENABLE ROW LEVEL SECURITY (RLS)
alter table public.expenses enable row level security;

-- 4. RLS POLICIES (Privacy: Users only see their own data)
create policy "Users can only see their own expenses" 
  on public.expenses for select 
  using (auth.uid() = user_id);

create policy "Users can only insert their own expenses" 
  on public.expenses for insert 
  with check (auth.uid() = user_id);

create policy "Users can only update their own expenses" 
  on public.expenses for update 
  using (auth.uid() = user_id);

create policy "Users can only delete their own expenses" 
  on public.expenses for delete 
  using (auth.uid() = user_id);

-- 5. STORAGE BUCKET FOR RECEIPTS
-- Create the bucket if it doesn't exist
insert into storage.buckets (id, name, public) 
values ('receipts', 'receipts', true)
on conflict (id) do nothing;

-- 6. STORAGE POLICIES
create policy "Anyone can view receipts"
  on storage.objects for select
  using ( bucket_id = 'receipts' );

create policy "Authenticated users can upload receipts"
  on storage.objects for insert
  with check (
    bucket_id = 'receipts' 
    AND auth.role() = 'authenticated'
  );

create policy "Users can delete their own receipts"
  on storage.objects for delete
  using ( 
    bucket_id = 'receipts' 
    AND (storage.foldername(name))[1] = auth.uid()::text 
  );
