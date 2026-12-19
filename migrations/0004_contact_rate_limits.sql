CREATE TABLE contact_rate_limits (
  scope_key TEXT NOT NULL,
  window_start INTEGER NOT NULL,
  hits INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  PRIMARY KEY (scope_key, window_start)
);

CREATE INDEX idx_contact_rate_limits_expiry ON contact_rate_limits(expires_at);
