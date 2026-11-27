// The check-push target runs the checks that a push needs, and the pre-push hook runs check-push on the pushed range (G106).
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// Prints the recipe of a target without running it; the recipe lines name every command the target runs.
// MAKEFLAGS and RANGE come from an outer make (the pre-push hook passes RANGE), so they are removed to print the default range.
// A make run inside another make prints its directory, so the recipe is printed without it.
function recipe(target) {
  const env = { ...process.env };
  delete env.MAKEFLAGS;
  delete env.RANGE;
  const result = spawnSync("make", ["-n", "--no-print-directory", target], { cwd: root, encoding: "utf8", env });
  assert.equal(result.status, 0, `make -n ${target} failed: ${result.stderr}`);
  return result.stdout;
}

// A published commit is kept, so the push checks its message and the checklist history it records; CI runs the tests on
// the pushed commits.
test("make check-push runs the commit message check and the checklist history check of the pushed range", () => {
  assert.deepEqual(recipe("check-push").trim().split("\n"), [
    'pnpm exec sok-check commits "origin/main..HEAD"',
    'pnpm exec sok-check docs --range "origin/main..HEAD"',
  ]);
});

test("the pre-push hook runs make check-push on the pushed range", () => {
  const hook = readFileSync(join(root, ".githooks", "pre-push"), "utf8");
  assert.match(hook, /make -C "\$root" check-push RANGE="\$base\.\.\$local_sha"/);
});

// The environment check of the installed cohort drives the published core application (G108); it gates no release, so
// make test does not run it.
test("make check-environment runs the published window-check run on the index that make build writes, outside make test", () => {
  assert.deepEqual(recipe("check-environment").trim().split("\n").slice(-1),
    [`pnpm exec sok-test-app --index "${root}/index.json" environment/cohort-upgrade.test.mjs`]);
  assert.doesNotMatch(recipe("check-environment"), /soksak-test-app/, "the bin of @soksak/window-check is sok-test-app");
  assert.doesNotMatch(recipe("test"), /environment|sok-test-app/);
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
