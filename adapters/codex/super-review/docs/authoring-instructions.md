# Writing Instructions for Agents

Write for a capable reviewer who has the installed instructions and the
authorized source. What decision does this guidance help it make? What
would the maintainer lose if the reviewer took another route?

## What belongs in an instruction

State the desired outcome, the evidence that supports it and the cases
where keeping the current code is better. A distinction earns space when it
changes a decision. For example, a public type with only workspace consumers
and a published type with unknown consumers can require different remedies.

- **Judgment.** Name the concrete cost, the positive target and the reason
  to keep the current form together. Use established terms where they help.
  A diagnostic example illustrates a mechanism. Preserve the distinction
  between a finding, a tradeoff, a disproven claim and missing evidence.
- **Freedom to investigate.** Leave search order, commands, private notes
  and drafting to the agent. Keep a sequence, limit or output field when
  something depends on it. A challenger needs an independent context.
  A reader needs a pinned revision. The parent needs a complete result
  and exact gaps even when there are no candidates.
- **Authority.** State read-only, scope, compatibility and isolation limits
  explicitly. Keep mandatory proof and coverage visible. Brevity cannot
  justify skipping an applicable question or lowering the evidence bar.
- **Changing facts.** Point to the project's manifests, lockfiles, compiler
  settings and local dependency sources. Identify the boundary behavior
  that decides equivalence. Avoid memorized API recipes, version matrices
  and inventories of library internals. Verify any retained technical
  claims against primary sources, specifications or the local compiler.

## Who needs which context

Keep each decision with its owner in [the repository guide](../AGENTS.md).
The entry point gives the user-facing purpose, boundaries and routing.
Link conditional material where the reader can recognize the trigger.
Use the same distinctive terms in the link and destination.

- Cross-language lenses describe mechanisms. Preserve each skill's
  established headings, including `Expect` and `Not a finding` where used.
  Language, dialect and deployment contexts supply baseline sources,
  equivalence questions and exceptions specific to that environment.
- Keep the seven skills independently installable. Shared rationale
  belongs in maintainer docs. Repeat a rule only when an independent
  recipient cannot see its owner.
- A fresh worker needs the assignment, accessible evidence, applicable
  rules and an observable finish condition. Include missing role or safety
  context inline when the host starts a default agent. A custom role can
  already supply it. Keep expected answers and peer judgments out.
- All seven skills are user-invoked. Keep `disable-model-invocation: true`
  and `allow_implicit_invocation: false` in `agents/openai.yaml`. Use a
  single human-facing sentence for skill descriptions. Internal role
  descriptions must limit activation to the corresponding review.

## Checking a revision

Could a complete, well-supported answer fail only because the reviewer
used another method? Could a superficially compliant answer hide a missed
file, incompatible remedy or unsupported verdict? Preserve the distinction
in the owning instruction and check contrasting cases under the
[evaluation protocol](../evals/README.md).

Keep prose short enough to expose the decision. Avoid em-dashes in
agent-facing Markdown. Respect existing size limits and test stable
headings and decision boundaries. A packaging test can establish which
instructions ship. Claims about review quality require behavioral evidence.
