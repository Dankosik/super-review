# Super Review

Super Review ships independent review skills. Reviews of user source are
strictly read-only. Repository maintenance permits requested edits, builds
and tests.

**Think like a maintainer.** You are responsible for the code you write and the decisions you make. Exercise independent engineering judgment. Make choices as if you will be the one maintaining, debugging, and evolving this project for years to come.

## Instruction ownership

- **Super Review (`skills/super-review`):** shared judgment lives in
  `references/review-contract.md`, domain decisions in `references/lenses/` and
  `references/languages/`, orchestration in `references/workflow.md`, synthesis
  in `references/verification.md`, and output fields in `assets/`.
- **Sibling skills (`defect-review`, `test-review`, `perf-review`, `sql-review`,
  `clickhouse-review`, `design-review`):** separate read-only skills with
  independent contracts, versions, and zero runtime cross-dependency. Read
  [the family design](docs/review-family.md) before changing cross-skill
  boundaries or proof bars; keep readability, defects, test gaps, performance,
  OLTP SQL, ClickHouse MergeTree physics, and in-code design isolated.
- **Adapters (`adapters/`):** own native tool allowlists, model selection, and
  result collection, never a second review policy. Version 3 ships no custom
  runtime. Generated trees under `adapters/*/plugin` and
  `adapters/codex/super-review` are delivery copies, not authoring targets.
- **Protected invariants:** keep technical equivalence constraints, the eight
  base Super Review lenses, all 56 stable rule IDs, fresh-context subagent
  isolation, and configured worker model profiles unless the user scopes a
  migration. Role/tool `description` fields are model-visible instructions;
  keep evaluator expectations and holdouts out of installed skill resources.

When editing skill or adapter instructions, read
[docs/authoring-instructions.md](docs/authoring-instructions.md) (and use no
em-dashes in agent-facing Markdown).

## Development, evaluation, and release

Before writing instructions, identify the decision they support and what must
remain true across valid approaches. Leave investigation tactics to the agent.
The maintainer chooses when to run a review on a real repository.

Edit canonical skills and adapter templates, rebuild generated packages, and
select checks by changed inputs in [CONTRIBUTING.md](CONTRIBUTING.md); follow
[the evaluation protocol](evals/README.md) whenever changing an agent decision.
Anchor mechanical tests on stable headings and decision boundaries rather than
syntax examples, and do not promote experimental routing or pairing defaults on
token savings alone.

Publication, tags, marketplace pins, local tool installs, and PR comments each
require explicit user scope. Published `v<version>` tags are immutable; follow
[the release rules](CONTRIBUTING.md#release) before tagging, releasing, or
updating marketplace pins.
