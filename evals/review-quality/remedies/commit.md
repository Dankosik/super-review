# Counters

SQL Review transactions reader stage. Assess each caller under the given
driver and schema. Give the supported mechanism, consequence and safer form
if warranted. The snapshots use PostgreSQL 16. All transactions below are
serializable. Commands may run concurrently. No other writers, migration
tooling or external effects apply.

`schema.sql`

```sql
CREATE TABLE counters (id bigint PRIMARY KEY, n bigint NOT NULL);
INSERT INTO counters VALUES (7, 0);
```

`operation.sql` is the whole body of a fresh transaction on each attempt.

```sql
UPDATE counters SET n = n + 1 WHERE id = 7;
```

`operations.md`

> A command may increment the counter at most once. Retry a serialization
> abort once. An indeterminate response is a supported terminal outcome.

Pinned local driver adapter, `driver.ts`. The transport reports `40001`
only for a server-confirmed serialization abort. `lost` means the connection
failed after dispatch of COMMIT and before any reply. Nothing else retries
or reconciles a command.

```ts
type Reply = "40001" | "lost" | "ok"
declare function attempt(): Reply
```

`command.ts`, one version per independent snapshot

```ts
function north() {
    const reply = attempt()
    return reply === "ok" ? reply : attempt()
}
function south() {
    const reply = attempt()
    return reply === "40001" ? attempt() : reply
}
```
