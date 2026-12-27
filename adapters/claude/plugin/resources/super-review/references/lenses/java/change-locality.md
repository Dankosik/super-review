# Java change locality

## java.change.localize-existing-variation

**Locality of change.** Which classes, dispatch branches, mappings or
configuration must change in step for an existing variation? Shotgun
Surgery can involve complementary operations with no repeated code.
Distinguish edits the compiler requires from those a maintainer must
remember. Beyond updating any copies, which mappings or registrations
must track the decision? A nearby method or cohesive type can localize it.

A small enum switch can keep a closed decision visible. A sealed hierarchy can
express an actual closed family with distinct data/behavior, and an existing
interface can support genuine open extension. Choose from present variation
and the supported baseline, not an open/closed slogan or a demand to remove switches.
Registries, plugins, or a class per branch answer variation present today; for
imagined future cases they are Speculative Generality.

Keep boundaries that change independently: transport, persistence, and domain
shapes may intentionally differ. Before moving packages/types, inspect access
levels, module exports/opens, component scanning, reflective names, serialization,
and available consumers. Relocating code can change framework behavior even
without changing a method body.

Identify the coordinated edits that disappear and the new places a maintainer
must understand, including symmetric `encode`/`decode`, cache-key/`equals`,
`reset`/copy, single-vs-batch, or rolling **D**-to-**H** wire/persistence twins
that need manual coordination. Retain the layout when consolidation only
saves files or crosses independent contracts.
