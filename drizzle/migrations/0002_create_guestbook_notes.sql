CREATE TABLE public.guestbook_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON public.guestbook_notes TO anon, authenticated;
GRANT ALL ON public.guestbook_notes TO service_role;
ALTER TABLE public.guestbook_notes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read notes" ON public.guestbook_notes FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Anyone can pin a valid note" ON public.guestbook_notes FOR INSERT TO anon, authenticated
WITH CHECK (char_length(btrim(name)) BETWEEN 1 AND 80 AND char_length(btrim(message)) BETWEEN 1 AND 1000);
CREATE INDEX guestbook_notes_created_at_idx ON public.guestbook_notes (created_at DESC);