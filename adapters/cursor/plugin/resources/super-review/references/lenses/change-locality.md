# Change locality

## go.change.localize-existing-variation

**Change coupling.** Which sites must change in step when one implemented
decision changes? Shotgun Surgery can involve complementary operations
with no repeated code. Divergent Change forces unrelated edits through
the same place. Use the affected declarations and callers to distinguish
compiler-required edits from those a maintainer must remember.

Localize that decision at an existing or proportionate boundary with a concrete
owner. Show which coordinated edits disappear and which dependencies remain.
The benefit is not the smallest file count: transport mapping, domain policy,
and persistence may legitimately change together while owning different
representations or contracts.

A registry, plugin system, generic pipeline or extension point earns its
place when it reduces the knowledge needed for the demonstrated change.
Building one for imagined variation is Speculative Generality.

Name all verified participating paths and the decision they share, including
symmetric counterparts (`Encode`/`Decode`, cache-key builders, `Clone`/`Reset`,
single vs batch entry points, and rolling **D**-to-**H** format readers) where
adding one field or variant forces unlinked manual edits in twin sites.
For repeated rules, what must a maintainer coordinate beyond editing
each copy? A different reader, writer or recovery path can add that cost.
