/*
# Create contact_submissions table

1. Purpose
   Stores submissions from the /contacto contact form on the Keshup site.
   This is a single-tenant site with no sign-in screen, so the anon-key
   frontend client must be able to INSERT rows. No user accounts are
   involved; rows are public intake messages read later by the site owner
   via the Supabase dashboard.

2. New Tables
   - `contact_submissions`
     - `id` (uuid, primary key, default gen_random_uuid())
     - `name` (text, not null) — sender's name
     - `email` (text, not null) — sender's email
     - `project_type` (text, not null) — short field: what the project is about
     - `idea` (text, not null) — long textarea: the idea in detail
     - `budget` (text, nullable) — optional approximate budget
     - `ideal_date` (text, nullable) — optional ideal date (free text)
     - `created_at` (timestamptz, default now())

3. Security
   - Enable RLS on `contact_submissions`.
   - No sign-in screen on this site, so the anon-key client must be able to
     INSERT. Anyone (anon, authenticated) may INSERT a submission.
   - No SELECT / UPDATE / DELETE policies are created: only the service role
     (used server-side / in the dashboard) can read or manage submissions.
     This keeps submitted messages private from the public anon client.

4. Notes
   - `budget` and `ideal_date` are free-text to keep the form flexible.
   - No PII beyond name + email, which the user voluntarily submits.
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  project_type text NOT NULL,
  idea text NOT NULL,
  budget text,
  ideal_date text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_contact_submissions" ON contact_submissions;
CREATE POLICY "anon_insert_contact_submissions"
  ON contact_submissions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
