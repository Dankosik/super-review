# Duplication

## go.duplication.share-knowledge

**Shared knowledge.** Compare the repeated implementations and their actual
consumers. Establish which existing decision they encode, who owns it, and why
they should change together. Similar text, fields, or types do not establish a
shared rule; do not infer policy ownership from appearance alone.

**Search from decisions.** Could a change to a limit, mapping, format,
classification or validation rule leave a second owner behind? Search
the whole snapshot beyond the assigned area for evidence that survives a
rewrite. This includes alternate units and spellings, external identifiers
and functions with the same inputs and results. A common number needs
its unit or identifier. Read each match.

With a base revision, include the old value and old names. A stale copy
matters when both sites encode one decision. A partner outside reviewed
source (configuration, chart, migration, schema or protocol) can supply
evidence. Anchor the candidate in reviewed source. A fallback used only
when an external value is absent has a different job.

Go has no exhaustive switch, so a table over a key set is not connected to its
counterpart by the compiler. For a key set the assigned code declares or edits,
read both directions: encode and decode, format and parse, label and lookup.

Centralize demonstrated shared knowledge in the smallest meaningful operation,
and separate a shared helper when flags, callbacks, or divergent caller
contracts force unrelated decisions together. When handwritten mechanics or
boundary glue duplicate an existing Go stdlib (at the module's `go` directive)
or declared-module operation, delegate the generic mechanism while keeping
domain rules local (applying `existing-helpers` for full owner hierarchy and
boundary equivalence checks).

Keep coincidentally similar policies with independent owners separate, and keep
ordinary local repetition when sharing forces callers to learn more machinery
than it hides. Identify every inspected participating use and the evidence for
shared or independent reasons to change; return your duplication rationale even
when the remedy involves extraction.
