#!/usr/bin/env node
// The first step of `make check-environment` (G108): the environment check runs on the index that `make build` writes, so a missing
// index ends the target with status 2 before the window-check run starts. It is a node script and not a recipe line, because the
// make of a Windows without a POSIX shell runs the recipes with the command interpreter, which has no test and no { } group (G210).
//   node scripts/check-environment.mjs <index>
import { existsSync } from "node:fs";

const [index] = process.argv.slice(2);
if (!index) {
  process.stderr.write("usage: node scripts/check-environment.mjs <index>\n");
  process.exit(2);
}
if (!existsSync(index)) {
  process.stderr.write("check-environment needs the index.json that make build writes\n");
  process.exit(2);
}
