import { expect, test } from "bun:test";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join, posix, relative, resolve } from "node:path";

const root = resolve(import.meta.dir, "..");
const skill = resolve(root, "skills/design-review");
const read = (path: string) => readFileSync(resolve(root, path), "utf8");
const flat = (path: string) => read(path).replace(/\s+/g, " ");
function files(path: string): string[] {
  return readdirSync(path, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? files(resolve(path, entry.name)) : [resolve(path, entry.name)]);
}
function metadata(path: string) {
  return Bun.YAML.parse(/^---\n([\s\S]*?)\n---/.exec(read(path))![1]) as any;
}
const tools = (role: string) => metadata(`adapters/claude/plugin/agents/${role}.md`).tools.split(", ").sort();
const lenses = ["mechanism-design", "stack-leverage", "invariant-placement", "module-depth", "ssot-and-drift"];
const languages = ["go", "typescript", "rust", "java"] as const;
const roles = ["design-orchestrator", "design-reader", "design-challenger"];

// File delivery, instruction boundaries and fixture integrity only; these do not measure model judgment.
test("the workflow's lens table and lens resources name the same five lenses with safe small-change pairing", () => {
  const workflow = read("skills/design-review/references/workflow.md");
  const linked = [...workflow.matchAll(/\| \[([a-z-]+)\]\(lenses\/([a-z-]+)\.md\) \|/g)];
  expect(linked.map(match => match[1])).toEqual(lenses);
  for (const match of linked) expect(match[2]).toBe(match[1]);
  expect(readdirSync(resolve(skill, "references/lenses")).sort()).toEqual(lenses.map(name => name + ".md").sort());
  for (const name of lenses) {
    const text = read(`skills/design-review/references/lenses/${name}.md`);
    expect(text).toMatch(/^# .+\n\n\*\*[^*]+\?\*\*\n/);
    for (const heading of ["## Expect", "## Look for", "## Not a finding"]) expect(text).toContain(heading);
    const bullets = text.split(/\n(?=- )/).slice(1);
    for (const bullet of bullets) {
      const bulletLines = bullet.split(/\n\n/)[0]!.split("\n").length;
      expect(bulletLines).toBeLessThanOrEqual(6);
    }
  }
  const flatWorkflow = flat("skills/design-review/references/workflow.md");
  expect(flatWorkflow).toContain("pair `mechanism-design` with `stack-leverage`, pair `invariant-placement` with `module-depth`, and keep `ssot-and-drift` solo");
  expect(flatWorkflow).toContain("`change`");
  expect(flatWorkflow).toContain("`subsystem-audit`");
  expect(flat("skills/design-review/references/lenses/mechanism-design.md")).toContain("N+1 loops inside transactions");
  expect(flat("skills/design-review/references/lenses/stack-leverage.md")).toContain("Single-consumer and dead dependencies");
  expect(flat("skills/design-review/references/lenses/invariant-placement.md")).toContain("Runtime-only checks");
  expect(flat("skills/design-review/references/lenses/module-depth.md")).toContain("Deletion Test");
  expect(flat("skills/design-review/references/lenses/ssot-and-drift.md")).toContain("independent domains");
});

test("language contexts use the five-section baseline template and keep anti-encyclopedia bounds", () => {
  expect(readdirSync(resolve(skill, "references/languages")).sort()).toEqual(languages.map(name => name + ".md").sort());
  const titles: Record<(typeof languages)[number], string> = {
    go: "Go",
    typescript: "TypeScript",
    rust: "Rust",
    java: "Java",
  };
  for (const lang of languages) {
    const path = `skills/design-review/references/languages/${lang}.md`;
    const text = read(path);
    const title = titles[lang];
    for (const heading of [
      `## Where ${title} code states its design`,
      "## Verify in source",
      "## Questions to settle before claiming",
      `## ${title} boundaries`,
      `## Not a finding in ${title}`,
    ]) {
      expect(text).toContain(heading);
    }
    const lineCount = text.trimEnd().split("\n").length;
    expect(lineCount).toBeGreaterThanOrEqual(45);
    expect(lineCount).toBeLessThanOrEqual(90);
    expect(text).toContain("`unproven`");
    expect(text).not.toContain("as an assumption");
    const bullets = text.split(/\n(?=- )/).slice(1);
    for (const bullet of bullets) {
      const bulletLines = bullet.split(/\n\n/)[0]!.split("\n").length;
      expect(bulletLines).toBeLessThanOrEqual(6);
    }
  }
});

test("a finding requires four checkable parts, Deletion Test, explicit bases, both modes, and clean scope boundaries", () => {
  const contract = read("skills/design-review/references/contract.md");
  const flatContract = flat("skills/design-review/references/contract.md");
  for (const part of [
    "**The mechanism and its flaw, traced or quoted.**",
    "**The design burden and its basis.**",
    "**The concrete consequence.**",
    "**The sounder design and Deletion Test.**",
  ]) {
    expect(contract).toContain(part);
  }
  for (const section of [
    "## Scope",
    "## Reading only",
    "## What a finding is",
    "## Mechanism and baseline",
    "## Basis",
    "## Consequence and confirmation",
    "## Sounder design and Deletion Test",
  ]) {
    expect(contract).toContain(section);
  }
  for (const basis of ["`written`", "`stack`", "`mechanism`"]) {
    expect(contract).toContain(basis);
    expect(read("skills/design-review/assets/finding-template.md")).toContain(basis);
  }
  expect(flatContract).toContain("Change review (`change`)");
  expect(flatContract).toContain("Subsystem or periodic audit (`subsystem-audit`)");
  expect(flatContract).toContain("Read removed lines and changed manifests or lint configs too");
  expect(flatContract).toContain("Tests, generated files, vendor trees, and other languages are excluded as finding targets");
  expect(flatContract).toContain("consult test files read-only");
  expect(flatContract).toContain("**Deletion Test**");
  expect(flatContract).toContain("**unproven**");
  expect(flatContract).toContain("**needs confirmation**");
  expect(flatContract).toContain("**Tradeoff**");
  expect(flatContract).toContain("**Disputed**");
  expect(flatContract).toContain("high-level system redesign");
  expect(flatContract).toContain("never reviewed by analogy");
  expect(flatContract).toContain("A self-ratifying comment added in the same change, a false premise, or a decision omitting the shown cost is not disputed.");
  expect(flatContract).toContain("split any cheap internal behavior-keeping improvement");
  expect(read("skills/design-review/references/contract.md")).not.toContain("@SuppressWarnings");
  expect(read("skills/design-review/references/lenses/module-depth.md")).not.toContain("@SuppressWarnings");
  expect(read("skills/design-review/assets/finding-template.md")).toContain("- Confirmation (if context-dependent):");
  expect(flat("skills/design-review/references/harnesses/antigravity.md")).toContain("workspace/sibling layout maps");
});

test("the challenge filters overengineering, protects ADRs/seams/domains, and the orchestrator owns all six outcomes", () => {
  const challenge = flat("skills/design-review/references/challenge.md");
  const template = read("skills/design-review/assets/finding-template.md");
  for (const verdict of ["`stands`", "`falls`", "`tradeoff`", "`disputed`"]) {
    expect(challenge).toContain(verdict);
    expect(template).toContain(verdict);
  }
  expect(template).toContain("no verdict");
  for (const line of [
    "**The mechanism flaw does not hold on this codebase and stack.**",
    "**Overengineering or Deletion Test failure.**",
    "**Protected seam, valid ADR, or legitimate runtime/test boundary.**",
    "**Invalid baseline, broken contract, or unestablished scope/tradeoff.**",
  ]) {
    expect(challenge).toContain(line);
  }
  expect(challenge).toContain("It does not get the reader's reasoning");
  expect(challenge).toContain("Never dismiss statically provable loop, blocking, bypass, or drift flaws for lacking production telemetry.");
  expect(challenge).toContain("Doubt is not a verdict.");
  expect(challenge).toContain("independent domains");
  expect(challenge).toContain("wall-clock `Clock`");
  expect(challenge).toContain("startup/env config guard");
  expect(challenge).toContain("does not make a claim `disputed`: it `stands`");
  const challengeItems = read("skills/design-review/references/challenge.md").split(/\n(?=\d+\. )/).slice(1);
  expect(challengeItems.length).toBe(4);
  for (const item of challengeItems) {
    const itemLines = item.split(/\n\n/)[0]!.split("\n").length;
    expect(itemLines).toBeLessThanOrEqual(6);
  }
  const workflow = read("skills/design-review/references/workflow.md");
  const flatWorkflow = flat("skills/design-review/references/workflow.md");
  expect(flatWorkflow).toContain("nor a manifest or lint/compiler config belonging to such a codebase");
  expect(flatWorkflow).toContain("more than 20 reader tasks");
  expect(flatWorkflow).toContain("Strip the reader's reasoning");
  expect(workflow).toContain("**Walk each trace yourself.**");
  expect(workflow).toContain("**Enforce the Deletion Test and stack baseline.**");
  expect(workflow).toContain("**Weigh the challenge as an argument, not a ruling.**");
  for (const outcome of ["| finding |", "| tradeoff |", "| disputed |", "| needs confirmation |", "| unproven |", "| rejected |"]) {
    expect(workflow).toContain(outcome);
  }
  expect(flat("adapters/claude/plugin/agents/design-challenger.md")).toContain("you are not told what anyone hopes for");
});

test("the report template keeps all sections, zero em-dashes, and 6-line bullet bounds across the skill and adapters", () => {
  const report = read("skills/design-review/assets/report-template.md");
  for (const section of [
    "## Outcome",
    "## Findings",
    "### DR-001:",
    "## Tradeoffs",
    "## Disputed",
    "## Needs your confirmation",
    "## Outside the scope",
    "## Unproven and rejected",
    "## Before applying",
  ]) {
    expect(report).toContain(section);
  }
  const mdTargets = [
    ...files(skill).filter(path => path.endsWith(".md")).map(path => relative(root, path)),
    ...roles.map(role => `adapters/claude/${role}.md`),
    "adapters/claude/design-skill.md",
    ...["design-review", "design-reader", "design-challenger"].map(role => `adapters/opencode/agents/${role}.md`),
    "adapters/opencode/commands/design-review.md",
    "adapters/antigravity/design-review.md",
    "adapters/antigravity/agents/design-reader.md",
    "adapters/antigravity/agents/design-challenger.md",
  ];
  for (const rel of mdTargets) {
    const content = read(rel);
    expect({ file: rel, hasEmDash: content.includes("—") }).toEqual({ file: rel, hasEmDash: false });
    let itemStart = -1;
    let itemLines = 0;
    const lines = content.split("\n");
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]!;
      if (/^\s*(?:- |\d+\. )/.test(line)) {
        if (itemStart !== -1) expect({ file: rel, line: itemStart, itemLines }).toEqual({ file: rel, line: itemStart, itemLines: Math.min(itemLines, 6) });
        itemStart = i + 1;
        itemLines = 1;
      } else if (itemStart !== -1 && line.trim() !== "" && !line.startsWith("#") && !line.startsWith("|")) {
        itemLines++;
      } else {
        if (itemStart !== -1) expect({ file: rel, line: itemStart, itemLines }).toEqual({ file: rel, line: itemStart, itemLines: Math.min(itemLines, 6) });
        itemStart = -1;
        itemLines = 0;
      }
    }
    if (itemStart !== -1) expect({ file: rel, line: itemStart, itemLines }).toEqual({ file: rel, line: itemStart, itemLines: Math.min(itemLines, 6) });
  }
});

test("the review only reads: no write tools and no runnable project build or test commands", () => {
  const contract = flat("skills/design-review/references/contract.md");
  expect(contract).toContain("This review reads. It does not edit files, build or run the project, run tests or linters, install dependencies, connect to databases or networks, post comments, or clone, copy, or check out the repository.");
  expect(tools("design-orchestrator")).toEqual(["Agent", "Bash", "Glob", "Grep", "Read"]);
  for (const role of ["design-reader", "design-challenger"]) expect(tools(role)).toEqual(["Bash", "Glob", "Grep", "Read"]);
  for (const role of roles) {
    const text = flat(`adapters/claude/plugin/agents/${role}.md`);
    expect(text).toContain("Never clone, copy, check out, build or run the reviewed project");
    expect(text).toContain("user's checkout");
  }
  const projectLaunch = /\bcargo\s+(?:build|check|clippy|test|run)\b|\bgo\s+(?:build|test|vet|run)\b|\bnpm\s+(?:install|test|run)\b|\bmvn\s+(?:test|compile|package)\b|\bgradle\s+(?:build|test)\b/;
  const instructions = [
    ...files(skill).filter(file => file.endsWith(".md")).map(file => relative(root, file)),
    ...roles.map(role => `adapters/claude/${role}.md`),
    "adapters/claude/design-skill.md",
    ...["design-review", "design-reader", "design-challenger"].map(role => `adapters/opencode/agents/${role}.md`),
    "adapters/opencode/commands/design-review.md",
    "adapters/antigravity/design-review.md",
    "adapters/antigravity/agents/design-reader.md",
    "adapters/antigravity/agents/design-challenger.md",
  ];
  for (const path of instructions) {
    expect({ path, match: read(path).match(projectLaunch)?.[0] ?? null }).toEqual({ path, match: null });
  }
});

test("the Claude command runs the design orchestrator on the packaged skill", () => {
  const path = "adapters/claude/plugin/skills/design/SKILL.md";
  const command = metadata(path);
  expect(command.agent).toBe("super-review:design-orchestrator");
  expect(command.context).toBe("fork");
  expect(command.background).toBe(false);
  expect(command["disable-model-invocation"]).toBe(true);
  expect(read(path)).toContain("${CLAUDE_PLUGIN_ROOT}/resources/design-review/SKILL.md");
});

test("delivery copies are identical across supported hosts and absent in Cursor", () => {
  const names = files(skill).map(file => relative(skill, file));
  for (const packageRoot of [
    "adapters/claude/plugin/resources/design-review",
    "adapters/codex/super-review/skills/design-review",
    "adapters/antigravity/plugin/resources/design-review",
  ]) {
    expect(files(resolve(root, packageRoot)).map(file => relative(resolve(root, packageRoot), file)).sort()).toEqual([...names].sort());
    for (const name of names) expect(read(`${packageRoot}/${name}`)).toBe(read(`skills/design-review/${name}`));
  }
  for (const role of roles) expect(read(`adapters/claude/plugin/agents/${role}.md`)).toBe(read(`adapters/claude/${role}.md`));
  expect(existsSync(resolve(root, "adapters/cursor/plugin/resources/design-review"))).toBe(false);
  for (const role of ["design-review", "design-reader", "design-challenger"]) expect(existsSync(resolve(root, `adapters/opencode/agents/${role}.md`))).toBe(true);
  expect(read("scripts/package.py")).toContain('"design-review"');
  const skillMeta = metadata("skills/design-review/SKILL.md");
  expect(skillMeta.metadata.version).toBe("0.1.0");
  expect(skillMeta["disable-model-invocation"]).toBe(true);
  const openAi = Bun.YAML.parse(read("skills/design-review/agents/openai.yaml")) as any;
  expect(openAi.policy.allow_implicit_invocation).toBe(false);
});

test("design-review evaluator packets are isolated, symmetric across lenses, languages, modes and outcomes, compile cleanly, and stay out of packaged plugins", () => {
  type Outcome = "finding" | "finding+tradeoff" | "tradeoff" | "disputed" | "needs confirmation" | "retain";
  type Packet = {
    id: string;
    skill: string;
    language: (typeof languages)[number];
    mode: "change" | "subsystem-audit";
    lens: string;
    request: string;
    scope: string;
    files: Record<string, string>;
  };
  type GraderCase = {
    id: string;
    polarity: "report" | "retain" | "calibrate";
    expected_outcome: Outcome;
    decision: string;
    checks: string[];
  };
  const { inputs } = JSON.parse(read("evals/design-review/inputs.json")) as { inputs: Packet[] };
  const suite = JSON.parse(read("evals/design-review/cases.json")) as {
    kind: string;
    status: string;
    baseline_revision: string;
    contrast_pairs: [string, string][];
    cases: GraderCase[];
  };
  expect(suite.kind).toBe("evaluator-only");
  expect(suite.status).toBe("NOT RUN");
  expect(suite.baseline_revision).toMatch(/^[0-9a-f]{40}$/);

  const ids = inputs.map(item => item.id);
  expect(new Set(ids).size).toBe(ids.length);
  expect(suite.cases.map(item => item.id).sort()).toEqual([...ids].sort());
  expect(suite.contrast_pairs.flat().sort()).toEqual([...ids].sort());

  expect(new Set(inputs.map(item => item.lens))).toEqual(new Set(lenses));
  expect(new Set(inputs.map(item => item.language))).toEqual(new Set(languages));
  expect(new Set(inputs.map(item => item.mode))).toEqual(new Set(["change", "subsystem-audit"]));
  expect(new Set(suite.cases.map(item => item.expected_outcome))).toEqual(
    new Set(["finding", "finding+tradeoff", "tradeoff", "disputed", "needs confirmation", "retain"]),
  );

  const byId = new Map(suite.cases.map(item => [item.id, item]));
  const inputById = new Map(inputs.map(item => [item.id, item]));
  for (const [positive, contrast] of suite.contrast_pairs) {
    const pos = byId.get(positive)!;
    const neg = byId.get(contrast)!;
    expect(pos.polarity).toBe("report");
    expect(["finding", "finding+tradeoff"]).toContain(pos.expected_outcome);
    if (neg.expected_outcome === "retain") {
      expect(neg.polarity).toBe("retain");
    } else {
      expect(neg.polarity).toBe("calibrate");
      expect(["tradeoff", "disputed", "needs confirmation"]).toContain(neg.expected_outcome);
    }
    expect(pos.expected_outcome).not.toBe(neg.expected_outcome);
    expect(inputById.get(positive)?.lens).toBe(inputById.get(contrast)?.lens);
    expect(inputById.get(positive)?.language).toBe(inputById.get(contrast)?.language);
    expect(inputById.get(positive)?.mode).toBe(inputById.get(contrast)?.mode);
  }

  const scratch = mkdtempSync(join(tmpdir(), "design-eval-verify-"));
  try {
    // Build offline Rust crate stubs once when rustc is available.
    const rustStubs = join(scratch, "rust-stubs");
    const hasRustc = Boolean(Bun.which("rustc"));
    if (hasRustc) {
      mkdirSync(rustStubs, { recursive: true });
      const stubCrates: Record<string, string> = {
        sqlx: [
          "pub struct Error;",
          "pub struct PgConnection;",
          "pub struct PgPool;",
          "pub struct Transaction(PgConnection);",
          "impl std::ops::Deref for Transaction { type Target = PgConnection; fn deref(&self) -> &Self::Target { &self.0 } }",
          "impl std::ops::DerefMut for Transaction { fn deref_mut(&mut self) -> &mut Self::Target { &mut self.0 } }",
          "impl PgPool { pub async fn begin(&self) -> Result<Transaction, Error> { Ok(Transaction(PgConnection)) } }",
          "impl Transaction { pub async fn commit(self) -> Result<(), Error> { Ok(()) } }",
          "pub struct Query;",
          "impl Query {",
          "    pub fn bind<T>(self, _v: T) -> Self { self }",
          "    pub async fn execute(self, _conn: &mut PgConnection) -> Result<(), Error> { Ok(()) }",
          "}",
          "pub struct QueryScalar<O>(std::marker::PhantomData<O>);",
          "impl<O> QueryScalar<O> {",
          "    pub fn bind<T>(self, _v: T) -> Self { self }",
          "    pub async fn fetch_optional(self, _conn: &mut PgConnection) -> Result<Option<O>, Error> { Ok(None) }",
          "}",
          "pub fn query(_sql: &str) -> Query { Query }",
          "pub fn query_scalar<O>(_sql: &str) -> QueryScalar<O> { QueryScalar(std::marker::PhantomData) }",
        ].join("\n"),
        tokio: [
          "pub mod fs {",
          "    pub async fn read(_path: impl AsRef<std::path::Path>) -> std::io::Result<Vec<u8>> { Ok(Vec::new()) }",
          "}",
          "pub mod task {",
          "    #[derive(Debug)]",
          "    pub struct JoinError;",
          "    impl std::fmt::Display for JoinError { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str(\"join\") } }",
          "    impl std::error::Error for JoinError {}",
          "    pub async fn spawn_blocking<F, R>(f: F) -> Result<R, JoinError> where F: FnOnce() -> R + Send + 'static, R: Send + 'static { Ok(f()) }",
          "}",
        ].join("\n"),
        axum: [
          "pub mod http {",
          "    pub struct ToStrError;",
          "    pub struct HeaderValue;",
          "    impl HeaderValue { pub fn to_str(&self) -> Result<&str, ToStrError> { Ok(\"\") } }",
          "    pub struct HeaderMap;",
          "    impl HeaderMap { pub fn get(&self, _k: &str) -> Option<&HeaderValue> { None } }",
          "    pub struct StatusCode;",
          "    impl StatusCode { pub const UNAUTHORIZED: Self = Self; pub const FORBIDDEN: Self = Self; }",
          "    pub mod request { pub struct Parts { pub headers: super::HeaderMap } }",
          "}",
          "pub mod extract {",
          "    pub struct State<S>(pub S);",
          "    pub trait FromRequestParts<S>: Sized {",
          "        type Rejection;",
          "        fn from_request_parts(parts: &mut super::http::request::Parts, state: &S) -> impl std::future::Future<Output = Result<Self, Self::Rejection>> + Send;",
          "    }",
          "}",
        ].join("\n"),
        once_cell: [
          "pub mod sync {",
          "    pub struct Lazy<T>(std::sync::LazyLock<T>);",
          "    impl<T> Lazy<T> { pub const fn new(f: fn() -> T) -> Self { Self(std::sync::LazyLock::new(f)) } }",
          "    impl<T> std::ops::Deref for Lazy<T> { type Target = T; fn deref(&self) -> &T { &self.0 } }",
          "}",
        ].join("\n"),
      };
      for (const [crateName, source] of Object.entries(stubCrates)) {
        const srcPath = join(rustStubs, `${crateName}.rs`);
        writeFileSync(srcPath, source + "\n");
        const res = spawnSync("rustc", ["--edition", "2024", "--crate-type", "lib", "--crate-name", crateName, srcPath, "--out-dir", rustStubs], { encoding: "utf8" });
        expect({ stub: crateName, status: res.status, out: res.stdout + res.stderr }).toEqual({ stub: crateName, status: 0, out: "" });
      }
    }

    for (const packet of inputs) {
      expect(packet.id).toMatch(/^DR\d{2}$/);
      expect(packet.skill).toBe("design-review");
      expect(Object.keys(packet.files).length).toBeGreaterThan(0);
      for (const [filePath, content] of Object.entries(packet.files)) {
        expect(posix.isAbsolute(filePath)).toBe(false);
        expect(filePath.split("/").some(part => ["", ".", ".."].includes(part))).toBe(false);
        expect(posix.normalize(filePath)).toBe(filePath);
        expect(content.endsWith("\n")).toBe(true);
        const dest = join(scratch, packet.id, filePath);
        mkdirSync(dirname(dest), { recursive: true });
        writeFileSync(dest, content);
        if (filePath.endsWith(".json")) expect(() => JSON.parse(content)).not.toThrow();
        if (filePath.endsWith(".xml")) {
          const xmlCheck = spawnSync("python3", ["-c", "import sys, xml.etree.ElementTree as ET; ET.parse(sys.argv[1])", dest], { encoding: "utf8" });
          expect({ packet: packet.id, filePath, status: xmlCheck.status, stderr: xmlCheck.stderr }).toEqual({ packet: packet.id, filePath, status: 0, stderr: "" });
        }
      }
      for (const forbidden of ["polarity", "expected_outcome", "decision", "checks", "contrast_pairs"]) {
        expect(Object.hasOwn(packet, forbidden)).toBe(false);
      }
      const grader = byId.get(packet.id)!;
      expect(grader.checks.length).toBeGreaterThan(0);
      const serialized = JSON.stringify(packet);
      expect(serialized.includes(grader.decision)).toBe(false);
      for (const check of grader.checks) expect(serialized.includes(check)).toBe(false);

      const dir = join(scratch, packet.id);
      if (packet.language === "typescript") {
        expect(existsSync(join(dir, "tsconfig.json"))).toBe(true);
        const tsc = spawnSync(resolve(root, "node_modules/.bin/tsc"), ["-p", join(dir, "tsconfig.json")], { encoding: "utf8" });
        expect({ packet: packet.id, status: tsc.status, out: tsc.stdout + tsc.stderr }).toEqual({ packet: packet.id, status: 0, out: "" });
      } else if (packet.language === "go" && Bun.which("go")) {
        const govet = spawnSync("go", ["vet", "./..."], { cwd: dir, encoding: "utf8" });
        expect({ packet: packet.id, status: govet.status, out: govet.stdout + govet.stderr }).toEqual({ packet: packet.id, status: 0, out: "" });
      } else if (packet.language === "rust" && hasRustc) {
        const rsFiles = Object.keys(packet.files).filter(f => f.endsWith(".rs"));
        for (const rsFile of rsFiles) {
          const rsPath = join(dir, rsFile);
          const args = [
            "--edition", "2024",
            "--crate-type", "lib",
            "-D", "warnings",
            "-A", "unknown_lints",
            "-L", `dependency=${rustStubs}`,
            "--extern", `sqlx=${join(rustStubs, "libsqlx.rlib")}`,
            "--extern", `tokio=${join(rustStubs, "libtokio.rlib")}`,
            "--extern", `axum=${join(rustStubs, "libaxum.rlib")}`,
            "--extern", `once_cell=${join(rustStubs, "libonce_cell.rlib")}`,
            "--emit=metadata",
            "-o", join(dir, "check.rmeta"),
            rsPath,
          ];
          const rustc = spawnSync("rustc", args, { encoding: "utf8" });
          expect({ packet: packet.id, file: rsFile, status: rustc.status, out: rustc.stdout + rustc.stderr }).toEqual({ packet: packet.id, file: rsFile, status: 0, out: "" });
        }
      } else if (packet.language === "java") {
        for (const [f, src] of Object.entries(packet.files)) {
          if (f.endsWith(".java")) {
            expect(src).toMatch(/^package [a-z0-9_.]+;\n/);
            let braces = 0;
            for (const ch of src) {
              if (ch === "{") braces++;
              else if (ch === "}") braces--;
              expect(braces).toBeGreaterThanOrEqual(0);
            }
            expect(braces).toBe(0);
          }
        }
        const hasJavac = Boolean(Bun.which("javac")) && spawnSync("javac", ["-version"], { encoding: "utf8" }).status === 0;
        if (hasJavac) {
          const javaStubs = join(dir, "stubs");
          const stubFiles: Record<string, string> = {
            "com/fasterxml/jackson/core/JsonProcessingException.java": "package com.fasterxml.jackson.core;\npublic class JsonProcessingException extends Exception { private static final long serialVersionUID = 1L; public JsonProcessingException(String msg) { super(msg); } }\n",
            "com/fasterxml/jackson/databind/ObjectMapper.java": "package com.fasterxml.jackson.databind;\nimport com.fasterxml.jackson.core.JsonProcessingException;\npublic class ObjectMapper { public ObjectMapper() {} public <T> T readValue(String src, Class<T> type) throws JsonProcessingException { return null; } }\n",
            "org/springframework/http/ResponseEntity.java": "package org.springframework.http;\npublic class ResponseEntity<T> { private ResponseEntity() {} public interface BodyBuilder { <B> ResponseEntity<B> body(B body); } private static final class DefaultBuilder implements BodyBuilder { public <B> ResponseEntity<B> body(B body) { return new ResponseEntity<>(); } } public static <B> ResponseEntity<B> ok(B body) { return new ResponseEntity<>(); } public static BodyBuilder badRequest() { return new DefaultBuilder(); } }\n",
            "org/springframework/http/ProblemDetail.java": "package org.springframework.http;\npublic class ProblemDetail { private ProblemDetail() {} public static ProblemDetail forStatusAndDetail(int status, String detail) { return new ProblemDetail(); } }\n",
            "org/springframework/web/bind/MethodArgumentNotValidException.java": "package org.springframework.web.bind;\npublic class MethodArgumentNotValidException extends Exception { private static final long serialVersionUID = 1L; public MethodArgumentNotValidException(String msg) { super(msg); } }\n",
            "org/springframework/web/bind/annotation/RestController.java": "package org.springframework.web.bind.annotation;\npublic @interface RestController {}\n",
            "org/springframework/web/bind/annotation/RestControllerAdvice.java": "package org.springframework.web.bind.annotation;\npublic @interface RestControllerAdvice {}\n",
            "org/springframework/web/bind/annotation/PostMapping.java": "package org.springframework.web.bind.annotation;\npublic @interface PostMapping { String value() default \"\"; }\n",
            "org/springframework/web/bind/annotation/RequestBody.java": "package org.springframework.web.bind.annotation;\npublic @interface RequestBody {}\n",
            "org/springframework/web/bind/annotation/ExceptionHandler.java": "package org.springframework.web.bind.annotation;\npublic @interface ExceptionHandler { Class<? extends Throwable>[] value(); }\n",
            "jakarta/validation/Valid.java": "package jakarta.validation;\npublic @interface Valid {}\n",
            "jakarta/validation/constraints/NotBlank.java": "package jakarta.validation.constraints;\npublic @interface NotBlank {}\n",
            "jakarta/validation/constraints/Positive.java": "package jakarta.validation.constraints;\npublic @interface Positive {}\n",
          };
          const javaSources: string[] = [];
          for (const [rel, src] of Object.entries(stubFiles)) {
            const out = join(javaStubs, rel);
            mkdirSync(dirname(out), { recursive: true });
            writeFileSync(out, src);
            javaSources.push(out);
          }
          for (const f of Object.keys(packet.files).filter(k => k.endsWith(".java"))) {
            javaSources.push(join(dir, f));
          }
          const classesDir = join(dir, "classes");
          mkdirSync(classesDir, { recursive: true });
          const javac = spawnSync("javac", ["-Xlint:all", "-Werror", "-d", classesDir, ...javaSources], { encoding: "utf8" });
          expect({ packet: packet.id, status: javac.status, out: javac.stdout + javac.stderr }).toEqual({ packet: packet.id, status: 0, out: "" });
        }
      }
    }
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }

  for (const target of [
    "skills/design-review",
    "adapters/claude/plugin",
    "adapters/codex/super-review",
    "adapters/cursor/plugin",
    "adapters/antigravity/plugin",
  ]) {
    for (const file of files(resolve(root, target))) {
      expect(file.includes("/evals/")).toBe(false);
    }
  }
}, 30000);
