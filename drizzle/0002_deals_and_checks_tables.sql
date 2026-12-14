DROP TABLE entries;
--> statement-breakpoint
CREATE TABLE deals (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  vendor TEXT NOT NULL,
  summary TEXT NOT NULL,
  quota TEXT NOT NULL,
  conditions TEXT NOT NULL,
  region TEXT NOT NULL,
  cost TEXT NOT NULL,
  risk TEXT NOT NULL,
  category TEXT NOT NULL,
  expires_at TEXT,
  expiry_label TEXT NOT NULL,
  verification_status TEXT NOT NULL,
  source_name TEXT NOT NULL,
  source_url TEXT NOT NULL,
  official_url TEXT NOT NULL,
  first_seen TEXT NOT NULL,
  last_verified TEXT,
  last_checked TEXT NOT NULL,
  score_quota INTEGER,
  score_trust INTEGER,
  score_difficulty INTEGER,
  score_utility INTEGER,
  score_audience INTEGER,
  score_urgency INTEGER,
  score_risk INTEGER,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE checks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  deal_slug TEXT,
  source_name TEXT NOT NULL,
  source_url TEXT NOT NULL,
  status TEXT NOT NULL,
  note TEXT NOT NULL,
  checked_at INTEGER NOT NULL
);
