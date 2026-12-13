# Java duplication

## java.duplication.share-knowledge

**Shared knowledge.** Do the changed copies encode one rule that must evolve
together, or merely look similar? Identify the common decision and its actual
variation. A small domain helper or existing JDK/project operation can remove
repeated mechanics; a generic base class with hooks and flags may couple unrelated
operations more than the repeated code did.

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

A `switch` expression over a sealed type or a required constructor parameter
connects its copies through a compile error, so such a copy costs an extra edit
rather than silent divergence; judge it by that cost. A reverse table, such as a
parser or lookup ending in a `default` branch, is not connected even when its
forward `switch` is exhaustive; read both directions for a key set the assigned
code declares or edits.

Treat DTO mapping, construction, and boundary translation in context: similar
field assignments between distinct external contracts are not automatically one
abstraction, and generated output remains excluded. When handwritten mechanics or
boundary glue duplicate an existing JDK (within `--release`) or declared-library
operation, delegate the generic mechanism while keeping domain rules local
(applying `existing-helpers` for full owner hierarchy and boundary equivalence
checks). Extract shared knowledge, not accidental syntax, and show what change
to the implemented rule becomes local.
