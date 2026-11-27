CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE,
  display_name TEXT NOT NULL,
  avatar_url TEXT,
  role TEXT NOT NULL DEFAULT 'member' CHECK(role IN ('member','moderator','admin')),
  status TEXT NOT NULL DEFAULT 'active',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE offerings (
  id TEXT PRIMARY KEY,
  user_id TEXT REFERENCES users(id),
  lotus_count INTEGER NOT NULL,
  amount_thb INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE payments (
  id TEXT PRIMARY KEY,
  offering_id TEXT NOT NULL REFERENCES offerings(id),
  provider TEXT NOT NULL,
  provider_reference TEXT UNIQUE,
  amount_thb INTEGER NOT NULL,
  status TEXT NOT NULL,
  qr_payload TEXT,
  paid_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE prayers (
  id TEXT PRIMARY KEY,
  user_id TEXT REFERENCES users(id),
  content TEXT NOT NULL CHECK(length(content) BETWEEN 1 AND 180),
  status TEXT NOT NULL DEFAULT 'pending',
  prayer_count INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE fortune_sticks (
  id INTEGER PRIMARY KEY,
  meaning TEXT NOT NULL,
  advice TEXT NOT NULL,
  merit_suggestion TEXT NOT NULL
);

CREATE TABLE fortune_logs (
  id TEXT PRIMARY KEY,
  user_id TEXT REFERENCES users(id),
  stick_id INTEGER NOT NULL REFERENCES fortune_sticks(id),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE activities (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL,
  actor_name TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  public_visibility INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE events (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  tradition_type TEXT,
  starts_at TEXT,
  ends_at TEXT,
  status TEXT NOT NULL DEFAULT 'draft',
  cover_url TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE sponsors (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  contact_email TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE ads (
  id TEXT PRIMARY KEY,
  sponsor_id TEXT NOT NULL REFERENCES sponsors(id),
  placement TEXT NOT NULL,
  title TEXT,
  image_url TEXT,
  destination_url TEXT,
  starts_at TEXT,
  ends_at TEXT,
  status TEXT NOT NULL DEFAULT 'draft'
);

CREATE TABLE audit_logs (
  id TEXT PRIMARY KEY,
  actor_id TEXT REFERENCES users(id),
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  before_json TEXT,
  after_json TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX idx_offerings_created ON offerings(created_at DESC);
CREATE INDEX idx_prayers_status_created ON prayers(status, created_at DESC);
CREATE INDEX idx_activities_created ON activities(created_at DESC);
CREATE INDEX idx_payments_reference ON payments(provider_reference);
