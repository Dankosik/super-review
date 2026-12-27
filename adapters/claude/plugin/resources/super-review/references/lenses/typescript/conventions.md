# Conventions

## ts.conventions.follow-established-approach

**One way per concern.** Does the change make maintainers learn two
ways to handle the same recurring concern? Consider the project's own
choices for data fetching, form state, theme tokens or failures.

Use the owning package as the baseline. Compare several uses, including
sibling modules, local helpers and competing dependencies in `package.json`.
Wider workspace precedent provides context.

Without an explicit team rule, a convention needs consistent local practice.
A single example or a deprecated form proves little. Mixed practice has a
direction only with evidence such as a design decision, deprecation or
consistent newer uses.

For the same contract, show what a reader must learn twice or which
adopted rule applies. Repetition within one approach alone establishes
no competing convention. A new dependency that
duplicates one the package already uses for the same role is strong evidence of
a second way; a bridge between two libraries is compatibility. Spelling, import
style and formatting become findings only when they impose a concrete burden; team
rules and the project's lint configuration decide those. When the established
mechanism also does something the new code does not, adopting it changes
behavior. Where that difference is a decision, such as retrying, attaching
credentials or classifying errors, report the divergence and leave the remedy
unresolved; where it only changes what callers or logs observe, recommend
aligning and state the effect.

Retain the new form when the established one does not fit this contract, or when
it is clearly better and the change starts an intended migration; say so and
name the old uses it leaves, without turning unchanged code into a cleanup
backlog. Framework conventions for React, Next.js, Tailwind or shadcn/ui stay
with the selected frontend profiles; this lens compares the project's own
choices.

Name the concerns and uses compared in coverage, even on a clean result.
