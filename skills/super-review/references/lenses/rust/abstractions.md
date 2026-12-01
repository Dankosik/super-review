# Rust abstractions

## rust.abstractions.earn-the-boundary

**Load-bearing boundaries.** Test each trait, generic parameter, wrapper,
builder, or macro against the direct concrete type or function using the
Deletion test: what responsibility or real variation does it hide from callers,
and what do callers learn in exchange?

- **Hypothetical seams and Middle Men:** flag traits whose only second
  implementation is an internal test double (especially when generic parameters
  thread through intermediate types), forwarding layers or 1:1 internal
  DTO/error mirrors enforcing no invariant or wire seam, one-action structs
  hiding a function, internal event buses over synchronous calls, and
  Speculative Generality where callers pass fixed values or crate-closed
  alternatives read directly as an `enum`.
- **Generic and trait obligations:** move trait bounds off `struct`/`enum`
  declarations onto the `impl` blocks that need them (unless required by a
  `Drop` impl or an associated-type field); use associated types when
  each implementation fixes the output; lift identical trait method bodies into
  provided methods; drop `#[async_trait]` or manual `BoxFuture` erasure on
  internal static traits when MSRV supports native `async fn`/`impl Future`;
  and replace bespoke traits duplicating standard traits or single-method
  closures.
- **Macros and derives:** prefer functions or `const` tables over macros that
  hide control flow (`return`/`?`), synthesize unsearchable identifiers, or
  invent tiny DSLs; prefer derives over field-by-field impls, or manual impls
  when derives add false generic bounds or expose sensitive fields.

**Keep when:** a single impl crosses a real capability, plugin, or dependency
boundary, or a narrow single-implementation seam isolates a non-deterministic
external boundary (`Clock`, RNG, or third-party gateway without an in-repo
loopback harness); an external wire DTO isolates wire compatibility from domain
rules;
`dyn Trait`/`#[async_trait]`/boxing preserves heterogeneous storage, dyn
compatibility, or `+ Send` futures for generic spawned callers; outside code
extends an open trait; a declarative macro cleanly removes uniform repetition
without hiding control flow; or external consumers depend on the public
signature. Judge macros from accessible source or contracts without executing
proc macros.
