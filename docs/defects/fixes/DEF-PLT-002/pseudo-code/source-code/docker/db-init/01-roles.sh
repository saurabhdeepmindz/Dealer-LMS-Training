// @fix DEF-PLT-002 (proposal B) · pseudo-code
// source-code/docker/db-init/01-roles.sh
//
// ADD role dealer_jobs: LOGIN, not superuser, no BYPASSRLS, owns nothing (only if the owner accepts question 1).
// GRANT USAGE on the schema; table rights come from migration 202612271146, for two tables only.

// NOT TRIED: no code yet; it is written test-first in the merge task.
