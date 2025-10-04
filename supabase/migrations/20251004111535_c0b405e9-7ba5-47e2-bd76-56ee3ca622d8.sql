-- Allow anyone to view orders (for admin access)
CREATE POLICY "Anyone can view orders" 
ON public.orders 
FOR SELECT 
USING (true);