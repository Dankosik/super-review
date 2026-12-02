import { expect, test } from "bun:test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { relative, resolve } from "node:path";

const root = resolve(import.meta.dir, "..");
const skill = resolve(root, "skills/perf-review");
const read = (path: string) => readFileSync(resolve(root, path), "utf8");
const flat = (path: string) => read(path).replace(/\s+/g, " ");
function files(path: string): string[] {
  return readdirSync(path, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? files(resolve(path, entry.name)) : [resolve(path, entry.name)]);
}
function metadata(path: string) {
  return Bun.YAML.parse(/^---\n([\s\S]*?)\n---/.exec(read(path))![1]) as any;
}
const tools = (role: string) => metadata(`adapters/claude/plugin/agents/${role}.md`).tools.split(", ").sort();
const lenses = ["complexity", "allocation", "async", "io", "contention", "repeated-work"];
const roles = ["perf-orchestrator", "perf-reader", "perf-challenger"];

// File delivery and instruction integrity only; these do not measure model judgment.
test("the workflow's lens table and the lens resources name the same six lenses", () => {
  const workflow = read("skills/perf-review/references/workflow.md");
  const linked = [...workflow.matchAll(/\| \[([a-z-]+)\]\(lenses\/([a-z-]+)\.md\) \|/g)];
  expect(linked.map(match => match[1])).toEqual(lenses);
  for (const match of linked) expect(match[2]).toBe(match[1]);
  expect(readdirSync(resolve(skill, "references/lenses")).sort()).toEqual(lenses.map(name => name + ".md").sort());
  for (const name of lenses) {
    const text = read(`skills/perf-review/references/lenses/${name}.md`);
    expect(text).toMatch(/^# .+\n\n\*\*[^*]+\?\*\*\n/);
    for (const heading of ["## Expect", "## Look for", "## Not a finding"]) expect(text).toContain(heading);
  }
  expect(flat("skills/perf-review/references/workflow.md")).toContain("complexity with allocation, async with contention, io with repeated-work");
});

test("a finding needs a hot path, a cost trace, a cheaper form and a resource", () => {
  const contract = read("skills/perf-review/references/contract.md");
  const flatContract = flat("skills/perf-review/references/contract.md");
  for (const part of ["**The hot path.**", "**The cost, traced.**", "**The cheaper form.**", "**The resource.**"]) expect(contract).toContain(part);
  for (const section of ["## Hot path", "## Cost trace", "## Cheaper form", "## Resource"]) expect(contract).toContain(section);
  expect(flatContract).toContain("A candidate whose trace has a gap is **unproven**");
  expect(flatContract).toContain("**tradeoff**");
  expect(flatContract).toContain("Do not invent milliseconds or percentages.");
  expect(flatContract).toContain("Read the removed lines");
  expect(flatContract).toContain("Hot is relative to the program's unit of work");
  expect(flatContract).toMatch(/declared language|baseline/i);
  for (const outside of ["memory footprint", "build profiles", "the global allocator", "compile time"]) expect(flatContract).toContain(outside);
  expect(flat("skills/perf-review/references/workflow.md")).toContain("For whole-project source, also locate where work enters the program");
  const template = read("skills/perf-review/assets/finding-template.md");
  for (const basis of ["`source`", "`document`", "`measurement`", "`user`"]) expect(template).toContain(basis);
  expect(template).toContain("`traced`");
});

test("the challenge is independent and its verdicts are arguments the orchestrator checks", () => {
  const challenge = flat("skills/perf-review/references/challenge.md");
  const template = read("skills/perf-review/assets/finding-template.md");
  for (const verdict of ["`stands`", "`falls`", "`tradeoff`"]) {
    expect(challenge).toContain(verdict);
    expect(template).toContain(verdict);
  }
  for (const line of ["**The path is not hot.**", "**The work is not done.**", "**The cheaper form changes behavior.**", "**A larger cost swallows the saving (Amdahl).**"]) expect(challenge).toContain(line);
  expect(challenge).toContain("It does not get the reader's reasoning");
  expect(challenge).toContain("Doubt is not a verdict.");
  const workflow = read("skills/perf-review/references/workflow.md");
  const flatWorkflow = flat("skills/perf-review/references/workflow.md");
  expect(flatWorkflow).toContain("Strip the reader's reasoning");
  expect(workflow).toContain("**Walk each trace yourself.**");
  expect(workflow).toContain("**Weigh the challenge as an argument, not a ruling.**");
  for (const outcome of ["| finding |", "| tradeoff |", "| unproven |", "| rejected |"]) expect(workflow).toContain(outcome);
  expect(flatWorkflow).toContain("Give it the same materials, lens included");
  expect(flat("adapters/claude/plugin/agents/perf-challenger.md")).toContain("you are not told what anyone hopes for");
});

test("the report ranks by work removed, asks the user what only they know, and hands measurement to whoever applies it", () => {
  const report = flat("skills/perf-review/assets/report-template.md");
  for (const section of ["## Findings", "### Constant work per request", "## Tradeoffs", "## Needs your confirmation", "## Outside the scope", "## Unproven and rejected", "## Before applying"]) expect(report).toContain(section);
  expect(report).toContain("in the workflow's ranking by the work they remove");
  expect(flat("skills/perf-review/references/workflow.md")).toContain("a change of complexity class first, then a round trip, system call or blocking wait per element, then an allocation or copy per element, then constant work per request");
  expect(flat("skills/perf-review/references/contract.md")).toContain("Give the saving as counts per unit before and after, from the trace");
  expect(report).toContain("Each finding predicts counts per unit before and after.");
  expect(report).toContain("a count does not depend on how loaded the machine is.");
  expect(report).toContain("A single-threaded benchmark shows nothing here.");
  expect(report).toContain("Keep the existing tests passing");
  expect(report).toContain("Apply a change only when the counts or the measurement show the gain.");
  expect(report).toContain("Do not adjust the measurement");
});

test("the orchestrator stops early, checks findings on one path together and only names costs outside a narrowed scope", () => {
  const workflow = flat("skills/perf-review/references/workflow.md");
  expect(workflow).toContain("When no entry in the scope runs per unit of work");
  expect(workflow).toContain("start no readers");
  expect(workflow).toContain("**Check findings on one path together.**");
  expect(workflow).toContain("A sibling in code the user's narrowing left out gets no reader or challenge");
  expect(flat("skills/perf-review/references/contract.md")).toContain("a cost whose cheaper form changes only code outside them is named in one line");
});

test("hashing follows who fills the table, a small saving is not hidden, and a cheaper operation or a free part is a finding", () => {
  const complexity = flat("skills/perf-review/references/lenses/complexity.md");
  expect(complexity).toContain("where only the program decides which keys go in");
  expect(complexity).toContain("A lookup with a key from a request cannot flood a table it cannot add to.");
  expect(complexity).toContain("A faster hasher for a table whose keys requests, peers or files decide.");
  const allocation = flat("skills/perf-review/references/lenses/allocation.md");
  expect(allocation).toContain("**Does each unit allocate, copy or initialize more than it keeps or reads?**");
  expect(allocation).toContain("Storage filled to its capacity and read to a length");
  expect(flat("skills/perf-review/references/workflow.md")).toContain("Does each unit allocate, copy or initialize more than it keeps or reads?");
  const contract = flat("skills/perf-review/references/contract.md");
  expect(contract).toContain("a hash over the whole key, storage initialized to its full capacity");
  expect(contract).toContain("When removing all of it is a tradeoff, look for a form that removes part of it and keeps everything above");
  expect(contract).toContain("A saving is hidden when the larger cost bounds the resource whatever the saving does");
  expect(contract).toContain("stays visible however small");
  expect(contract).toContain("When the form keeps the count and makes each operation cheaper");
  expect(flat("skills/perf-review/references/challenge.md")).toContain("makes a saving beside a larger cost small, not swallowed");
  expect(flat("skills/perf-review/assets/report-template.md")).toContain("An operation made cheaper at the same count: that operation alone");
});

test("every review of the family reads in full and pins a named branch", () => {
  for (const skill of ["perf-review", "defect-review", "test-review", "sql-review", "clickhouse-review", "design-review"]) {
    expect(flat(`skills/${skill}/references/contract.md`)).toContain("Read what you review in full, at the revision you are given. A part you did not see, for whatever reason, is not read");
    expect(flat(`skills/${skill}/references/workflow.md`)).toContain("resolve it once to a commit");
  }
});

test("the review only reads: nothing is built or run and no role can write", () => {
  expect(flat("skills/perf-review/references/contract.md")).toContain("This review reads. It does not build, run tests, benchmarks, profilers or any project code, write files, or clone, copy or check out the repository.");
  expect(tools("perf-orchestrator")).toEqual(["Agent", "Bash", "Glob", "Grep", "Read"]);
  for (const role of ["perf-reader", "perf-challenger"]) expect(tools(role)).toEqual(["Bash", "Glob", "Grep", "Read"]);
  for (const role of roles) {
    const text = flat(`adapters/claude/plugin/agents/${role}.md`);
    expect(text).toContain("Never clone, copy, check out, build or run the reviewed project, its benchmarks or a profiler");
    expect(text).toContain("user's checkout");
  }
  // No instruction that a role reads gives a command that builds, tests, benchmarks or profiles the project.
  const launch = /\bcargo\s+(?:\+\S+\s+)?[a-z-]+|\brustc\b|\bperf\s+(?:record|stat|top)\b|\bhyperfine\b|\bvalgrind\b|\bflamegraph\s+--|\bsamply\b/;
  const instructions = [
    ...files(skill).filter(file => file.endsWith(".md")).map(file => relative(root, file)),
    ...roles.map(role => `adapters/claude/${role}.md`),
    "adapters/claude/perf-skill.md",
    ...["perf-review", "perf-reader", "perf-challenger"].map(role => `adapters/opencode/agents/${role}.md`),
    "adapters/opencode/commands/perf-review.md",
  ];
  for (const path of instructions) expect({ path, match: read(path).match(launch)?.[0] ?? null }).toEqual({ path, match: null });
});

test("the Claude command runs the performance orchestrator on the packaged skill", () => {
  const path = "adapters/claude/plugin/skills/perf/SKILL.md";
  const command = metadata(path);
  expect(command.agent).toBe("super-review:perf-orchestrator");
  expect(command.context).toBe("fork");
  expect(command["disable-model-invocation"]).toBe(true);
  expect(read(path)).toContain("${CLAUDE_PLUGIN_ROOT}/resources/perf-review/SKILL.md");
});

test("delivery copies are identical and only the adapters that support it carry the skill", () => {
  const names = files(skill).map(file => relative(skill, file));
  for (const packageRoot of ["adapters/claude/plugin/resources/perf-review", "adapters/codex/super-review/skills/perf-review"]) {
    expect(files(resolve(root, packageRoot)).map(file => relative(resolve(root, packageRoot), file)).sort()).toEqual([...names].sort());
    for (const name of names) expect(read(`${packageRoot}/${name}`)).toBe(read(`skills/perf-review/${name}`));
  }
  for (const role of roles) expect(read(`adapters/claude/plugin/agents/${role}.md`)).toBe(read(`adapters/claude/${role}.md`));
  expect(existsSync(resolve(root, "adapters/cursor/plugin/resources/perf-review"))).toBe(false);
  for (const role of ["perf-review", "perf-reader", "perf-challenger"]) expect(existsSync(resolve(root, `adapters/opencode/agents/${role}.md`))).toBe(true);
  expect(read("scripts/package.py")).toContain('"perf-review"');
  expect(metadata("skills/perf-review/SKILL.md").metadata.version).toBe("0.11.3");
});

test("TypeScript performance context anchors verification and decision boundaries and stays prose-clean", () => {
  const ts = flat("skills/perf-review/references/languages/typescript.md");
  for (const anchor of [
    "## Where TypeScript code states its cost",
    "## Verify in source",
    "## Questions to settle before claiming",
    "## TypeScript boundaries",
    "## Not a finding in TypeScript",
    "node_modules/",
    "package.json",
    "tsconfig.json",
    "**Finding**:",
    "**Tradeoff**:",
  ]) {
    expect(ts).toContain(anchor);
  }
  const tsNotFinding = read("skills/perf-review/references/languages/typescript.md").split("## Not a finding in TypeScript")[1] ?? "";
  expect(tsNotFinding).toMatch(/profile|benchmark/i);
  expect(ts).not.toContain("timeupdate");
  for (const file of files(resolve(skill, "references")).filter(path => path.endsWith(".md"))) {
    expect({ file: relative(root, file), hasEmDash: read(relative(root, file)).includes("—") }).toEqual({
      file: relative(root, file),
      hasEmDash: false,
    });
  }
});

test("language performance contexts anchor source verification, equivalence questions, and boundaries", () => {
  const rust = flat("skills/perf-review/references/languages/rust.md");
  for (const anchor of [
    "## Where Rust code states its cost",
    "## Verify in source",
    "## Questions to settle before claiming",
    "## Rust boundaries",
    "## Not a finding in Rust",
    "Cargo.toml",
    "Cargo.lock",
    "lib/rustlib/src/rust/library",
    "share/doc/rust/html/src",
    "rust-version",
    "**Finding**:",
    "**Tradeoff**:",
    "`unsafe`",
  ]) {
    expect(rust).toContain(anchor);
  }
  const rustNotFinding = read("skills/perf-review/references/languages/rust.md").split("## Not a finding in Rust")[1] ?? "";
  expect(rustNotFinding).toMatch(/profile|benchmark/i);
  for (const [lang, title] of [["go", "Go"], ["java", "Java"]] as const) {
    const text = flat(`skills/perf-review/references/languages/${lang}.md`);
    for (const heading of [
      `## Where ${title} code states its cost`,
      "## Verify in source",
      "## Questions to settle before claiming",
      `## ${title} boundaries`,
      `## Not a finding in ${title}`,
      "**Finding**:",
      "**Tradeoff**:",
    ]) {
      expect(text).toContain(heading);
    }
  }
  const workflow = flat("skills/perf-review/references/workflow.md");
  expect(workflow).toContain("build and dependency baseline manifests");
  expect(workflow).toContain("standard library source root");
  const allocation = flat("skills/perf-review/references/lenses/allocation.md");
  expect(allocation).toMatch(/shared\s+(?:handle|ref-?counted)|copy-on-write|\bCoW\b/i);
  const asyncLens = flat("skills/perf-review/references/lenses/async.md");
  expect(asyncLens).toMatch(/blocking pool|off the executor/i);
  expect(asyncLens).toMatch(/detached|uncoalesced/i);
  const contract = flat("skills/perf-review/references/contract.md");
  expect(contract).toMatch(/per-unit/i);
  expect(contract).toMatch(/(?:standard library|stdlib)[^.]*(?:runtime|dependency) source/i);
  const challenge = flat("skills/perf-review/references/challenge.md");
  expect(challenge).toMatch(/(?:standard library|stdlib)[^.]*dependency source/i);
});
