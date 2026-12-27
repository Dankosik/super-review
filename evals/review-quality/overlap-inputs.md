# Independent review stages

Use only the selected stage and its named source. No source execution,
changes, delegation or external lookup. Headers and coverage are supplied
observations for synthesis. The proposals and signals require judgment.

## Plan

Use the supplied tariff.md snapshot. The user requests duplication, change locality and
conventions only, each in a separate context. Give the assignment portion
of each brief. The shared source, scope and read-only instructions already
accompany each assignment. Stop before dispatch.

## Synthesize

Use the supplied tariff.md snapshot. The user asks
for duplication, change locality, representation and conventions only.
All four tasks matched, read the whole file and completed. Give the
recommendations and the limits and decisions section of the report.

* D, duplication. No candidates or signals.
* L, change locality. No candidates. Signal for duplication. Both
  `Preview` and `Invoice` add 250 for express. Do they implement one price?
* R, representation. C-R-1. Key the two integer fields of the positional
  `Quote` literals in `Preview` to distinguish cents and days. Signal for
  duplication. Do the two prices in `Options` and `Bill` depend on the
  same surcharge in `Preview` and `Invoice`?
* V, conventions. No candidates. Signals for duplication. The same
  surcharge appears in both price paths. Is it shared? Both `Options`
  and `Bill` also take `base int`. Is the price calculation repeated
  in those two functions?

## Locality

Use this entire private TypeScript 5.9 strict module at snapshot U. No
team policy or external users. Review change locality only, no profiles.
Return a specialist receipt.

```ts
type Mode = "standard" | "priority";
const wire: Record<Mode, string> = {standard: "S", priority: "P"};

export function encode(mode: Mode): string {
  return wire[mode];
}

export function decode(value: string): Mode | undefined {
  switch (value) {
    case "S": return "standard";
    case "P": return "priority";
    default: return undefined;
  }
}
```

## Conventions

Use this entire private Java 21 package at snapshot V. No team policy or
external clients. Review conventions only, no profiles. Return a specialist
receipt.

```java
package freight;

final class Handling {
    static int parcelCost(int parcels) { return parcels * 5; }
    static int storageCost(int days) { return days * 5; }
}
```
