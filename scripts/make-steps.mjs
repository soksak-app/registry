#!/usr/bin/env node
// The steps of the Makefile that a POSIX shell ran before G210: the make of a Windows without a POSIX shell runs each recipe line
// with the command interpreter, which has neither test, touch, || nor a { } group, so the recipes run these steps with node.
//   node scripts/make-steps.mjs require <target> <name> <value> <meaning>
//     ends with status 2 and `<target> needs <name>=<<meaning>>` when <value> is empty.
//   node scripts/make-steps.mjs touch <path>
//     sets the access and modification time of <path> to now, so make takes the folder as newer than its prerequisites.
import { utimesSync } from "node:fs";

const USAGE = "usage: node scripts/make-steps.mjs require <target> <name> <value> <meaning> | touch <path>\n";
const [step, ...args] = process.argv.slice(2);

if (step === "require" && args.length === 4) {
  const [target, name, value, meaning] = args;
  if (value === "") {
    process.stderr.write(`${target} needs ${name}=<${meaning}>\n`);
    process.exit(2);
  }
} else if (step === "touch" && args.length === 1) {
  const now = new Date();
  utimesSync(args[0], now, now);
} else {
  process.stderr.write(USAGE);
  process.exit(2);
}
