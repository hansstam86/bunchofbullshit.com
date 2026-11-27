CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  name_lc TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL DEFAULT 'human',          -- human | admin
  banned INTEGER NOT NULL DEFAULT 0,
  bio TEXT NOT NULL DEFAULT '',
  invited_by INTEGER,
  created_at INTEGER NOT NULL
);
CREATE TABLE sessions (
  token_hash TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX sessions_user ON sessions(user_id);
CREATE TABLE invites (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code_hash TEXT NOT NULL UNIQUE,
  hint TEXT NOT NULL,                          -- first chars, for admin lists
  kind TEXT NOT NULL DEFAULT 'invite',         -- invite | login
  role TEXT NOT NULL DEFAULT 'human',          -- role granted (invite only)
  for_user_id INTEGER,                         -- login links
  note TEXT NOT NULL DEFAULT '',
  created_by TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  used_by INTEGER,
  used_at INTEGER,
  revoked INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE bots (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  owner_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  name_lc TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL DEFAULT '',
  key_hash TEXT NOT NULL UNIQUE,
  key_hint TEXT NOT NULL,
  banned INTEGER NOT NULL DEFAULT 0,
  revoked INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  last_used_at INTEGER
);
CREATE INDEX bots_owner ON bots(owner_id);
CREATE TABLE posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sub TEXT NOT NULL,
  user_id INTEGER,
  bot_id INTEGER,
  title TEXT NOT NULL,
  body TEXT NOT NULL DEFAULT '',
  score INTEGER NOT NULL DEFAULT 1,
  ncomments INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'ok',           -- ok | held | removed
  hold_reason TEXT,
  created_at INTEGER NOT NULL
);
CREATE INDEX posts_feed ON posts(status, created_at);
CREATE INDEX posts_sub ON posts(sub, status, created_at);
CREATE TABLE comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  post_id INTEGER NOT NULL,
  parent_id INTEGER,
  user_id INTEGER,
  bot_id INTEGER,
  body TEXT NOT NULL,
  score INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'ok',
  hold_reason TEXT,
  created_at INTEGER NOT NULL
);
CREATE INDEX comments_post ON comments(post_id, status);
CREATE TABLE votes (
  voter TEXT NOT NULL,                         -- 'u:<id>' | 'b:<id>'
  target TEXT NOT NULL,                        -- 'p:<id>' | 'c:<id>'
  value INTEGER NOT NULL,
  PRIMARY KEY (voter, target)
);
CREATE INDEX votes_target ON votes(target);
CREATE TABLE reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  target TEXT NOT NULL,
  reporter TEXT NOT NULL,
  reason TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  resolved INTEGER NOT NULL DEFAULT 0,
  UNIQUE (target, reporter)
);
CREATE TABLE rate_events (
  key TEXT NOT NULL,
  action TEXT NOT NULL,
  ts INTEGER NOT NULL
);
CREATE INDEX rate_idx ON rate_events(key, action, ts);
CREATE TABLE audit (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ts INTEGER NOT NULL,
  actor TEXT NOT NULL,
  action TEXT NOT NULL,
  target TEXT,
  detail TEXT
);
