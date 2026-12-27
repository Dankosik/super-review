# Java abstractions

## java.abstractions.earn-the-boundary

**Load-bearing boundaries.** Test each class, interface, hierarchy, builder,
factory, and generic type against a direct concrete class, record, method,
constructor, or `try`-with-resources scope. Ask what decision the boundary hides
from callers versus the indirection it adds.

Check whether each seam is real. A `*Service`/`*ServiceImpl` interface twin
justified only by an internal test double is a hypothetical seam. A layer
forwarding calls without hiding a decision or dependency is a Middle Man.
Inheritance used only to share helper code couples implementations where
composition states the collaboration directly. For a wrapper class, builder,
factory, registry, or fluent chain, compare the invariants and decisions it
owns with the setup callers still perform. Deepen leaky boundaries that
push raw maps, casts, boolean modes, or framework plumbing into callers.
Collapse generic parameters that express no real relationship at call sites.

**Keep when:** an interface, superclass, wrapper, or annotation participates in
real substitution, an extension boundary, framework proxies, reflection, service
loaders, serialization, or public/protected consumer contracts; a narrow
single-production-implementation seam isolates a non-deterministic external
boundary (`Clock`, RNG, or a third-party gateway without a loopback harness,
never `*Service`/`*ServiceImpl` or repository mock twins); or missing
dynamic/external context leaves that contract open. Add no new dependency or
architectural layer unless the code in scope already shows the burden. Show
which implementation detail or forwarding step callers can forget.
