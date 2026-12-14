-- RELIK database, version 1. Applied once by server/migrate.js.
-- Never edit this file once a database uses it: add 002_*.sql instead.

-- People ---------------------------------------------------------------

CREATE TABLE users (
  id            INTEGER PRIMARY KEY,
  -- NOCASE + CHECK: "Amine@x.com" and "amine@x.com" can never be two accounts.
  email         TEXT NOT NULL UNIQUE COLLATE NOCASE CHECK (email = lower(email) COLLATE BINARY),
  name          TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at    TEXT NOT NULL
);

CREATE TABLE sessions (
  -- SHA-256 of the token. The token itself only exists in the visitor's browser.
  token_hash TEXT PRIMARY KEY,
  user_id    INTEGER NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL
);

CREATE INDEX sessions_user ON sessions (user_id);
CREATE INDEX sessions_expiry ON sessions (expires_at);

-- The archive (filled from src/data/relik-seed-data.json) ----------------

CREATE TABLE categories (
  name     TEXT PRIMARY KEY,
  position INTEGER NOT NULL
);

CREATE TABLE periods (
  id        TEXT PRIMARY KEY,
  label     TEXT NOT NULL,
  from_year INTEGER NOT NULL,
  to_year   INTEGER NOT NULL,
  position  INTEGER NOT NULL,
  CHECK (from_year <= to_year)
);

-- The period of an object is found from its year, so it is not stored here.
CREATE TABLE objects (
  id               TEXT PRIMARY KEY,
  accession        TEXT NOT NULL UNIQUE,
  name             TEXT NOT NULL,
  maker            TEXT NOT NULL,
  year             INTEGER NOT NULL,
  year_label       TEXT NOT NULL,
  category         TEXT NOT NULL REFERENCES categories (name),
  image            TEXT NOT NULL,
  alt_image        TEXT,
  story            TEXT NOT NULL,
  sample_condition TEXT NOT NULL,
  has_full_logbook INTEGER NOT NULL DEFAULT 0 CHECK (has_full_logbook IN (0, 1)),
  created_at       TEXT NOT NULL
);

CREATE INDEX objects_category ON objects (category);
CREATE INDEX objects_year ON objects (year);

-- The visitors' own objects ("My collection") ----------------------------

CREATE TABLE collection_items (
  id         TEXT PRIMARY KEY,
  user_id    INTEGER NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  -- Empty for a device typed in by hand.
  object_id  TEXT REFERENCES objects (id) ON DELETE SET NULL,
  name       TEXT NOT NULL,
  maker      TEXT NOT NULL,
  year       INTEGER,
  category   TEXT NOT NULL,
  status     TEXT NOT NULL CHECK (status IN ('In use', 'Stored', 'Needs repair', 'Preserved')),
  condition  TEXT NOT NULL,
  story      TEXT NOT NULL,
  is_sample  INTEGER NOT NULL DEFAULT 0 CHECK (is_sample IN (0, 1)),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

-- Lists a user's items, newest first (SQLite adds the rowid to every index).
CREATE INDEX collection_items_user ON collection_items (user_id);
CREATE INDEX collection_items_user_object ON collection_items (user_id, object_id);
CREATE INDEX collection_items_object ON collection_items (object_id);
