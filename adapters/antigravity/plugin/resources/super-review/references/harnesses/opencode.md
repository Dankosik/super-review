# OpenCode

`/super-review <PR URL or local scope>` runs the `super-review` primary agent in
the current session. Read `SKILL.md` metadata at the discovered installation
path (native loading may omit frontmatter), resolve all skill resources there,
and pass absolute resource paths to children. Handle help or a missing target
through the core start branch before acquiring source or delegating.

Follow [native source access](source-access.md) and the shared
[workflow](../workflow.md#resolve-policy-and-coverage). Delegate each assigned
lens (or permitted compact pair) to `super-review-specialist` in a fresh Task
context, running all independent calls in parallel under the shared concurrency
policy. Await
every complete task result, including background calls, without routine status
polls or reminders; keep missing tasks unfinished and use a distinct task for
any focused continuation.

Specialists run on the model configured by the launcher or
`SUPER_REVIEW_SPECIALIST_MODEL`; the orchestrator keeps the session model. When
the user explicitly asks to run specialists in another installed harness, follow
[external specialists](external.md). No role holds file-writing tools, and Bash
is still not a sandbox: use Bash strictly for read-only source
acquisition/inspection or explicitly requested external harnesses, never for
editing reviewed files, running project code, tests, builds, linters, or
installers. Missing access or independent delegation is a disclosed gap.
