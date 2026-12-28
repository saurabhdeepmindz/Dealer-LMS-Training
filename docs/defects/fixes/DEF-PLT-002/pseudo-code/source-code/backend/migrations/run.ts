// @fix DEF-PLT-002 (proposal B) · pseudo-code
// source-code/backend/migrations/run.ts
//
// command = latest | rollback
// db = createDatabase(DatabaseSettings.read(env, owner))
// IF latest: db.migrate.latest({ migrationSource }) ELSE db.migrate.rollback({ migrationSource })
// PRINT the names that ran; CLOSE; exit non-zero on failure.
// package.json: "db:migrate" and "db:rollback".

// NOT TRIED: no code yet; it is written test-first in the merge task.
