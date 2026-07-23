/*
# Create reviews table for Pan & Tinta corkboard (single-tenant, no auth)

1. New Tables
- `reviews`
  - `id` (uuid, primary key)
  - `author` (text, not null) — name or initials shown on the note
  - `body` (text, not null) — the customer's handwritten review text
  - `paper` (text, default 'kraft') — which paper style to render ('kraft' | 'cream' | 'rose' | 'mint')
  - `pinned_at` (text, default 'top') — where the pushpin sits on the note ('top' | 'topleft')
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `reviews`.
- Single-tenant public corkboard: any visitor may read, any visitor may pin a new note.
- CRUD open to `anon, authenticated` because the corkboard is intentionally public/shared.
*/

CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author text NOT NULL,
  body text NOT NULL,
  paper text NOT NULL DEFAULT 'kraft',
  pinned_at text NOT NULL DEFAULT 'top',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_reviews" ON reviews;
CREATE POLICY "anon_select_reviews"
ON reviews FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_reviews" ON reviews;
CREATE POLICY "anon_insert_reviews"
ON reviews FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_reviews" ON reviews;
CREATE POLICY "anon_update_reviews"
ON reviews FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_reviews" ON reviews;
CREATE POLICY "anon_delete_reviews"
ON reviews FOR DELETE
TO anon, authenticated USING (true);
