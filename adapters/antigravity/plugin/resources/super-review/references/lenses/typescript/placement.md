# TypeScript placement

## ts.placement.find-it-where-it-belongs

**Where it lives.** Where would a reader who knows the feature look for
each added or moved declaration, component or hook? Ground the expected
package, directory and file in what the directory's files hold and how
sibling features arrange components, hooks, server code, domain logic,
data access and types.

Look for:

- **Feature Envy at module level**: a function that works mostly on another
  module's types and data, imported to do that module's job.
- **Divergent Change at file level**: a file the change grows with another,
  unrelated responsibility, such as a component file that gains data
  fetching and formatting for other screens, so its name describes only one
  of them.
- **A grab-bag**: code added to `utils`, `lib`, `common`, `helpers` or
  `shared` that belongs to one feature, where the feature's own directory
  exists or a cohesive module would name it.
- **Colocation**: a type, constant, hook or component declared far from its
  only user, such as a global `types` file holding one feature's props.
- **Layout drift**: the change places code against the layout the package
  already uses consistently, by feature or by kind. One precedent or a
  split without a direction is not a layout.

Name the destination, why a reader would look there and what search the
move saves, even when it also localizes edits. Keep the current home
when the move saves no search or rests on superficial resemblance.

In TypeScript the file is the module. A move changes every import path, may
create an import cycle or change when a module's top-level code runs, and
can change what a barrel or the package's `exports` publish; name each
consequence and the importers to update. Keep the file names and locations
a framework fixes, such as Next.js `app/` and `pages/` route files,
`layout`, `page`, `route`, `proxy` (Next.js 16) and `middleware`, and files
a bundler, test runner or code generator finds by convention. A `"use client"`
or `"use server"` boundary moves with its file, so a move must not drag server
code into a client module or the reverse.

In a change review, a misplaced older declaration is in scope only
where the change adds to it or moves it.
