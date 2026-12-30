CREATE TABLE IF NOT EXISTS content (key TEXT PRIMARY KEY, value TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS leads (id TEXT PRIMARY KEY, created TEXT NOT NULL, payload TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'Ново');
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS request_limits (key TEXT PRIMARY KEY, count INTEGER NOT NULL);
