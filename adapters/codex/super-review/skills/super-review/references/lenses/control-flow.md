# Control flow

## go.flow.show-main-path

**Visible main path.** Trace the normal path, alternatives, and exits through
the complete function. Target places where a reader must hold a pending branch,
mutable loop flag, repeated check, or distant named-result update in mind to
understand a later step.

Which condition controls the next action or the result at each exit?
Guard clauses, early returns or explicit `return` expressions can eliminate
redundant branches, loop flags tested only afterward or distant named-result
mutations. A named predicate can expose the domain condition behind dense
operators. A nil or mode check may read better beside the single caller's
construction of that case. Make effect order visible when a boolean expression
or callback hides it.

**Keep when:** a `switch`, balanced `if`/`else`, or linear sequence of idiomatic
`if err != nil` checks already reads directly (matching error-check syntax is
not duplication, and linear code beats dispatch machinery); named results clarify
an exported signature or coordinate with `defer`; or a bare `return` sits in a
tiny clear function. Preserve effect order, short-circuit evaluation, `defer`
cleanup, and error returns. Show which state readers can stop tracking.
Condition correctness is outside scope.
