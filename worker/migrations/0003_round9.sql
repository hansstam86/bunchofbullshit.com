-- round 9: graveyard, golden sample
CREATE TABLE graveyard_tributes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tomb TEXT NOT NULL,            -- 'g12' (curated) or 'u34' (member burial id)
  kind TEXT NOT NULL,            -- 'flower' | 'banana'
  key TEXT NOT NULL,             -- hashed ip or user id (never shown)
  day TEXT NOT NULL,
  ts INTEGER NOT NULL
);
CREATE UNIQUE INDEX graveyard_tribute_once ON graveyard_tributes(tomb, kind, key, day);
CREATE INDEX graveyard_tribute_tomb ON graveyard_tributes(tomb);
CREATE TABLE graveyard_burials (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  years TEXT NOT NULL,
  cause TEXT NOT NULL,
  lesson TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'ok',     -- ok | held | removed
  hold_reason TEXT,
  created_at INTEGER NOT NULL
);
CREATE INDEX graveyard_burials_status ON graveyard_burials(status, created_at DESC);
CREATE TABLE golden_sample (
  day TEXT PRIMARY KEY,                  -- UTC YYYY-MM-DD
  spot_id TEXT NOT NULL,
  winner_user_id INTEGER,
  found_at INTEGER
);
