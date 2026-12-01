# Rust data flow

## rust.data.make-transformations-visible

**Visible ownership and transitions.** Follow each value from origin through
transformations, mutation, and eventual owner across actual uses (never from
isolated `.clone()` or `&mut` tokens). Name the obscured transition and the
smallest direct rewrite.

- **Bindings and mutation:** bind values once from the deciding `if`/`match`/
  block expression instead of placeholder `let mut` variables, reused names, or
  numbered twins; use refinement shadowing and drop `mut` once setup ends.
- **Borrow-appeasing copies and handles:** replace clones made solely to end a
  borrow, `to_owned` passed to read-only callees, or cloning out of a consumed
  value with borrows, moves, destructuring, or `mem::take`/`Option::take` when
  residual state stays valid. Split field borrows instead of cloning or adding
  `RefCell` around `&mut self`, and drop `Rc`/`Arc`/`Mutex` when one owner
  already holds `&mut`.
- **Direct transformations:** remove intermediate `collect` staging used only
  to iterate again, check length, or cross an internal helper; replace manual
  index plumbing, lookup-then-insert pairs, and hand-rolled folds with direct
  slice/iterator/map operations within MSRV; and operate directly on parsed
  values or slices instead of round-trip formatting or re-parsing internally.

**Keep when:** an owned parameter expresses transfer, snapshot, shared handle
(`Arc::clone` is not a deep copy), or task move without lifetime noise; copying
small immutable data beats lifetime ceremony; `as` expresses intentional
truncating/wrapping; `insert` vs `entry` differs on existing keys; a loop makes
effects, early exits, or accumulators clearer than combinators; or a staging
`collect` ends a borrow, establishes error precedence, or guarantees
all-or-nothing output. Name the reading benefit itself; performance alone is not
a readability claim.
