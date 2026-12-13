# Rust conventions

## rust.conventions.follow-established-approach

**One way per concern.** Does the change make maintainers learn two
ways to handle the same recurring concern? Consider the project's own
choices for errors, instrumentation, async work or newtypes.

Use the owning crate as the baseline. Compare several uses in that crate
with workspace precedent. A library can deliberately expose typed errors
while a sibling binary uses an opaque error.

A convention needs consistent local practice. A single example or a
deprecated form proves little. Mixed practice has a direction only with
evidence such as a design decision, deprecation or consistent newer uses.

Recommend aligning when the established approach states the same contract, and
name the concrete cost: the two mechanisms a reader must reconcile, or the
places a change to the concern would now need to cover. A new dependency that
duplicates one the crate already uses for the same role is strong evidence of a
second way; a bridge between two libraries is compatibility, not a second way.
Spelling and formatting are not findings; team rules and committed lint
configuration decide those. When the established mechanism also does something
the new code does not, adopting it changes behavior. Where that difference is a
decision, such as retrying or classifying errors differently, report the
divergence and leave the remedy unresolved; where it only changes what callers
or logs observe, recommend aligning and state the effect.

Retain the new form when the established one does not fit this contract, or when
it is clearly better and the change starts an intended migration; say so and
name the old uses it leaves, without turning unchanged code into a cleanup
backlog. MSRV and features bound the remedy.

Reimplementing an existing helper's operation belongs to duplication; one
decision spread across files belongs to change-locality. This lens owns the
choice between approaches to a concern. Name the concerns searched and the uses
compared in coverage, so a clean result shows what was looked for.
