# Java function cohesion

## java.functions.coherent-purpose

**One story.** Read the changed method, its private helpers, collaborators, and
calls as one operation. Separate responsibilities when a method mixes high-level
orchestration with low-level parsing, formatting, or mode-switched branches
sharing little. Inline or regroup single-caller private helpers when they chop
one linear sequence into step-by-step fragments that force readers to jump
across methods without hiding a decision; neither a line budget nor helper count
establishes cohesion.

## java.functions.extract-for-clarity

**Load-bearing helpers.** Extract a method with explicit inputs and a return
value when a domain rule or independent calculation becomes understandable
on its own. For repeated logic, compare how each caller reads with the
decision named. Avoid helpers that take opaque parameter rows, boolean modes,
or hidden mutable fields just to relocate lines. Keep temporary state local.

**Keep when:** a linear method already tells its story clearly in place; or
moving statements across a method or bean boundary would alter checked-exception
propagation, `synchronized` scope, `try`-with-resources lifetime, or
annotation-driven proxy behavior (self-invoking a private `@Transactional` or
`@Async` helper bypasses Spring/CDI proxies, while moving code to another bean
adds a real boundary). Keep local calculations as methods; new service layers or
interfaces belong to abstractions. Show the named operation and what becomes
independently understandable.
