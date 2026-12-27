# Java duplication

## java.duplication.share-knowledge

**Shared knowledge.** Which sites define the same rule or mechanism
independently, and which simply use it? Show what their callers need
to agree on even if the implementations differ. Split a shared base
method when hooks and flags force independent policies to evolve together.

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

Where an exhaustive `switch` over a sealed type or a required constructor
parameter exposes a missed edit through a compile error, judge the extra
edit cost. Case coverage alone cannot establish agreement on results.
A reverse parser or lookup with a `default` branch can silently
miss a case even when its forward `switch` is exhaustive. For a key set
the assigned code declares or edits, read both directions.

Treat DTO mapping, construction, and boundary translation in context: similar
field assignments between distinct external contracts are not automatically one
abstraction, and generated output remains excluded. When handwritten mechanics or
boundary glue duplicate an existing JDK (within `--release`) or declared-library
operation, delegate the generic mechanism while keeping domain rules local
(applying `existing-helpers` for full owner hierarchy and boundary equivalence
checks). Show which repeated decision a shared method would own and what
variation remains with each caller.
