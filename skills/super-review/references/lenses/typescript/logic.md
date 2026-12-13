# TypeScript logic

## ts.logic.fewer-moving-parts

**Moving parts.** Which cases, passes or intermediate values could
disappear while making the result easier to check? Judge the whole
computation from the origin of its inputs to the use of its result.

A general path might already cover the edge. Normalization or an identity
value can remove a special case. Independent conditions may avoid a
product of branches. A direct computation may avoid a sort, an intermediate
collection or a conversion followed by its inverse.

**Equivalence.** For each removed case or step, quote the lines showing
where those inputs go and why values, errors, effects and order stay the
same. Include relevant edges such as absence, empty and single values,
limits, negative inputs and overflow. If source cannot establish
equivalence, withhold the recommendation. If behavior would change,
keep the observation and leave the remedy unresolved.

**Keep when** a case makes a requirement visible, an early exit explains
the common path, or a unified formula would be harder to verify. Preserve
documented cost decisions and fast paths that skip allocation, locking
or I/O setup. Flag missing rationale for a non-obvious guard.

**TypeScript.** Check empty reductions with and without an initial
value, empty extrema and whether iteration skips or visits holes in sparse
arrays. Preserve distinctions among `undefined`, `null`, `0`, `""`, `NaN`
and `-0`, and account for integer precision near the safe limit. Could a
table checked against `Record<Union, T>` expose a missing case?

This lens owns reachable cases and steps the reader could stop checking.
Impossible cases belong to defensive-checks, layout to control-flow,
type choices to representation, library reuse to duplication and keeping
values in sync to data-flow.
