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

**Pre-dispatch budget:** A pinned revision, target files, diffs and document
paths are enough to assign lenses. Give readers locations they can inspect
independently. Reserve detailed source checks for gaps and decisions.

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

Give each reader a fresh context window without conversation history
or peer results. Supply the context needed to finish independently.
Withhold suspected issues, suggested fixes, earlier findings, requests to
endorse a decision, severity and verdict hints.

- Identify the pinned target, exact files and assigned lens or pair.
- Point to [the contract](contract.md), the assigned lenses,
  [the result format](../assets/finding-template.md) and the matching
  language context
  ([Go](languages/go.md), [TypeScript](languages/typescript.md),
  [Rust](languages/rust.md) or [Java](languages/java.md)).
- Ask for a result covering each assigned lens in full, with all
  candidates and exact gaps where required source is unavailable.

Include document and team rule paths and the change itself, including
removed lines. Inline the `D..H` diff with removed `D` lines where readers
lack Git or shell access.

Run all independent agents in parallel unless the user sets a concurrency limit.
Honor explicit model and effort choices through native configuration.
To avoid duplicating the review, wait for their results rather than reading
all scoped source files yourself. Use targeted reads to verify
every trace and cross-file boundary.

For one or two unread files or an omitted quote or field, ask the idle
reader once for just the missing evidence if the host allows it.
Otherwise, including crashes and broader gaps, use one fresh retry for
that lens limited to missing work. Report anything still unread.

## Challenge

First merge candidates with the same cause, from any readers, keeping each
trace. One cause often shows up at several places or through several lenses,
such as one wrong error conversion that both misreports a failure and retires a
shared connection: report it as one candidate with each effect's trace. Inspect
cross-file seams, symmetric twin paths (`encode`/`decode`, `cache_key`,
batch/reload) and `D -> H` state boundaries yourself for bugs the readers
missed; a candidate you find yourself while reading, with a trace, joins the
others here and goes to the challenger of the lens it belongs to.

Complete any missing trace step yourself from source or mark the claim
`unproven`. Send every traced candidate to a challenger in a fresh
context window, one per reader task. A merged claim goes to one challenger.
Give it the same materials, lens included, plus [the challenge](challenge.md).
For each candidate include only expectation, basis, location, trigger,
harm and proof. Check quotation-only claims yourself.

Strip the reader's reasoning, intent notes and confidence. Include no
orchestrator attack hypotheses, checklists or suggested counterarguments.
The challenger chooses how to test the claim on all four lines. Keep
all five bullets per claim, citing decisive evidence or identifying
the source gap that prevents a verdict. Request missing fields from an idle challenger
once, without steering the verdict.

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
  disputed. The final report accounts for every decision and sibling
  check.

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
