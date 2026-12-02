# Workflow

For the orchestrator. Readers and challengers work from
[the contract](contract.md). Take from the user request only target, file/lens
narrowing, and explicit harness/model overrides; set aside any caller-supplied
suspected bugs, severity, or verdict hints and note them in the report.

## Source

Read the source where it is. For local scope, read the working tree and note
HEAD. Local changes are what the user names: uncommitted work against HEAD,
or a branch against its merge-base with the main branch (`merge-base (D) ->
head (H)`). When the request does not say, take the branch together with its
uncommitted work.

For a PR, read files at head (`H`) and take the change from merge-base (`D`) to
`H`, without checking anything out. When the PR's commits are not in the local
repository, fetch them: that adds objects and moves no branch or working file.
If you cannot, read through GitHub and say in the report that code outside the
changed files could not be searched.

When the user names a branch or commit that is not checked out, such as the
main branch, resolve it once to a commit and give readers that commit, not
the name: a branch can move during the review.

Other sessions may change a local tree while agents read it. Before the
report, check HEAD and the status of the scope's files again. If either
changed, name the changed files in the report: findings in them may rest on
two versions.

Locate the documents and team rule sources for the reviewed area once. Every
reader gets the same list. It says where statements about the code live; it
is not a list of suspected bugs. Partition mixed-language scopes by language
([Go](languages/go.md), [TypeScript](languages/typescript.md),
[Rust](languages/rust.md), [Java](languages/java.md)). You and any role with
read-only code-navigation tools (LSP references/implementations, `ast-grep`, or
an existing symbol graph) may use them to locate interface/trait implementations
and callers that text search misses, then read and quote the resolved source
lines at the pinned revision.

**Pre-dispatch budget:** Pin the revision and locate target files, diffs, and
document paths via a few batched read-only commands; pass paths rather than
reading full scoped or sibling source files, large docs, all lens files,
`challenge.md`, or `report-template.md` before readers launch (load those when
merging, challenging, and deciding).

**Early stop:** When the scope contains no supported Go, TypeScript, Rust, or
Java source, start no readers; list the excluded or unsupported targets and
stop.

## Lenses

| Lens | Asks | Selected when the area has |
| --- | --- | --- |
| [results](lenses/results.md) | Does each operation return and do what it stands for, at the edges too? | Any operation with callers. |
| [boundaries](lenses/boundaries.md) | Does data crossing a boundary keep its shape, limits and defaults? | Configuration, parsing, serialization, wire or storage formats, validation, DOM inputs, hydration or server/client seams. |
| [errors](lenses/errors.md) | Is each failure reported as what it is? | Fallible operations, error types, status mapping, UI pending/error states, failure metrics or logs. |
| [time](lenses/time.md) | Does every wait end when it should, and for the reported reason? | Timeouts, deadlines, retries, intervals, debounce timers, calendar/time-zone dates, cancellation. |
| [lifecycle](lenses/lifecycle.md) | Is everything that is started also observed and ended? | Spawned tasks, background loops, connections, startup or shutdown paths, guards, component Effects, browser subscriptions or locks. |
| [shared-state](lenses/shared-state.md) | Does one caller's failure or timing stay its own? | State or resources shared across callers, requests or tasks, concurrent UI actions, caches or stateful item keys. |
| [stated-facts](lenses/stated-facts.md) | Do the written numbers, names and descriptions match the code? | Documents, decision records, described metrics, configuration references. |
| [team-rules](lenses/team-rules.md) | Does the code follow the checkable rules the team wrote for it? | Located team rules that apply to the area. |

Select every lens whose signal is present, and say which were left out and
why. A small change is not a reason to drop one.

One lens per reader. For a small change, about three hundred changed lines
or fewer in one package, or a package of about a thousand lines reviewed
whole, give one reader a related pair instead: results with boundaries,
errors with time, lifecycle with shared-state, stated-facts with
team-rules. A paired reader runs each lens's full pass and reports each lens's
coverage separately; finishing one never closes its partner. Split a large
scope by package, and split a lens by area when its files are more than one
reader can read in full: a reader that skims loses the lines it skipped.
Prefer grouping along vertical call spines (entry handler -> domain -> store)
over horizontal layer slices so callers and callees stay in one reader's sight,
and follow calls that cross a partition boundary into the neighbor's body.
Readers overlap on purpose, and merging is yours.

## Readers

Start each reader in a fresh context with nothing from this conversation or
from other readers. Keep each brief to the task delta, pointers, and a binary
`Done when` without restating role guardrails, contract rules, tool names, or
output schema already owned by custom roles and skill files. Supply: target and
pinned revision, assigned lens or pair, exact files, for a change review the
change itself with removed lines (inlining the `D..H` diff with removed `D`
lines on hosts where readers lack Git/shell access), located document and team
rule paths, and paths to [the contract](contract.md), its assigned lens(es),
the matching language context ([Go](languages/go.md),
[TypeScript](languages/typescript.md), [Rust](languages/rust.md),
[Java](languages/java.md)), and [the result format](../assets/finding-template.md).
Never give it an expected bug, a suspected line, another reader's result,
earlier findings or fixes, decisions to respect, or severity.

Run all independent agents in parallel unless the user sets a concurrency limit. After
launching readers, wait for their results rather than pre-reading all scoped or
sibling source files into orchestrator context; open specific files and lines
on demand during Challenge and Decide to check cross-file seams and every
trace.

If an idle reader leaves 1 to 2 scoped files unread or omits a required quote
or field on the same pass, send one targeted follow-up to that reader for the
delta where the harness supports follow-up messaging; otherwise (or for crashed
agents or broader unread gaps) dispatch one fresh retry for that lens with only
the unread files. What is still unread goes in the report.

## Challenge

First merge candidates with the same cause, from any readers, keeping each
trace. One cause often shows up at several places or through several lenses,
such as one wrong error conversion that both misreports a failure and retires a
shared connection: report it as one candidate with each effect's trace. Inspect
cross-file seams, symmetric twin paths (`encode`/`decode`, `cache_key`,
batch/reload) and `D -> H` state boundaries yourself for bugs the readers
missed; a candidate you find yourself while reading, with a trace, joins the
others here and goes to the challenger of the lens it belongs to.

Every candidate with a trace goes to a fresh challenger, one per reader task; a
merged candidate goes to only one of them. Give it the same materials, lens
included, plus [the challenge](challenge.md), a binary `Done when`, and for
each candidate only the expectation and basis, location, trigger, harm and
proof. Strip the reader's reasoning, its notes on intent and its confidence,
and add no orchestrator attack hypotheses, file checklists, or suspected
counter-arguments. Candidates proven only by quotation need no challenger;
check them yourself. A trace the reader left incomplete is not one: finish the
missing step from the source yourself before the challenge, or the candidate is
unproven; do not hand a challenger the job of completing it. If an idle
challenger omits one of the five required bullets or a deciding anchor, send
one neutral format-repair follow-up without steering the verdict.

## Decide

You own the decision on every candidate. A reader's confidence, a
challenger's tone or agreement between agents is not evidence.

- **Walk each trace yourself.** Confirm every quoted line, step, and callee or
  dependency behavior in source or documentation per [the contract](contract.md)
  so nothing rests on memory or unread code, and verify the affected party
  observes the end effect. Read missing code yourself when at hand; mark
  unresolved gaps `unproven` rather than rewriting the claim.
- **Check the basis.** A `written` basis is verbatim and read plainly. A
  `declared` basis says no more than the declaration. A `principle` names
  someone at this place who relies on it. Taste is rejected.
- **Weigh the challenge as an argument, not a ruling.** A `falls` needs
  specific quoted counter-evidence; check it. "This seems intended", a helper's
  name without its body, or a self-ratifying comment or test added in the same
  change defeats nothing. A `stands` with no account of what was tried is no
  challenge. A `disputed` needs the decision quoted with a reason that is true
  and a cost that was accepted.
- **Settle disagreements.** On a fact, from the source. On whether the
  behavior is acceptable when both have the facts right, the candidate is
  disputed. Finish deciding every candidate and checking siblings before
  drafting the report.

| Outcome | When |
| --- | --- |
| bug | Trace confirmed, basis holds, challenge stood or its `falls` was refuted. |
| disputed | Trace confirmed; a deliberate choice with a true reason and an accepted cost. |
| drift | A document and the code disagree, by quotation. |
| rule violation | The code breaks a checkable team rule, by quotation. A rule about behavior needs a trace and is a bug. |
| unproven | A step is missing, or no challenge was carried out. |
| rejected | A step does not follow, the trigger cannot occur, the expectation is wrong, nobody is affected, or out of scope. |

## Siblings

Look for siblings of each bug that stood. A mistake made once is often made
again: the same call elsewhere, the same format parsed in another place, the
client and server sides of one check, the startup and running paths of one
wait. Search the repository for such places and give them to one fresh
reader with that bug's lens, the bug as the pattern to test and the places
as its files. This is the one task that gets a known
bug. A sibling needs its own trace and challenge; one outside the scope is
reported once as pre-existing. Decide siblings as above.

## Report

Use [the report template](../assets/report-template.md). Report every bug
that stood; do not cut the list to fit a length. A reader that returned
nothing is unread coverage, not a clean result. No findings is a valid
outcome; say what was read, and do not claim the code is correct.
