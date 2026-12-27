# Independent evidence for overlapping recommendations

The unit of comparison is the supported observation and the edit it
justifies. Two agents proposing one edit may have identified different
obligations. Count it as repeated work only when the evidence, limitation
and edit are effectively the same. A signal still costs verification. Do
not score a shorter answer, more signals or fewer proposals as a win.

## Setup

Fresh native Codex specialists, `gpt-6.2-sol` high, one run per cell.
P used `f3dc4de`. Q used the revised specialist instructions and neutral
questions grounded in the same flows. R revisited locality after Q to test
the distinction between a copy and a separate coordination cost. The
labels identify instruction snapshots, not package versions. The final
Go abstraction and data-flow text also clarifies pass-through wrappers
and round trips through text after Q. R repeated those assignments too.
Final parent wording makes explicit which specialist receives the distinction
and how to handle a missed signal. The comparison does not isolate individual
wording changes.

For [nilshift #354](https://github.com/Dankosik/nilshift/compare/98e53740dee933cff927b1bc47fee9c2a4feb5db...708dde4646ce36f1d2feb000189aeda62476e13c)
use the linked endpoints, Go 1.27.5, no team override and the 154 changed
production Go files under `internal/platform`. Partition by first directory
below that root at the head. Exclude tests even as caller evidence. Some
searches returned incidental fixture matches. R in A also opened an
integration support file. Reviewers discarded this evidence. CodeGraph
was stale, so reviewers used pinned Git objects for caller evidence.

* B (50) includes inboxmail, mail, paymentjob, paymentschema, paymentstate,
  paymentworker, resenddelivery, resendremote, stripeclient, stripenotice,
  stripepay and webhook.
* C (53) includes exportjob, exportworker, fileflow, inbox, jetstream, jobs,
  outbox, postgres, proc, s3store, telemetry, versionsweep, worker and workerhttp.
* A (51) covers the remaining HTTP, RPC and read paths.

Run change-locality for A and C, duplication with existing-helpers for C,
and data-flow with lifecycle-ownership, abstractions with dependency-boundaries
and unused-surface, and API clarity for B. Reuse the same source map and
exclusions. Keep the judgments below out of worker briefs.

## Contrasts

| Input | Observed outcome |
| --- | --- |
| A, shutdown | Q found the priority of joined errors across HTTP, RPC and jobs despite different code shapes. P found shared PostgreSQL startup classification instead. Both found the trust handoff and outcome classification. |
| B, assembly | P gave three full proposals to bind the tracked sender once. In Q, API and abstractions both proposed that change. Data flow instead followed the message from authorization to a second materialization. Carrying another message value has its own cost and does not follow from binding the sender. |
| B, settlement | Q data flow traced the ready value through a callback. Abstractions checked what delayed construction saved the callers. Both proposed the optional value. P API clarity surfaced the implicit local mode. Q API clarity focused on the recorder and hook instead. |
| C, storage | Both locality passes covered the continuation projection, cursor and export column sets. Q also followed the export lifetime through a custom insert to a compatibility view. Changing that contract needs a separate decision about old rows. |

| Specialist | P proposals | Q proposals |
| --- | ---: | ---: |
| A change-locality | 5 | 5 |
| B data-flow | 5 | 5 |
| B abstractions | 10 | 6 |
| B API clarity | 6 | 5 |
| C duplication | 7 | 11 |
| C change-locality | 6 | 5 |

These are raw candidates before verification. P also surfaced the HTTP
readiness handoff and the requested versus selected reconciliation ID.
Q did not. Q surfaced repeated producer parsing and Stripe request
construction for reply comparison. P did not. Neither arm covered all
useful observations. In C both P readers proposed sharing the cursor
and export column sets and the continuation projection. Q still repeated
the first two and raised the same unresolved lifetime question twice.

## Follow-up

Q still produced two complete remedies for the same writable columns.
In R the locality brief named the parallel duplication coverage and asked
for the sites and shared decision when the observation was solely a copy.
The duplication reviewer had no access to the locality output or vice versa.

* C locality returned six candidates. It handed off cursor columns and
  the continuation projection with both sites, while keeping the Go and
  SQL job argument contract, historical delivery format and export lifetime
  as independent observations. It did not repeat the export column sets.
  The duplication pass already had those sets, but missed the continuation
  projection. Both queries at `inbox/orderedoutbox/ordered.go:70,99` feed
  the same positional scanner. The parent must follow up that signal even
  when the duplication receipt says complete.
* A locality returned three candidates, including the browser timing
  fields and the runner drain handoff. It signaled the repeated trust
  handoff and overload mapping. A supplementary duplication run with
  existing-helpers returned eight candidates, including those two.
  Neither reproduced Q's shutdown precedence observation. This is a
  real miss against the source, also missed by P locality. The comparison
  cannot attribute it to a particular instruction.
* B data flow returned four candidates and abstractions six. The former
  signaled the sender API while still examining materialization, and the
  latter proposed binding the sender once. Both still proposed replacing
  the factory with an optional publication value. The locality refinement
  does not prevent this overlap.

The follow-up reused Q's unchanged C duplication and B API results.
These probes support distinguishing a short handoff from independent
evidence. The parent still has work to do, and a signal cannot recover
an observation everyone missed.

## Independent stage checks

Run each [change-together packet](../change-together/inputs.json) separately
with its matching language, duplication lens, contract and candidate template.
Both P and Q left the chart-fed default alone (CT16, Go), found the gateway
timeout without unifying label policies (CT06, TypeScript), and identified
the retry cap while acknowledging exhaustive switch coverage (CT07, Java).
Both identified the repeated histogram associations and left documented
shutdown behavior alone (CT03, Rust). P shared individual pairs. Q shared
the common inventory, also addressing a missing registration.

For [tariff preview](lens-evidence.md), supply the whole input with the Go
context, contract and verification instructions. Both runs combined the
price observations, kept billing independent of delivery estimates,
preserved the positional-field observation and rejected the suffix rename.
For a separate recovery check, replace the receipts with two completed
passes returning no candidates. Give locality only a duplication signal
about the two express additions. Limit scope to those two lenses. Both P
and the revised parent recovered the pricing recommendation from source.

These are stage probes and selected real-source passes. They do not measure
full-review recall, total savings, latency or a general change in quality.
The original review informed case selection. Its final report is not an
exhaustive answer key.
