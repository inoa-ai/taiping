CREATE TABLE IF NOT EXISTS survival_scores (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  completed INTEGER NOT NULL,
  accuracy INTEGER NOT NULL,
  speed INTEGER NOT NULL,
  elapsed INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_survival_scores_rank
ON survival_scores(completed DESC, accuracy DESC, speed DESC, elapsed ASC, created_at ASC);
