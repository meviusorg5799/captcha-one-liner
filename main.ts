import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Writes the CAPTCHA one-liner to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). The entry text lives in entry.txt
// beside this script; paths resolve relative to this file.
const dir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(dir, "entry.txt"), join(outDir, "entry.txt"));
