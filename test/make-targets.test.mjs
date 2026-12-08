// The make targets of the registry and its workflows: publish.yml publishes the index on each push to main, the release of the
// registry, after the checks of ci.yml; ci.yml runs only when publish.yml calls it or a person starts it, and no git hook runs at
// a push (G197, core docs/spec/installation.md#release-checks).
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync, utimesSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve, sep } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// Prints the recipe of a target without running it; the recipe lines name every command the target runs.
// MAKEFLAGS and RANGE may come from an outer make, so they are removed.
// A make run inside another make prints its directory, so the recipe is printed without it.
function recipe(target, options = []) {
  const env = { ...process.env };
  delete env.MAKEFLAGS;
  delete env.RANGE;
  const result = spawnSync("make", ["-n", "--no-print-directory", ...options, target], { cwd: root, encoding: "utf8", env });
  assert.equal(result.status, 0, `make -n ${target} failed: ${result.stderr}`);
  return result.stdout;
}

const workflow = (name) => readFileSync(join(root, ".github", "workflows", name), "utf8");

test("ci.yml runs only when publish.yml calls it or a person starts it, with no step that depends on the event (G197)", () => {
  const ci = workflow("ci.yml");
  assert.match(ci, /^on:\n {2}workflow_call:\n {2}workflow_dispatch:\n(?! )/m, "ci.yml must start only when publish.yml calls it or a person starts it");
  assert.doesNotMatch(ci, /github\.event/, "no step of ci.yml may depend on the event that started it");
});

test("publish.yml publishes on a push to main after the checks of ci.yml (G197)", () => {
  const publish = workflow("publish.yml");
  assert.match(publish, /^on:\n {2}push:\n {4}branches: \[main\]\n/m, "publish.yml must publish each push to main");
  assert.match(publish, /^ {2}checks:\n(?: {4}.+\n)* {4}uses: \.\/\.github\/workflows\/ci\.yml\n/m, "publish.yml must run ci.yml as its checks");
  assert.match(publish, /^ {2}publish:\n {4}needs: checks\n/m, "publish.yml must publish only after its checks pass");
});

test("no git hook runs at a push (G197)", () => {
  assert.equal(existsSync(join(root, ".githooks", "pre-push")), false, "a pre-push hook runs checks at a push");
});

// The environment check of the installed cohort drives the published core application (G108); it gates no release, so
// make test does not run it.
test("make check-environment runs the published window-check run on the index that make build writes, outside make test", () => {
  assert.deepEqual(recipe("check-environment").trim().split("\n").slice(-1),
    [`pnpm exec sok-test-app --index "${root.split(sep).join("/")}/index.json" environment/cohort-upgrade.test.mjs`]);
  assert.doesNotMatch(recipe("check-environment"), /soksak-test-app/, "the bin of @soksak/window-check is sok-test-app");
  assert.doesNotMatch(recipe("test"), /environment|sok-test-app/);
});

// A Windows without a POSIX shell runs the recipes with the command interpreter, which has no test and no { } group, so the
// recipe of check-environment runs only node and pnpm (G210). -o node_modules prints the recipe without that of its prerequisite.
test("make check-environment runs only node and pnpm, so it runs without a POSIX shell (G210)", () => {
  assert.deepEqual(recipe("check-environment", ["-o", "node_modules"]).trim().split(/\r?\n/), [
    "node scripts/check-environment.mjs index.json",
    `pnpm exec sok-test-app --index "${root.split(sep).join("/")}/index.json" environment/cohort-upgrade.test.mjs`,
  ]);
});

// The same holds for every recipe of the Makefile: each line runs a program that the development of the registry assumes (node,
// pnpm, git or the sok of SOK), with no shell syntax, so the command interpreter of Windows runs it as a POSIX shell does (G210).
test("every recipe line of the Makefile runs node, pnpm, git or $(SOK) without shell syntax (G210)", () => {
  const lines = readFileSync(join(root, "Makefile"), "utf8").split(/\r?\n/).filter((line) => line.startsWith("\t"))
    .map((line) => line.slice(1).replace(/^@/, ""));
  assert.ok(lines.length > 0, "the Makefile has no recipe line");
  const foreign = lines.filter((line) => !/^(node|pnpm|git|\$\(SOK\)) /.test(line) || /\|\||&&|[{};<>|]/.test(line));
  assert.deepEqual(foreign, []);
});

// make-steps.mjs runs the steps of the Makefile that a POSIX shell gave before G210: a required variable and the stamp of a folder.
function makeStep(...args) {
  return spawnSync(process.execPath, [join(root, "scripts", "make-steps.mjs"), ...args], { cwd: root, encoding: "utf8" });
}

test("scripts/make-steps.mjs refuses an empty required variable with its target and stamps a folder with the time now (G210)", () => {
  const empty = makeStep("require", "check-development-manifest", "INDEX", "", "registry index");
  assert.equal(empty.status, 2, empty.stderr);
  assert.equal(empty.stderr, "check-development-manifest needs INDEX=<registry index>\n");
  const given = makeStep("require", "check-development-manifest", "INDEX", "index.json", "registry index");
  assert.equal(given.status, 0, given.stderr);
  const folder = mkdtempSync(join(tmpdir(), "make-steps-"));
  try {
    utimesSync(folder, 0, 0);
    const stamped = makeStep("touch", folder);
    assert.equal(stamped.status, 0, stamped.stderr);
    assert.ok(statSync(folder).mtimeMs > 0, "the folder kept the time 0");
    const unknown = makeStep("remove", folder);
    assert.equal(unknown.status, 2);
    assert.equal(unknown.stderr, "usage: node scripts/make-steps.mjs require <target> <name> <value> <meaning> | touch <path>\n");
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
});

// The first step of make check-environment: it ends with status 2 and names the step that writes the index when the index is missing.
function checkEnvironment(index) {
  return spawnSync(process.execPath, [join(root, "scripts", "check-environment.mjs"), index], { cwd: root, encoding: "utf8" });
}

test("scripts/check-environment.mjs refuses a missing index with the make build that writes it and passes an index file (G210)", () => {
  const folder = mkdtempSync(join(tmpdir(), "check-environment-"));
  try {
    const index = join(folder, "index.json");
    const missing = checkEnvironment(index);
    assert.equal(missing.status, 2, missing.stderr);
    assert.equal(missing.stderr, "check-environment needs the index.json that make build writes\n");
    writeFileSync(index, "{}");
    const present = checkEnvironment(index);
    assert.equal(present.status, 0, present.stderr);
    assert.equal(present.stderr, "");
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
});

// A publish builds the index with the published index as --previous, so a release that the published index lists is
// carried and not downloaded again (G131). PREVIOUS= (empty) runs a first build, which reads every release.
function buildRecipe(previous) {
  const env = { ...process.env };
  delete env.MAKEFLAGS;
  const args = ["-n", "--no-print-directory", "build"];
  if (previous !== undefined) args.push(`PREVIOUS=${previous}`);
  const result = spawnSync("make", args, { cwd: root, encoding: "utf8", env });
  assert.equal(result.status, 0, `make -n build failed: ${result.stderr}`);
  return result.stdout.trim();
}

test("make build passes the published index as --previous by default", () => {
  assert.equal(buildRecipe(), "sok registry build . --previous https://soksak-app.github.io/registry/index.json");
});

test("make build with an empty PREVIOUS runs a first build without --previous", () => {
  assert.equal(buildRecipe(""), "sok registry build .");
});
