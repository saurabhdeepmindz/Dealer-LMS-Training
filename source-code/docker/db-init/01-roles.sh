#!/bin/bash
# Runs once, when the volume is empty. Three roles: dealer_owner makes the tables (migrations); dealer_app is what the
# application and the tests connect as: not a superuser, owns nothing, cannot bypass row-level security (condition C3).
# dealer_jobs is for the two cross-tenant jobs; its rights and policies on two tables come from a migration.
set -euo pipefail
psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -v owner_pw="$DB_OWNER_PASSWORD" -v app_pw="$DB_APP_PASSWORD" -v jobs_pw="$DB_JOBS_PASSWORD" <<'SQL'
CREATE ROLE dealer_owner LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOBYPASSRLS PASSWORD :'owner_pw';
CREATE ROLE dealer_app LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOBYPASSRLS PASSWORD :'app_pw';
CREATE ROLE dealer_jobs LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOBYPASSRLS PASSWORD :'jobs_pw';
ALTER DATABASE dealer OWNER TO dealer_owner;
ALTER SCHEMA public OWNER TO dealer_owner;
GRANT CONNECT ON DATABASE dealer TO dealer_app, dealer_jobs;
GRANT USAGE ON SCHEMA public TO dealer_app, dealer_jobs;
ALTER DEFAULT PRIVILEGES FOR ROLE dealer_owner IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO dealer_app;
ALTER DEFAULT PRIVILEGES FOR ROLE dealer_owner IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO dealer_app;
SQL
