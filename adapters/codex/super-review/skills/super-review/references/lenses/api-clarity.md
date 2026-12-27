# API clarity

## go.api.express-the-call

**Caller obligations.** What must callers know or do to invoke the operation
and use its results? Compare the declaration with representative calls. Which
units, options, ownership or sequencing rules require reading the body? What
work does the signature impose even when those rules are clear?

Use Go's ordinary returns to express values, absence, and failure. An additional
`ok` or `error` can clarify an existing sentinel protocol; a valid zero result
does not need a new failure channel. Name same-typed results when that explains
the signature, without requiring naked returns. Keep a result struct when its
fields form a meaningful value, not merely because multiple returns look untidy.
Output pointers may have a real mutation or reuse contract; inspect callers
before replacing them with returned values.

Prefer the smallest clarification: a name, existing value type, or narrower
operation before an options structure or builder. Several independent flags can
hide distinct operations, but a clear local boolean need not become a new type.
Judge actual uses rather than hypothetical callers. Keep supported zero values,
absence, error contracts, and mutation ownership visible; document non-obvious
caller obligations rather than manufacturing constructors or validation.

Do not add product capabilities or validate business requirements. For exported
changes, inspect compatibility and available consumers. Function values, interface
satisfaction, and external users can matter beyond direct calls; an empty literal
search does not prove absence. Apply the shared contract's compatibility judgment
to the remedy while retaining any demonstrated call-site burden.

Show a representative call before and after, or an equivalent concrete change,
and explain which assumption or step callers can drop.
