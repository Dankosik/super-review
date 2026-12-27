# Naming

## go.naming.intent

**Vocabulary.** What does the name suggest in its package, receiver and local
scope? Compare that reading with the declaration and representative uses.
Mysterious Names hide units, state or effects, split one concept across terms,
or conflate roles. If one name cannot fit all uses, show the conflicting roles.

Recommend the smallest rename that resolves the ambiguity in the project's
vocabulary. `invoice.Total` needs no repeated package name. In a conversion,
distinguishing an incoming request from a stored record can matter more than
longer names.

Keep ordinary `ctx`, `err`, receivers, and loop indices when their scope makes
them clear. Keep deliberately different concepts under different names. Follow explicit
team vocabulary; otherwise another equally understandable spelling is not a
finding. Preserve comments explaining why; renaming does not replace that context.

Inspect callers and compatibility before an exported rename under the shared
contract.
