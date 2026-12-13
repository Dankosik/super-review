# Estimates

Design Review reader stage, `invariant-placement`. Evaluate each proposed
consolidation on the supplied subsystem. Explain what can be shared and why.
Treat each variant as a separate TypeScript 5.8 application with `strict`,
ES2022, no dependencies, ADRs or other consumers. Both use the same policy
owned by the cart module. The preview and final eligibility decision must
each reflect the current cart. All inputs are ordinary data properties.

`preview.ts`

```ts
export type Cart = {units: number, limit: number}
export const eligible = (c: Readonly<Cart>) =>
    c.units > 0 && c.units <= c.limit
```

`confirm.ts`

```ts
import {eligible, type Cart} from "./preview"
export function confirm(c: Readonly<Cart>, publish: (x: boolean) => void) {
    const estimate = eligible(c)
    publish(estimate)
    return c.units > 0 && c.units <= c.limit
}
```

`cart.ts`, sole caller in each variant. `events` is a plain local array.

```ts
// East
const c = {units: 4, limit: 5}
const final = confirm(c, x => { events.push(x); c.units += 2 })
// West
const c = {units: 4, limit: 5}
const final = confirm(c, x => { events.push(x) })
```

Proposal for each variant. Eliminate the repeated condition by returning
`estimate` directly from `confirm`.
