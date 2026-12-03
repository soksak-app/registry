import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { offeredPlugins } from "../scripts/check-installs.mjs";

// The range rule of the test admits a core equal to the range without its caret, as the ranges of the index name one core.
const contains = (range, core) => range === `^${core}`;

function plugin(id, ...versions) {
  return { id, versions: versions.map(([version, soksak]) => ({ version, engines: { soksak } })) };
}

test("the install check offers each plugin that has an unrevoked version whose range contains the core, in id order", () => {
  const index = {
    plugins: [
      plugin("zeta", ["0.0.1", "^0.0.64"]),
      plugin("alpha", ["0.0.1", "^0.0.63"], ["0.0.2", "^0.0.64"]),
      plugin("old", ["0.0.1", "^0.0.63"]),
      plugin("withdrawn", ["0.0.1", "^0.0.64"]),
    ],
    revoked: { plugins: [{ id: "withdrawn", version: "0.0.1", reason: "test" }], sidecars: [] },
  };
  assert.deepEqual(offeredPlugins(index, "0.0.64", contains), ["alpha", "zeta"]);
});

test("the publication and the pull request check install every offered plugin with the sok of the core release", () => {
  for (const workflow of ["validate.yml", "publish.yml"]) {
    const text = readFileSync(new URL(`../.github/workflows/${workflow}`, import.meta.url), "utf8");
    assert.match(
      text,
      /scripts\/check-installs\.mjs --index \S+ --sok "\$RUNNER_TEMP\/sok" --core "\$\{CORE_RELEASE#v\}" --releases https:\/\/github\.com\/soksak-app\/core\/releases\/download/,
      `${workflow} runs no install check with the sok of the core release`,
    );
  }
});
