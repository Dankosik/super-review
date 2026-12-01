# Go context

Go, TypeScript, Rust and Java have language contexts in this review. Tests in
another language are listed as excluded.

## Where tests live

- Same-package white-box tests (`*_test.go` in `package foo`) and external
  black-box tests (`package foo_test`, seeing only exported API). Runnable
  examples (`func Example...`) assert only with an `// Output:` or
  `// Unordered output:` comment; without one they compile without executing as
  assertions. Fuzz targets (`func Fuzz...`) run their seed corpus unless skipped.
- Skipped or unexecuted tests: `t.Skip` / `testing.Short()`, `//go:build`
  constraints (such as `integration` or `e2e`) not enabled in CI, and retries in
  CI scripts that mask flaky failures.

## Choosing a mutant

Go rejects unused local variables and imports at compile time, so a mutant that
leaves an unread local or import fails to compile and proves nothing about the
tests. Type-checked signatures and channel directions need no test.

Go-specific mistakes worth probing (beyond the generic classes in `questions/`):

- Wrapping with `%v` instead of `%w` when `errors.Is`/`errors.As` is promised,
  or returning a typed `nil` concrete pointer as `error`.
- Dropping `rows.Err()` or `scanner.Err()` after iteration, or omitting
  `defer resp.Body.Close()`.
- Passing `context.Background()` instead of the caller's `ctx`, or dropping a
  `ctx.Done()` branch from `select`.
- Mutating a caller's backing array through an uncapped sub-slice (`s[:n]` vs
  `s[:n:n]`).

## Writing a witness

Place the witness beside the package's existing table-driven or subtest style
(`t.Run`), using its fakes and helpers. Use an injected clock or stdlib
virtual-clock helpers verified against `go.mod` and `GOROOT/src` rather than
`time.Sleep`; coordinate goroutines through channels, `sync.WaitGroup`, or
observable state, and assert what callers observe (`errors.Is`, returned values,
HTTP response, recorded events).

## Reading a test for stability

`t.Parallel()` subtests sharing package globals, shared mocks, open ports, or
`os.Setenv` (Go forbids `t.Setenv` alongside `t.Parallel()`), `time.Sleep`
before assertions, unjoined goroutines outliving `Test*` (calling `t.Errorf`
after completion panics), and asserting iteration order over a `map` produce
order-dependent failures.

## Dependencies

The version in use is resolved by `go.mod`/`go.sum`. Read dependency source on
disk under `vendor/` or `GOMODCACHE` (`~/go/pkg/mod`) and `GOROOT/src` without
downloading. When absent on disk, record the step as an assumption.

## Not a finding in Go

Table-driven test formatting style. Using `t.Fatal` on setup errors. Testing
unexported helpers when no team rule forbids it.
