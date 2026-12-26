-- Wird vor jedem Build ausgeführt (scripts/migrate.mjs) und muss deshalb wiederholbar sein.
-- Konten und Passwörter liegen in Neon Auth, hier stehen nur die Betriebsdaten.
CREATE TABLE IF NOT EXISTS handwerker (
  user_id           text PRIMARY KEY,
  email             text NOT NULL,
  firma             text NOT NULL,
  ansprechpartner   text NOT NULL,
  telefon           text NOT NULL,
  gewerk            text NOT NULL,
  region            text NOT NULL,
  status            text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  terms_version     text NOT NULL,
  terms_accepted_at timestamptz NOT NULL DEFAULT now(),
  created_at        timestamptz NOT NULL DEFAULT now(),
  decided_at        timestamptz,
  decided_by        text
);

-- Bremst das Ausprobieren von Passwörtern und Codes. Der Schlüssel ist ein Hash, keine E-Mail oder IP.
CREATE TABLE IF NOT EXISTS login_throttle (
  key      text PRIMARY KEY,
  count    integer NOT NULL,
  reset_at timestamptz NOT NULL
);
