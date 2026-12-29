#!/usr/bin/env node
// The program of the package's commands: node dashboards-js/bin/dashboards.js <command>. It runs the command line,
// writes what the command returns and sets the exit code. It does not end the process itself, so that what it writes
// reaches a pipe whole.
import { run } from "../src/cli/run.js";

const outcome = run(process.argv.slice(2));
process.stdout.write(outcome.out);
process.stderr.write(outcome.err);
process.exitCode = outcome.code;
