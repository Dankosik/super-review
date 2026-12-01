import { expect, test } from "bun:test";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { tmpdir } from "node:os";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";

const root = resolve(import.meta.dir, "..");
const plugin = join(root, "adapters/antigravity/plugin");
function files(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry =>
    entry.isDirectory() ? files(join(directory, entry.name)) : [join(directory, entry.name)]
  ).sort();
}
function python(args: string[]): string {
  const result = spawnSync("python3", args, { cwd: root, encoding: "utf8" });
  if (result.status !== 0) throw new Error(result.stderr || result.error?.message || result.stdout);
  return result.stdout;
}

// Delivery contracts only: no model behavior is inferred from these checks.
test("Antigravity archive preserves the complete plugin and relocatable resources", () => {
  const version = JSON.parse(readFileSync(join(root, "package.json"), "utf8")).version;
  const name = `super-review-${version}-antigravity.zip`;
  python(["scripts/package.py"]);
  const archive = join(root, "dist", name);
  const checksum = createHash("sha256").update(readFileSync(archive)).digest("hex");
  const receipt = JSON.parse(readFileSync(join(root, "dist/manifest.json"), "utf8"));
  expect(receipt.assets.find((asset: { name: string }) => asset.name === name)?.sha256).toBe(checksum);
  expect(readFileSync(join(root, "dist/SHA256SUMS"), "utf8")).toContain(`${checksum}  ${name}\n`);
  const scratch = mkdtempSync(join(tmpdir(), "super review antigravity "));
  try {
    python(["-c", "import sys,zipfile; zipfile.ZipFile(sys.argv[1]).extractall(sys.argv[2])", archive, scratch]);
    const installed = join(scratch, "super-review");
    const names = files(plugin).map(file => relative(plugin, file));
    expect(files(installed).map(file => relative(installed, file))).toEqual(names);
    for (const path of names) expect(readFileSync(join(installed, path))).toEqual(readFileSync(join(plugin, path)));
    for (const name of ["super-review", "defect-review", "test-review", "perf-review", "sql-review", "clickhouse-review", "design-review"]) {
      const entry = join(installed, "skills", name, "SKILL.md");
      const links = [...readFileSync(entry, "utf8").matchAll(/\]\(([^)]+)\)/g)]
        .map(match => resolve(dirname(entry), match[1]));
      expect(links).toEqual([
        join(installed, "resources", name, "SKILL.md"),
        join(installed, "resources", name, "references/harnesses/antigravity.md"),
      ]);
      for (const link of links) expect(existsSync(link)).toBe(true);
    }
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}, 20000);

test("all seven review skills enforce a pre-dispatch budget and local absolute-path reads in Antigravity", () => {
  for (const name of ["super-review", "defect-review", "test-review", "perf-review", "sql-review", "clickhouse-review", "design-review"]) {
    const workflow = readFileSync(join(root, "skills", name, "references/workflow.md"), "utf8").replace(/\s+/g, " ");
    const antigravity = readFileSync(join(root, "skills", name, "references/harnesses/antigravity.md"), "utf8").replace(/\s+/g, " ");
    expect({ skill: name, hasPreDispatchBudget: /pre-dispatch budget/i.test(workflow) }).toEqual({ skill: name, hasPreDispatchBudget: true });
    expect({ skill: name, waitsWithoutPreReading: /wait for .*results rather than (?:pre-)?reading all scoped/i.test(workflow) || /wait for specialist results, reading specific declarations on demand/i.test(workflow) }).toEqual({ skill: name, waitsWithoutPreReading: true });
    expect({ skill: name, passesLocalPaths: antigravity.includes("On a local working tree, pass absolute paths so children read") }).toEqual({ skill: name, passesLocalPaths: true });
  }
});

test("all seven Antigravity adapters default workers to Neon Medium, honor reasoning overrides, and isolate headless agy self-delegation", () => {
  for (const name of ["super-review", "defect-review", "test-review", "perf-review", "sql-review", "clickhouse-review", "design-review"]) {
    const raw = readFileSync(join(root, "skills", name, "references/harnesses/antigravity.md"), "utf8");
    const flat = raw.replace(/\s+/g, " ");
    expect({ skill: name, hasEmDash: raw.includes("—") }).toEqual({ skill: name, hasEmDash: false });
    expect({ skill: name, namesToolAllowlist: raw.includes("view_file") || raw.includes("grep_search") }).toEqual({ skill: name, namesToolAllowlist: false });
    for (const phrase of [
      "gemini-4-neon-medium",
      "gemini-4-neon-<effort>",
      "--model gemini-4-neon --effort <effort>",
      "never combining an effort-suffixed slug with a conflicting `--effort`",
      "--output-format stream-json",
      "--disable-slash-commands",
      "--settings <file>",
      "write_file(*)",
      "command(*)",
      "Never pass `--mode plan`, `--dangerously-skip-permissions`, or `\"toolPermission\": \"strict\"`",
      "init.model",
      "Orchestrator (Neon/Carbon/Argon)",
      "send_message",
    ]) {
      expect({ skill: name, phrase, found: flat.includes(phrase) }).toEqual({ skill: name, phrase, found: true });
    }
  }
  const inputs = JSON.parse(readFileSync(join(root, "evals/antigravity/inputs.json"), "utf8")) as Array<{ id: string }>;
  const cases = JSON.parse(readFileSync(join(root, "evals/antigravity/cases.json"), "utf8")) as Array<{ id: string }>;
  expect(inputs.map(item => item.id)).toEqual(cases.map(item => item.id));
});
