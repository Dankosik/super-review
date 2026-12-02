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

**Pre-dispatch budget:** Pin the revision and inventory target packages, tests,
and document paths via a few batched read-only commands; pass paths rather than
reading full test or production bodies, all question files, or
`report-template.md` before specialists launch (read specific declarations and
tests on demand during Decide).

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

Start each specialist in a fresh context with nothing from this conversation
or from other specialists. Keep each brief to the task delta, pointers, and a
binary `Done when` without restating role guardrails, contract rules, tool
names, or output schema already owned by custom roles and skill files. Supply:
target and pinned revision, one assigned question, exact packages and files,
for a change review the `base -> head` diff with removed merge-base lines when
specialists lack Git or shell access, located promise and team-rule paths, and
paths to [the contract](contract.md), its assigned question, the matching
language context ([Go](languages/go.md), [TypeScript](languages/typescript.md),
[Rust](languages/rust.md), or [Java](languages/java.md)), and
[the result format](../assets/finding-template.md). Never give it an expected
gap, a suggested mutant, prior findings, or another specialist's result.

Run all independent agents in parallel unless the user sets a concurrency limit, honoring any
explicit user specialist model or effort override through supported native
configuration. After launching specialists, wait for their results rather than
pre-reading all scoped tests or production files into orchestrator context;
read specific files and lines on demand during Decide to verify witnesses,
mutants, and cross-seam promises.

If an idle specialist leaves 1 to 2 scoped files unread or omits a required
quote or field on the same pass, send one targeted follow-up to that specialist
for the delta where the harness supports follow-up messaging; otherwise (or for
crashed agents or broader unread gaps) dispatch one fresh retry for that
question with only the unread files. Anything still unread goes in the report.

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
witness once and name the findings it covers. Each candidate ends as proven, unproven with the
missing piece, or rejected with the counter-evidence. Finish every decision and
missed-test search before drafting the report.

## Report

Use [the report template](../assets/report-template.md). Report every proven
finding; do not cut the list to fit a length. A specialist that returned
nothing is unread coverage, not a clean result. No findings is a valid
outcome; say what was not probed, and do not call the tests sufficient.
