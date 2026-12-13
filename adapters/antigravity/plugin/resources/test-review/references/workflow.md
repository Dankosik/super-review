# Workflow

For the orchestrator. Specialists work from [the contract](contract.md). Take
from the user request only target, package/question narrowing, and explicit
harness/model overrides; set aside any caller-supplied expected gaps, suggested
mutants, or verdict hints and note them in the report.

## Source

Read the source where it is. For local scope, read the working tree and note
HEAD. Local changes are what the user names: uncommitted work against HEAD,
or a branch against its merge-base with the main branch (`base -> head`). When
the request does not say, take the branch together with its uncommitted work.

For a PR, read files at head and take the change from the merge-base
(`base -> head`), without checking anything out. When the PR's commits are not
in the local repository, fetch them: that adds objects and moves no branch or
working file. If you cannot, read through GitHub and say in the report that
tests outside the changed files could not be searched.

When the user names a branch or commit that is not checked out, such as the
main branch, resolve it once to a commit and give specialists that commit,
not the name: a branch can move during the review.

List the target packages, their tests (unit test modules, integration
targets, doc tests, helpers) and the production code those tests protect.
Note which tests the project's own test command does not run. Locate the
documents that describe the behavior and the team's rule documents for
tests. Every specialist gets the same list. Read-only semantic navigation
(LSP references and implementations, `ast-grep`, or existing symbol indexes)
may locate callers, trait/interface implementations and reaching tests; read
the located declarations and test bodies in full before citing them.

**Pre-dispatch budget:** Use the pinned revision, package and test
inventory and document paths to assign questions. Give specialists
locations they can inspect independently. Reserve detailed checks of
declarations and tests for gaps and decisions.

**Early stop:** When the scope contains no supported Go, TypeScript, Rust, or
Java source or tests, start no specialists; list the excluded or unsupported
targets and stop.

## Questions

| Question | Asks | Selected when the area has |
| --- | --- | --- |
| [behavior](questions/behavior.md) | Does a test fail when a promised result, boundary or effect breaks? | Documented operations with tests. |
| [failure-paths](questions/failure-paths.md) | Does a test fail when an error, timeout, cancellation or cleanup path goes wrong? | Fallible operations, time limits, shutdown, guards, retries. |
| [oracles](questions/oracles.md) | Does each test fail when the behavior it names breaks? | Any tests. |
| [determinism](questions/determinism.md) | Does each test's result depend only on the code? | Tests that wait, use time, share state, bind ports or depend on ordering. |
| [team-rules](questions/team-rules.md) | Do the tests follow the checkable rules the team wrote for them? | Located rules for test code. |

Select every question whose signal is present, and say which were left out
and why. One question per specialist; partition mixed-language scopes by
language, and split a large scope along vertical call spines (entry, domain and
store together with the tests that drive them) rather than horizontal directory
layers, following calls across partition boundaries when checking reachability.
A package with no tests at all is reported as such and needs no mutants.

## Specialists

Give each specialist a fresh context window without conversation history
or peer results. Supply the context needed to finish independently.
Withhold suspected gaps, proposed mutants, earlier findings, requests to
endorse a decision, severity and verdict hints.

- Identify the pinned target, exact files and assigned question.
- Point to [the contract](contract.md), the assigned question,
  [the result format](../assets/finding-template.md) and the matching
  language context
  ([Go](languages/go.md), [TypeScript](languages/typescript.md),
  [Rust](languages/rust.md) or [Java](languages/java.md)).
- Ask for a result covering the assigned question in full, with all
  candidates and exact gaps where required source is unavailable.

Include the exact packages, promise and team-rule paths and, where
specialists lack Git or shell access, the `base -> head` diff including
removed merge-base lines.

Run all independent agents in parallel unless the user sets a concurrency limit.
Honor explicit model and effort choices through native configuration.
To avoid duplicating the review, wait for their results rather than reading
all scoped tests and production files yourself. Use targeted reads to verify
mutants, witnesses and cross-package promises.

For one or two unread files or an omitted quote or field, ask the idle
specialist once for just the missing evidence if the host allows it.
Otherwise, including crashes and broader gaps, use one fresh retry for
that question limited to missing work. Report anything still unread.

## Decide

You own the decision on every candidate, and you also probe cross-seam promises
(symmetric counterpart operations and `base -> head` persisted or wire
compatibility across shards) that no single specialist saw end to end, applying
the same four-part bar to any gap you find yourself.

- **The promise** is verbatim, is a promise under the contract, and is read
  plainly.
- **The mutant** is one decision, a mistake an author could make there, and
  nothing the project enforces would reject it.
- **The tests that reach it.** Search for tests of the changed code
  yourself and look for one the specialist missed. A test that would fail
  rejects the candidate.
- **The witness** holds for the original code and fails for the mutant when
  you follow its input through both.
- **A quoted rule** applies to this kind of test, and no exception covers
  the quoted code.
- **An unstable test**: both orders can happen under the runtime the test
  uses.

Merge candidates whose mutants break the same promise at the same place and
keep the smaller mutant. Where several proven findings touch one operation,
check whether one witness kills all their mutants; if it does, give that
witness once and name the findings it covers.

The report is ready when the missed-test search is complete and every
candidate is proven, unproven with the missing piece, or rejected with
counter-evidence.

## Report

Use [the report template](../assets/report-template.md). Report every proven
finding; do not cut the list to fit a length. A specialist that returned
nothing is unread coverage, not a clean result. No findings is a valid
outcome; say what was not probed, and do not call the tests sufficient.
