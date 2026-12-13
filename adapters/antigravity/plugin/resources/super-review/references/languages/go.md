# Go context

**Compatibility and verification roots.** Read the nearest enclosing `go.mod` at
H and the file's build constraints. The module's `go` directive sets the
supported language and standard-library baseline (unless a file's
`//go:build go1.x` constraint raises it for that file); a newer local toolchain,
`toolchain` directive, or sibling module does not authorize newer syntax or
APIs. Identify the implementation selected by the build, including active
`go.work` overrides, `replace` directives and vendor mode. `go.sum` records
checksums and can include unused versions. Verify API availability and
boundary behavior in the selected source on disk (workspace, replacement,
`vendor/`, `GOROOT` or `GOMODCACHE`).
Account for version/platform build-tagged files without assuming mutually
exclusive implementations coexist. Missing version or consumer context limits
advice; never upgrade or run builds, `gofmt`, `goimports`, or linters.

**Scope.** Exclude `*_test.go` files, generated files, and vendor trees (using
tests selectively only as caller evidence). Resolve Go lenses and profiles
through [language routing](../languages.md).

**Craft and judgment.** Apply language idioms only inside your assigned lens.
Read source against direct, idiomatic Go under the module baseline: package-qualified
names, plain functions and concrete types before interfaces (declared at the
consumer), useful zero values, errors returned last and handled once, normal
path at the left edge, `context.Context` passed rather than stored, and clear
goroutine termination (how an existing end reads, not a leak hunt). An idiom
earns acceptance only by what it removes (a branch, variable, qualifier, check,
or coordinated edit); a struct does not need an interface twin, constructor,
getter layer, or immutable clone by default. Respect committed lint config such
as `.golangci.yml` without recommending what it denies or auditing its
violations, and skip formatting/import-order churn.

**Preservation.** Check only properties implicated by the proposed change:
- **Nil vs empty and zero values:** whether callers distinguish `nil` from empty
  slices/maps or absent from zero values.
- **Sharing, mutation, and copying:** slice/map aliasing (a shallow copy is not
  deep independence), receiver/promoted method sets, and values that must not be
  copied (`*T` receivers, `sync` types).
- **Errors and control order:** error identity and matching
  (`errors.Is`/`As`/`AsType`), evaluation/short-circuit order, and `defer` scope
  or resource lifetime.
- **Public contracts:** exported renames, signature/embedding changes, or new
  wrapped errors can change contracts beyond local call sites; state constraints
  concretely without claiming tested equivalence or performance gains.
