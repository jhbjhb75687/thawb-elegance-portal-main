-- Safely add missing RLS policies for orders UPDATE and DELETE
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' AND tablename = 'orders' AND policyname = 'Anyone can update orders'
  ) THEN
    CREATE POLICY "Anyone can update orders"
    ON public.orders
    FOR UPDATE
    USING (true)
    WITH CHECK (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' AND tablename = 'orders' AND policyname = 'Anyone can delete orders'
  ) THEN
    CREATE POLICY "Anyone can delete orders"
    ON public.orders
    FOR DELETE
    USING (true);
  END IF;
END
$$;