#!/usr/bin/env node
// Checks that the newest listed core installs every plugin that the index offers it (docs/features.md G165). The sok of that core
// runs `sok plugin install <id>` from the index in a new configuration directory for each plugin with an unrevoked version whose
// engines.soksak contains the core, so the check reads each plugin.json with the manifest reader of that core, as an application
// of that core does, and installs the plugin dependencies and sidecars of the selected version with it. The manifest check of the
// plugin API (check-plugin-manifests.mjs) reads the JS reader only, and the sok of a core reads plugin.json with its own reader.
// The ranges are read with the range rule of the newest listed core, from its plugin API release file, as check-listed-cores.mjs
// reads them.
//   node scripts/check-installs.mjs --index <registry index file> --sok <sok of the newest listed core> --core <its version>
//     --releases <release download address of core>
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { newestListedCore, releaseSdkLoader } from "./check-listed-cores.mjs";

/** The ids of the plugins that have an unrevoked version whose engines.soksak contains core, in id order. */
export function offeredPlugins(index, core, contains) {
  const revoked = new Set(index.revoked.plugins.map((entry) => `${entry.id}@${entry.version}`));
  return index.plugins
    .filter((plugin) => plugin.versions.some((version) => !revoked.has(`${plugin.id}@${version.version}`) && contains(version.engines.soksak, core)))
    .map((plugin) => plugin.id)
    .toSorted();
}

/** Installs each offered plugin with sok in a new configuration directory and returns the error of each failed installation. */
export function installErrors(indexFile, sok, core, ids) {
  const errors = [];
  for (const id of ids) {
    const config = mkdtempSync(join(tmpdir(), "registry-install-"));
    try {
      const run = (...args) => execFileSync(sok, ["--config-dir", config, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
      run("registry", "use", indexFile);
      run("plugin", "install", id);
      console.log(`core ${core} installs plugin ${id}`);
    } catch (error) {
      // The error text of sok is its standard error; a run that wrote none reports the error of the process.
      const text = String(error.stderr ?? "").trim() || error.message;
      errors.push(`core ${core}: plugin ${id}: ${text}`);
    } finally {
      rmSync(config, { recursive: true, force: true });
    }
  }
  return errors;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({ options: { index: { type: "string" }, sok: { type: "string" }, core: { type: "string" }, releases: { type: "string" } } });
  if (!values.index || !values.sok || !values.core || !values.releases) {
    console.error("usage: node scripts/check-installs.mjs --index <registry index file> --sok <sok> --core <version> --releases <release download address of core>");
    process.exit(2);
  }
  const indexFile = resolve(values.index);
  const index = JSON.parse(readFileSync(indexFile, "utf8"));
  const newest = newestListedCore(index);
  if (values.core !== newest) {
    console.error(`the sok of core ${values.core} is not the sok of the newest listed core ${newest}`);
    process.exit(1);
  }
  const out = mkdtempSync(join(tmpdir(), "soksak-registry-core-sdks-"));
  let ids;
  try {
    ids = offeredPlugins(index, newest, (await releaseSdkLoader(values.releases, out)(newest)).rangeContains);
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
  const errors = installErrors(indexFile, resolve(values.sok), newest, ids);
  if (errors.length) {
    console.error(errors.join("\n"));
    console.error(`${errors.length} of ${ids.length} plugins that the index offers core ${newest} do not install`);
    process.exit(1);
  }
  console.log(`Install check passed: core ${newest} installs the ${ids.length} plugins that the index offers it`);
}
