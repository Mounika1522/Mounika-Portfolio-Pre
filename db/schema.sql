CREATE TABLE IF NOT EXISTS portfolio (
  id         INTEGER PRIMARY KEY CHECK (id = 1),
  data       JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS portfolio_history (
  id       BIGSERIAL PRIMARY KEY,
  data     JSONB NOT NULL,
  saved_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
