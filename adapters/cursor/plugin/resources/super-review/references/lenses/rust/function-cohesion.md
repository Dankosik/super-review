# Rust function cohesion

## rust.functions.extract-for-clarity

**Load-bearing helpers.** Read the function, its immediate helpers, and their
calls as one operation. Extract a helper when its name, inputs, output, and
error state a complete decision the caller can use without opening its body.
A callback in a linear operation can own a separate policy. When its branches
translate domain outcomes into decisions for the caller, try naming the whole
mapping so readers can follow the operation and inspect the policy separately.
Keep a short translation inline when its name would only repeat the expression.
When a helper forwards arguments unchanged or updates the caller's locals
through `&mut` parameters and bookkeeping tuples, which part of the operation
can a reader understand in isolation? Inline single-caller fragments that
force readers to reconstruct one step across declarations. Weigh the clarity
of the remaining pipeline against added arguments, lifetimes, trait bounds,
and navigation.

## rust.functions.coherent-purpose

**One story.** Separate mixed responsibilities when one function interleaves
orchestration or I/O with domain decision rules, state transitions, or byte,
index, or wire arithmetic; switches between unrelated bodies on a boolean or
mode parameter; or scatters a calculation across calls that thread a Data
Clump of parameters. A closure's captures can bury the inputs to a separate
decision. A method that never reads `self` may express a standalone operation
more clearly as an associated or free function. When `new` also performs I/O
or spawns a task, ask whether construction and startup form one operation.

**Keep when:** a linear transformation, clear orchestration with `?`, or a long
flat `match` with parallel arms already tells one story; a single-caller helper
encapsulates a complete decision; a trait fixes an unused `&self` signature; or
moving code across a call would shift a guard, transaction, or owned value's
`Drop` boundary or manufacture borrow-checker friction solved by extra `.clone()`,
boxing, or `Arc`. Ordinary functions suffice here; new service structs, builders,
or traits belong to abstractions.
