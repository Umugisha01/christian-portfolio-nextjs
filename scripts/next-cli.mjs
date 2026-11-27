import { realpathSync } from "node:fs";
import { createRequire } from "node:module";
import process from "node:process";

process.chdir(realpathSync(process.cwd()));
createRequire(import.meta.url)("next/dist/bin/next");
