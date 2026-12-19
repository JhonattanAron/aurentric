ALTER TABLE authorization_requests ADD COLUMN params_json TEXT NOT NULL DEFAULT '{}';

CREATE TABLE oauth_tokens (
  token_hash TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  client_id TEXT NOT NULL REFERENCES applications(client_id) ON DELETE CASCADE,
  scopes_json TEXT NOT NULL,
  access_token_expires_at TEXT NOT NULL,
  originating_auth_code_hash TEXT,
  revoked_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX idx_oauth_tokens_user_client ON oauth_tokens(user_id, client_id);
CREATE INDEX idx_oauth_tokens_expiry ON oauth_tokens(access_token_expires_at);
CREATE INDEX idx_oauth_tokens_auth_code ON oauth_tokens(originating_auth_code_hash);
