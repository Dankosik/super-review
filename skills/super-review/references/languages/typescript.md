# TypeScript context

**Compatibility and verification roots.** Establish the owning package and
governing compiler configuration at H from `package.json`, `tsconfig` (including
inherited and project-reference configs read as text), lockfiles, and locally
present declarations or package source in `node_modules/`. The nearest file is a
starting point, not proof it governs this source, and a newer workspace compiler
does not raise a library's supported consumer baseline. Distinguish authoring
syntax (erased at build), emitted JS (imports, enums, classes, decorators),
shipped `.d.ts` declarations, and actual runtime: `@types/node` alone proves
neither Node.js, Bun, nor Deno, and `.tsx` alone does not prove React. Missing
config limits advice; never run compilers, scripts, linters, or external
lookups.

**Scope.** Exclude test files (`*.test.*`, `*.spec.*`, test directories),
generated output, and JS/JSX (`allowJs` does not extend coverage); handwritten
`.d.ts`/`.d.mts`/`.d.cts` files remain in scope. Resolve TypeScript lenses and
profiles through [language routing](../languages.md). For established frontend
source, also follow [frontend context and owner profiles](../frontend.md).

**Craft and judgment.** Apply language idioms only inside your assigned lens.
Read source against direct, idiomatic TypeScript under the package's compiler
settings and runtime: discriminated unions and narrowing over casts, untrusted
inputs typed `unknown` and parsed once, `satisfies` where annotations widen and
`as` skips checking, return annotations where inferred types widen across
branches, `const` by default, and visible promise-failure handling at the call
(`void` marks intent without handling rejections, judged for readability rather
than as a bug hunt). Keep existing exhaustiveness checks on closed-union
`switch` statements. An idiom earns acceptance only by what it removes (a cast,
assertion, branch, check, or coordinated edit); plain functions, structural
types, local mutation, ordinary loops, and classes with a real lifecycle can
already be clear, and `interface` vs `type`, array spelling, semicolons, or
`enum` vs literal unions are not blanket rules. Respect committed ESLint, Biome,
and `tsconfig` strictness without recommending what they deny or reproducing
formatter/linter chores.

**Preservation.** Check only properties implicated by the proposed change:
- **Type and runtime boundaries:** inference/contextual typing, accepted calls
  and return relationships, structural assignability, and public declarations;
  types and assertions are not runtime validation, and `readonly` / `as const`
  do not freeze objects or provide deep independence.
- **Values and semantics:** property presence (`in` / `Object.keys`) vs
  `undefined`, nullish (`??`) vs falsy (`||`), aliasing/mutation, and emitted
  JS changes from imports, enums, classes, or decorators.
- **Consumers:** inspect available consumers before changing exports, overloads,
  or module augmentation; keep compatible local advice when consumers are
  unavailable, without claiming tested equivalence or performance gains.
