/**
 * @file    sql-runner.ts
 * @module  Database
 * @story   US-PLT01-005
 * @subtask ST-PLT01-005-BE-04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the one small door to the database that every repository of the foundation uses (the shape of a
 * node-postgres client). No database package is added: the real client is wired later; tests use a recording fake.
 * Values always go as bindings ($1, $2 ...), never inside the SQL text.
 */
export interface SqlResult<Row = Record<string, unknown>> {
  readonly rows: Row[];
  readonly rowCount: number | null;
}

export interface SqlRunner {
  query<Row = Record<string, unknown>>(sql: string, bindings: readonly unknown[]): Promise<SqlResult<Row>>;
}
