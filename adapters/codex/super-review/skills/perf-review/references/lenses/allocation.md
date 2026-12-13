# Allocation

**Does each unit allocate, copy or initialize more than it keeps or reads?**

## Expect

- Per-element and per-request code borrows what it only reads and takes
  ownership only of what it keeps.
- A buffer filled on each pass is cleared and reused, not dropped and
  allocated again.
- A collection whose final size is known before it is filled is sized once
  (when the bound is trusted).
- Each unit writes only the storage it reads: a table or buffer of fixed
  capacity grows with what is written instead of starting with every slot
  filled.
- A comparison, lookup, fallback, or log argument does not build an owned value
  only to compare or discard it.

## Look for

Which downstream use requires each owned value, copy or initialized
buffer on this hot path? A value only read, compared or lent before
being dropped may need no separate ownership.

- **Needless clones and copies**: cloning a heap-owning value to satisfy a
  borrowing consumer, cloning across `M` read-only recipients where a shared
  handle works, or copying a buffer or subtree when only a view or one changed
  spine is needed.
- **Throwaway values on fast paths**: allocating owned keys, formatted strings,
  decoded arrays, or eager fallback values only to compare, look up on routine
  hits, match without reading captures, or discard on the common path.
- **Per-iteration scratch and unsized growth**: allocating or replacing scratch
  buffers, line strings, or frame arrays inside a loop or tick where clearing
  and reusing storage avoids allocation; growing a collection without reserving
  a known trusted capacity.
- **Storage filled to its capacity and read to a length**: fixed-size arrays or
  zeroed buffers initialized in full per unit when only `..len` is read.
- **Single-use materialization and cross-seam repackaging**: collecting a lazy
  sequence only to iterate once, count, or test emptiness; boxing primitives;
  or building intermediate trees, strings, buffers, or wrapper collections only
  to hand data across an internal seam or serialization step when borrowing or
  streaming keeps the external contract.
- **Heavyweight per-element errors or boxed calls**: allocating dynamic futures
  or rich backtrace-capturing errors on paths that run or fail routinely per
  element.

## Not a finding

- Cloning a shared reference-counted or sliced handle: it shares backing data
  instead of copying it, unless keeping the extra strong reference alive forces
  a copy-on-write deep copy on mutation. Contended shared ref-count updates
  across threads belong to [contention](contention.md).
- An owned value the receiver keeps: moved into a map, a channel, a struct or a
  spawned task.
- Collecting into a sink verified in source to pre-size from exact length (e.g.,
  Rust `Vec::from_iter` on `TrustedLen` or in-place owned compaction, Java 16+
  `Stream.toList()`/`toArray()` on `SIZED` streams): it allocates at most once.
  Check sinks that ignore size (Java `Collectors.toList()`/`toSet()`/`toMap()`)
  and borrowed filter/variable flat-map chains whose lower size bound drops to
  zero.
