CREATE TABLE arcade_scores (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game TEXT NOT NULL,
  user_id INTEGER,                 -- NULL = guest (3-letter arcade name)
  name TEXT NOT NULL,
  score INTEGER NOT NULL,
  day TEXT NOT NULL,               -- UTC YYYY-MM-DD, for the daily board
  hidden INTEGER NOT NULL DEFAULT 0,  -- mods can hide a score without deleting it
  created_at INTEGER NOT NULL
);
CREATE INDEX arcade_game_score ON arcade_scores(game, hidden, score DESC);
CREATE INDEX arcade_game_day ON arcade_scores(game, day, hidden, score DESC);
