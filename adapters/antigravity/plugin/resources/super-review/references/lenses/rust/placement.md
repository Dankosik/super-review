# Rust placement

## rust.placement.find-it-where-it-belongs

**Where it lives.** Where would a reader who knows the concept look for
each added or moved item? Ground the expected crate, module and file in
the module tree from `lib.rs` or `main.rs`, what each module holds and how
sibling features arrange domain types, I/O, handlers and wiring.

Look for:

- **Feature Envy at module level**: a function or `impl` block that works
  mostly on another module's types and data, reaching into it to do that
  module's job.
- **Divergent Change at file level**: a module file the change grows with
  another, unrelated responsibility, so it now changes for several reasons
  and its name describes only one of them.
- **A grab-bag**: code added to `utils`, `common`, `helpers`, `misc` or
  `shared` that belongs to one concept, where the concept's own module
  exists or a cohesive new one would name it.
- **Colocation**: a type, constant, trait or helper declared far from its
  only user, or a module whose name promises one concept while the change
  puts another one in it.
- **Layout drift and horizontal scattering**: a departure from a consistent
  crate layout, or a capability hard to find across layer folders
  (`handlers/`, `services/`, `dtos/`, `repositories/`) where a vertical
  module (`order::{model, rules, repo}`) would give it a recognizable home.
  Respect a crate-wide layout. One precedent is not a layout.

Name the destination, why a reader would look there and what search the
move saves, even when it also localizes edits. Keep the current home
when the move saves no search or rests on superficial resemblance.

In Rust the module path is part of an item's name. Moving a public item
changes its path for every user; keep the old path with a `pub use`
re-export where the crate is published or other crates import it, and name
it. A move changes what `pub(crate)`, `pub(super)` and private items can
see, and an inherent `impl` must stay in the crate that defines its type.
Moving between crates of a workspace changes `Cargo.toml` dependencies and
can create a cycle. Keep `mod.rs` or `name.rs` as the crate already does,
and keep what the toolchain places by convention: `build.rs`, `src/bin/`,
`examples/`, `benches/` and `#[cfg(test)]` modules.

In a change review, a misplaced older item is in scope only
where the change adds to it or moves it.
