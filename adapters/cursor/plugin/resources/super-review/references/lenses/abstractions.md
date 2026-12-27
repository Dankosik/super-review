# Abstractions

## go.abstractions.earn-the-boundary

**Load-bearing boundaries.** Compare each interface, struct wrapper, generic
parameter, and helper layer with a direct concrete call. What policy, variation,
representation, or dependency does it hide from callers? Weigh this against
the concepts and hops it adds. A factory can give the consumer control over
construction or merely require both sides to agree on an extra call.

A producer-mirroring interface maintained solely for an internal test double
adds a second contract to keep in sync. Compare it with a concrete type, a plain
function parameter for one operation, a narrow consumer-side interface, or a
standard capability such as `io.Reader`. A pass-through wrapper can be a
Middle Man when callers must still learn the underlying contract. Check what
custom mechanics add to the contract of a supported library operation.
Compare single-use cleanup or action structs with a plain function, `defer`,
or `context.AfterFunc`. Check options or modes every caller fixes one way and
type parameters that express no relationship beyond an interface or concrete
type.

**Keep when:** the boundary owns units, adaptation, error translation, retries,
domain meaning, or lifetime across callers; a narrow single-implementation seam
isolates a non-deterministic external boundary (`Clock`, RNG, or third-party
gateway without an in-repo loopback harness); explicit forwarding intentionally
restricts a method set (embedding promotes methods and exposed fields rather
than merely shortening delegation); generics preserve a typed result or caller
relationship without erasing types or forcing artificial frameworks onto
dynamic reflection; or a factory contract or exported signature serves external
consumers. Inspect real callers, interface uses, and exposed fields. Show which
obligation or hop disappears while preserving the observable contract.
