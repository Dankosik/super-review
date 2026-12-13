# Behavior

**Does a test fail when a promised result, boundary or effect breaks?**

## Promises

A [promise](../contract.md#promises) can cover an outcome and its
conditions, a range boundary, a default, a unit or an effect such as a
stored value, event or labeled metric. Include contracts stated by public
names, signatures and variants as well as project and API documentation.

## Look for

For every promise, which reaching assertion would fail if it broke?
Distinguish a path that no test reaches from one that runs under test
without an assertion that catches the mistake.

Examples of plausible mutants

- The boundary taken as its neighbor: `<` for `<=`, the range end moved by
  one, an empty input treated as absent.
- A documented default, limit or unit changed to another plausible value.
- One promised outcome returned where another belongs: a hit for a stored
  empty value turned into a miss.
- A validation or normalization moved after the effect it guards, or dropped
  on a symmetric sibling entry point (`decode` beside `encode`, `reload` beside
  `load`, `try_from` beside `from_str`, batch beside single).
- A persisted, cached, queued or rolling-deploy format reader rejecting or
  misreading prior-revision (`base`) payloads because every test only
  round-trips freshly written `head -> head` data instead of feeding a literal
  `base` payload.
- The return value kept and the side effect dropped, doubled or relabelled.

Put the mutant where the code makes the decision the promise is about, not
in a helper whose change breaks everything at once.

## Not a finding

A behavior nobody promised, however untested. Code with no tests at all,
which the report states without a mutant. Failure, time and cleanup paths
belong to [failure-paths](failure-paths.md).
