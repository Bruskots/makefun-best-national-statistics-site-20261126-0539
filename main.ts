// Nusantara Stats — entry program for the make.fun bounty
// best-national-statistics-site-20261126-0539.
//
// What it does: copies the static site in app/ and the real screenshots in
// screenshots/ into the output directory, then writes dossier.json with
// buildDossier from the kit's vendor library. No network, no install, only
// the Node standard library. Run it twice and the bytes are identical.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output; with no
// variable set it writes to /output, the grader's directory.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");

const appDir = join(repoRoot, "app");
const shotsDir = join(repoRoot, "screenshots");

if (!existsSync(appDir)) throw new Error("main.ts: app/ is missing from the repository");
if (!existsSync(shotsDir)) throw new Error("main.ts: screenshots/ is missing from the repository");

// Start from a clean output directory so a stale file can never leak in.
// Never remove outputDir itself: in the grader it is a mount point, and
// removing a mount point fails with EBUSY ("Device or resource busy").
// Empty its contents instead, then it is safe to write into it.
mkdirSync(outputDir, { recursive: true });
for (const entry of readdirSync(outputDir)) {
  rmSync(join(outputDir, entry), { recursive: true, force: true });
}

cpSync(appDir, join(outputDir, "app"), { recursive: true });
cpSync(shotsDir, join(outputDir, "screenshots"), { recursive: true });

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
if (dossier.length > 1572864) {
  throw new Error(`main.ts: dossier.json is ${dossier.length} bytes, over the 1.5 MiB gate cap`);
}
writeFileSync(join(outputDir, "dossier.json"), dossier);

console.log(`Nusantara Stats: wrote ${outputDir}/dossier.json (${dossier.length} bytes)`);
