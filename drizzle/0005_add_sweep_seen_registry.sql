CREATE TABLE sweep_seen (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  source_key TEXT NOT NULL,
  external_id TEXT NOT NULL,
  title TEXT NOT NULL,
  source_url TEXT NOT NULL,
  disposition TEXT NOT NULL,
  matched_slug TEXT,
  first_seen TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX idx_sweep_seen_source_external ON sweep_seen (source_key, external_id);
