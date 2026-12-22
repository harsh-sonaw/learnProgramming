CREATE TABLE IF NOT EXISTS app_data (
  user_id TEXT NOT NULL,
  data_key TEXT NOT NULL CHECK (
    data_key IN ('profile', 'forumPosts', 'sandboxCode', 'sandboxLanguage')
  ),
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, data_key)
);

CREATE TABLE IF NOT EXISTS convex_app_data_archive (
  convex_id TEXT PRIMARY KEY,
  user_id TEXT,
  browser_sync_id TEXT,
  data_key TEXT NOT NULL CHECK (
    data_key IN ('profile', 'forumPosts', 'sandboxCode', 'sandboxLanguage')
  ),
  value JSONB NOT NULL,
  convex_creation_time DOUBLE PRECISION NOT NULL
);
