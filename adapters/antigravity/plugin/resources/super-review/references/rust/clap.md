# clap mechanisms inside existing Rust questions

Use only for an implicated `clap` CLI under [Rust context](../languages/rust.md).
Verify resolved version, MSRV, and enabled features (`derive`, `env`, `string`;
disabling default features does not imply `no_std`) in `Cargo.toml`,
`Cargo.lock`, and `~/.cargo/registry/src` (or `vendor/`).

## api-clarity

- **Single-source static grammar:** express static flags, subcommands, value
  sets, and relations once via `Parser`/`Args`/`Subcommand`/`ValueEnum` instead
  of hand-synchronizing `Command` builders, extraction, and mirror structs.
- **Keep when:** the grammar is genuinely dynamic (`Command` builder), validation
  depends on runtime state, or an explicit subcommand `match` already reads
  clearly. Preserve external flag/command/value spellings across renames,
  `Option<T>` without `default_value` when `None` distinguishes unset flags for
  config precedence, `parse` (process exit) vs `try_parse` (returned error), and
  `PathBuf`/`OsString` non-UTF-8 safety.

## change-locality

- **Shared vs independent options:** flatten a shared `Args` struct only when
  subcommands encode the same decision and evolve together; keep similar-looking
  flags separate under independent contracts, preserving public arg IDs and CLI
  spellings.
