#!/bin/bash
# Runs once, when the volume is empty. Two roles: dealer_owner makes the tables (migrations); dealer_app is what the
# application and the tests connect as: not a superuser, owns nothing, cannot bypass row-level security (condition C3).
set -euo pipefail
psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -v owner_pw="$DB_OWNER_PASSWORD" -v app_pw="$DB_APP_PASSWORD" <<'SQL'
CREATE ROLE dealer_owner LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOBYPASSRLS PASSWORD :'owner_pw';
CREATE ROLE dealer_app LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOBYPASSRLS PASSWORD :'app_pw';
ALTER DATABASE dealer OWNER TO dealer_owner;
ALTER SCHEMA public OWNER TO dealer_owner;
GRANT CONNECT ON DATABASE dealer TO dealer_app;
GRANT USAGE ON SCHEMA public TO dealer_app;
ALTER DEFAULT PRIVILEGES FOR ROLE dealer_owner IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO dealer_app;
ALTER DEFAULT PRIVILEGES FOR ROLE dealer_owner IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO dealer_app;
SQL
