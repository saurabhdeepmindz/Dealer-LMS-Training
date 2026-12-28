// @fix DEF-PLT-002 (proposal A) · pseudo-code
// source-code/backend/config/database.ts
//
// KEEP DatabaseTlsConfig as it is.
// ADD DatabaseSettings.read(env, role: app | owner | jobs):
//   host, port, database, pool size from the environment; user and password of that role; refuse a missing one by name.
//   RETURN { ...settings, ...DatabaseTlsConfig.options(appEnv, caCertificate) }

// NOT TRIED: no code yet; it is written test-first in the merge task.
