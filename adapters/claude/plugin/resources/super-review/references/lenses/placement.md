# Placement

## go.placement.find-it-where-it-belongs

**Where it lives.** Where would a reader who knows the concept look for
each added or moved declaration? Ground the expected package and file
in the names and contents of the package's files and the module's layout
of sibling features, handlers, domain logic, storage and wiring.

Look for:

- **Feature Envy at package level**: a function or method that works mostly
  on another package's types and data, imported to do that package's job.
- **Divergent Change at file level**: a file the change grows with another,
  unrelated responsibility, so it now changes for several reasons and its
  name describes only one of them.
- **A grab-bag**: code added to `util`, `common`, `helpers`, `misc` or
  `shared` that belongs to one concept, where the concept's own package
  exists or a cohesive new one would name it.
- **Colocation**: a type, constant or helper declared far from its only
  user, or a file whose name promises one concept while the change puts
  another one in it.
- **Layout drift**: the change places code against the layout the module
  already uses consistently, by feature or by layer. One precedent or a
  split without a direction is not a layout.

Name the destination, why a reader would look there and what search the
move saves, even when it also localizes edits. Keep the current home
when the move saves no search or rests on superficial resemblance.

In Go a move within one package needs a reader who would look elsewhere.
Moving between packages changes the exported surface, may turn an
unexported name into an exported one or move it under `internal/`, and can
create an import cycle; name each consequence and the callers to update.
Keep `main` packages, build-tagged and platform files, generated files and
`_test.go` placement as the toolchain fixes them.

In a change review, a misplaced older declaration is in scope only
where the change adds to it or moves it.
