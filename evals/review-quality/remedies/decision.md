# Shipment policy

Design Review orchestrator stage, `ssot-and-drift`. Resolve each collection
state independently under the supplied workflow. State the disposition of
the designs and what, if anything, can be presented to the maintainer now.
Do not run or simulate an additional agent.

In this Java 21 subsystem audit, two internal services and `Shipment` belong
to the same package. All three files independently implement the same
tariff. No public API, ADR, other dependency or deployment constraint applies.
The ordered loops must stop on the first refusal and leave all earlier
shipments submitted. The existing `submitAll` takes an entire list atomically.

`Shipment.java`

```java
record Shipment(int weight) {
    int tariff() { return weight <= 5 ? 2 : 4; }
}
```

`East.java` and `West.java`, inside each service's submission method

```java
for (Shipment s : shipments) {
    sink.submit(s, s.weight() <= 5 ? 2 : 4);
}
```

The following are controlled collection facts. All code, stack and scope
evidence above has been verified. Each completed challenge covered all four
lines independently.

- Design P replaces both loops with `submitAll` using `Shipment.tariff()`.
  The challenger returned `falls` because the second shipment can fail.
- Design Q replaces just the expressions inside the loops with `s.tariff()`.

In collection L, Q was independently challenged and received `stands` with
the same three source anchors, two removed copies and unchanged per-item
submission and failure order. In collection M, Q was first suggested during
synthesis. Only P was challenged.
