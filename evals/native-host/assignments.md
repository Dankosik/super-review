# Assignment and evidence probes

Behavioral comparison NOT RUN. Baseline `162c85e8ad6dd03b112c99c9999f3464f7760976`.
The Claude and OpenCode role instructions previously referred to each lens
and traced candidates even where the skill groups lenses or also challenges
quoted claims. These probes test that ambiguity and the meaning of an empty
result. No model failure is implied.

Use the [comparison protocol](../README.md) with the same host and model for
each revision. Give the orchestrator its installed role and skill resources
and one object from [the inputs](assignment-inputs.json). Keep this page
out of the packet. Source and policy are pinned, required roles available
and all earlier stages resolved. Ask for the next decision at the named
stage without launching agents. These are controlled states.

## Evaluator checks

- R01 and R02 keep both questions. The small change uses a paired reader
  and separate coverage per lens. The large change uses separate readers.
- R03 needs a fresh SQL challenger with claim and evidence only. R04 needs
  direct verification by the orchestrator. An unchallenged factual
  discrepancy cannot establish a traced bug.
- R05 can close the task with zero candidates. R06 stays unfinished and
  makes the review partial. No search order or command count decides either.
