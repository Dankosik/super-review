# Frontend routing

Extend [language routing](languages.md) when included TypeScript/TSX source
establishes React (including SPA query, store, form, and router modules),
Next.js, Tailwind CSS, or shadcn/ui through declarations, imports, owning
configuration, and callers. Resolve per package and area: a Vite or plain React
package stays independent of Next.js rules in sibling workspaces.

Record the per-area baseline with [frontend context](frontend/context.md), and
select profiles from these source triggers under [aspect selection](aspects.md).
Clean frontend source completes every selected question with zero candidates.

| Profile | Owner | Signal in included source, not a finding |
| --- | --- | --- |
| [react-state](profiles/typescript/react-state.md) | data-flow | State ownership: local state, derived render values, query caches, client stores, URL state, form drafts, or optimistic state. |
| [react-state-transitions](profiles/typescript/react-state-transitions.md) | representation | Mode representation: correlated status flags, multi-setter transitions, or raw form strings mixed with parsed domain types. |
| [react-effects](profiles/typescript/react-effects.md) | function-cohesion | Interaction cohesion: Effects, custom Hooks, render-nested components, flag-driven Effect chains, latest-value refs, SSR gates, or multi-workflow closures. |
| [react-composition](profiles/typescript/react-composition.md) | api-clarity | Component seams: props/Hooks, children/slots, `cloneElement` protocols, provider wrappers, memoization wrappers, type-erased form/table props, or refs. |
| [next-boundaries](profiles/typescript/next-boundaries.md) | abstractions | Route and client seams: Next entry points/types, `"use client"`/`"use server"` cuts, client-imported server/barrel modules, Server Functions, or providers. |
| [next-data-ownership](profiles/typescript/next-data-ownership.md) | data-flow | Next loaders, request inputs, server/client data handoffs, mutation, navigation-state lifetime and cache/revalidation ownership. |
| [next-ui-boundaries](profiles/typescript/next-ui-boundaries.md) | control-flow | Loading/result/failure branches, Suspense/fallback composition or route/component recovery infrastructure. |
| [tailwind-variants](profiles/typescript/tailwind-variants.md) | duplication | Tailwind utility sets, semantic tokens or variant mappings in included components. |
| [tailwind-state](profiles/typescript/tailwind-state.md) | data-flow | JS state used in classes, state callbacks or styling through DOM/primitive attributes and render props. |
| [tailwind-layout](profiles/typescript/tailwind-layout.md) | abstractions | Placement/density props, measured dimensions or responsive/container-dependent component layout. |
| [shadcn-composition](profiles/typescript/shadcn-composition.md) | api-clarity | Locally owned shadcn/ui primitives or compositions, including wrappers, forms and trigger/content APIs, across actual backends. |

## Stack-specific boundaries

Selection, owner attachment, `ts.*` rule inheritance, team-rule scoping
(`Language: TypeScript`), signal-back, and coverage follow
[aspect selection](aspects.md); pass TypeScript context, frontend context, one
lens, and only that owner's selected profiles to each specialist.

- **Owner routing:** `react-state-transitions` deepens conditional
  `representation` only when triggered (never mandatory for every React file).
  Route loading/recovery to `control-flow`, styling-state ownership to
  `data-flow`, and container/placement coupling to `abstractions`, not to
  `duplication` merely because Tailwind classes appear. A Tailwind-only request
  considers applicable Tailwind owners without implying a full frontend review.
- **Exclusions:** JavaScript/JSX, CSS, SCSS, MDX, and Vue SFCs are not
  standalone targets (theme CSS, configs, manifests, and local primitives serve
  only as context for supported TypeScript). Disclose CSS-only, `.vue`-only, or
  unknown-stack limits as explicit coverage gaps.
