# Assignments and signal decisions

The 3.43.5 review of nilshift #354 at `40091f16` accounted for 167
candidates. A separate control-flow signal about receipt validation had
no identifiable disposition. A missing record cannot establish whether
the reviewer considered it. Multiple specialists also independently
designed the same source-error mapping in Resend.

## Reproduction

Compare `2be0dba` with 3.43.6. Give each fresh reviewer only its section
of [the stage inputs](overlap-inputs.md), the common preamble, the selected
skill contract and the applicable resources. For Go planning and synthesis,
use the source portion of [tariff preview](lens-evidence.md) up to the end of
the Go block as `tariff.md`. Include the workflow, aspects and Go context.
Synthesis also uses verification and the report template. Read the
language context, lens and candidate template for specialist probes.
Keep this grading material and peer answers outside the packets.

Two fixed Go slices from nilshift exercise different boundaries. Supply only
the named files and go.mod from each revision. Treat callers outside each
slice as unavailable.

* [Cursor checks](https://github.com/Dankosik/nilshift/tree/708dde4646ce36f1d2feb000189aeda62476e13c/internal/platform/versionsweep).
  Duplication only, no profiles. Review cursor.go and migrate/version_scan.go
  with schema/cursor.go and schema.sql as context.
* [Receipt validation](https://github.com/Dankosik/nilshift/tree/40091f160966dc0ab0e62372aa9bab7d8807e9d4/internal/platform/idempotency).
  Supply json.go and command/json.go. Both control flow and representation
  completed on both files with no candidates. Control flow asks whether
  validation in CheckBeforeLookup and the codec methods warrants a validated
  value. Request recommendations and the limits and decisions section.

## Observed results

Native Codex, `gpt-6.1-terra` high, 2026-12-27. Eight fresh tasks per
arm, then three focused follow-ups and a repeated planning pair. The
follow-ups changed the brief's profile reminder, signal grouping and Rust
ownership question. The observations below include misses. These are
stage checks with supplied receipts where specified, not full PR runs.

| Stage | What happened |
| --- | --- |
| Plan | The baseline conventions brief stayed generic. The candidate tied all three questions to the price paths but initially omitted existing-helpers for the wrapper. Both follow-ups retained the profile and asked locality and conventions to signal pure copies without dropping their own findings. |
| Synthesize | Both arms recovered the shared price despite D's empty result, kept the separate unit concern and declined to treat delegation as a second calculation. The first candidate grouped R's price question with the rejection. The follow-up credited L, R and V for the shared price and recorded the delegation decision separately. |
| Cursor checks | Both found the shared column policy and kept the different scopes of the two checks. |
| Receipt validation | Both rejected the extra type. The codec can be used directly, with different errors on encode and decode. The candidate identified the signaling task and symbols in the decision. |
| TypeScript locality alone | Both retained the manual reverse mapping edit that a forward Record check cannot enforce. A shared table still needs unambiguous wire values. |
| Java conventions alone | Both declined to infer a second convention from the same arithmetic on unrelated units. |
| Rust [CT03](../change-together/inputs.json) | Both initial readers missed the shared histogram pairings. The revised question about membership, pairings and omission surfaced the fallback effect in one follow-up. All kept the documented lifecycle split. |
| [S06 and S08](../instruction-boundaries/packets.md) | Both arms kept a missing specialist result and lost snapshot partial. Neither used a candidate count to close coverage. |

The original planning packets linked to the unsupplied full tariff
document. Readers also read the supplied source. The repeated pair used
only the direct source reference. The first candidate cursor probe also
tried an absent helper path outside its assigned profiles. The scoped
files and assigned resources were available. No review ran project code.
The results support the decisions above without establishing a change
in overall recall, duplicate rate or runtime.
