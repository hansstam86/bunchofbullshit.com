-- round 16: badges + pinned posts (additive only)
CREATE TABLE IF NOT EXISTS badges (
  user_id INTEGER NOT NULL,
  badge TEXT NOT NULL,
  granted_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, badge)
);
ALTER TABLE posts ADD COLUMN pinned INTEGER NOT NULL DEFAULT 0;
