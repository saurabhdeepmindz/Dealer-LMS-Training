// @fix DEF-PLT-002 (proposal A) · pseudo-code
// source-code/backend/libs/database/src/module.ts
//
// PROVIDE the Knex instance (from DatabaseSettings, role app) and TransactionHelper(KnexTransactionRunner, RlsSession).
// CLOSE the pool when the application stops.
// Binding each repository into the apps belongs to S20.2 (DEF-PLT-001: no app can start today).

// NOT TRIED: no code yet; it is written test-first in the merge task.
