# Frontend context

Pair with [TypeScript context](../languages/typescript.md) for the owning package
and its consumers at the pinned revision. Read configs and lockfiles as text;
never execute imports, typegen, builds, or commands.

**Baseline.** Record only facts governing the assigned area:
- **React & client stack:** runtime and `@types/react` versions, consumer peer
  ranges (a lockfile major never widens a library's narrower peer range),
  verified Compiler config, and implicated query-cache, store, form, or router
  packages.
- **Next.js:** major/minor version, App vs Pages Router per area, `next.config.*`
  flags, runtime, and `"use client"`/`"use server"` boundaries (omit Next.js
  assumptions in plain React projects).
- **Tailwind & shadcn/ui:** Tailwind major, entry CSS/semantic tokens/custom
  variants, `components.json` or import-established local primitives, and each
  component's actual Radix, Base UI, or React Aria backend. Locally maintained
  shadcn primitives are production source; generated output, vendor code, and
  tests stay excluded.

**Capability gates.** Before recommending any version-sensitive,
renderer-specific, or generated API, verify from on-disk manifests, `.d.ts`
declarations, renderer/RSC config, and committed generated types that the owning
package and its peer ranges expose the stable contract (`unstable_*` is not
stable). Leave version-sensitive remedies `unresolved` when capability evidence
is unavailable.

**Cross-owner preservation.** Check only contracts implicated by a proposed
change: component identity and keys, controlled vs default state ownership,
Effect/ref timing, DOM structure and semantic props, event composition,
portal/provider placement, server/client boundaries, async ordering,
focus/keyboard/ARIA forwarding, and style override precedence (without claiming
an accessibility audit or tested visual equivalence).
