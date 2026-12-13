# Go context

Go, TypeScript, Rust and Java have language contexts in this review. Source in
another language is listed as excluded, not reviewed by analogy.

## Where Go code says what it does

Doc comments on packages, types, functions, and exported fields. Signatures and
types: `(T, error)` vs `(T, bool)`, sentinel `var Err*` values and custom error
types (`Unwrap`, `Is`, `As`), context parameters, struct tags (`json`, `yaml`,
`db`), channel directions (`<-chan`, `chan<-`), units in names (`TimeoutMs`,
`time.Duration`), and metric, log, or flag descriptions.

## Verify in source

Identify the implementation selected by `go.mod`, active `go.work` overrides,
`replace` directives and vendor mode. `go.sum` can include unused versions.
Read the selected local source (workspace, replacement, `vendor/`,
`GOMODCACHE` or `GOROOT/src`) without builds or downloads. If selection is
unclear or source is missing, mark only the dependent step `unproven`.
Name the module, known version and unresolved question.

## Questions to settle before claiming

- **Go version baseline**: check the `go` directive in `go.mod` and on-disk
  stdlib source before claiming version-sensitive semantics such as loop
  variable capture or unstopped timer/ticker collection.
- **Interfaces, nil, and value copies**: can a `nil` concrete pointer escape as
  a non-nil interface (`err != nil` while dereferencing panics), can a `nil`
  map be written, or is a struct carrying live synchronization primitives
  copied by value?
- **Data races and concurrent map access**: are shared maps read and written
  concurrently without synchronization (fatal unrecoverable runtime crash, not
  catchable by `recover`), or are shared slices, interfaces, or fields mutated
  across goroutines without a happens-before edge?
- **Cancellation, channels, and `defer`**: can a channel send or receive block
  forever when its peer exits on `ctx.Done()`, or can a closed channel cause a
  send panic or zero-value wakeup? Do `defer` calls run at function return
  rather than loop exit, or alter named return values?
- **Shared backing storage and unmarshaling**: does appending to an uncapped
  sub-slice overwrite a caller's backing array, or does `encoding/json`
  case-insensitive matching or partial failure leave mutated fields behind?
- **Iterators and stream closure**: do `Next`/`Scan` loops check `Err()` after
  stopping so I/O failures are not treated as clean EOF, and are response or
  stream bodies closed on every success path?

## Not a bug in Go

A style or lint preference without observable harm. Returning a `nil` slice
where callers iterate or check `len` (`len(nil) == 0`). Omitting a `nil` check
on a receiver or error when `errors.Is`/`errors.As` or the method handles `nil`
by design.
