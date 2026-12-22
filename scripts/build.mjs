// `npm run build` — builds a self-hosted Node server bundle (.output/server/index.mjs).
// The Nitro preset comes from .env (NITRO_PRESET), defaulting to "node-server" so that
// `npm start` can run the result. (Vercel builds set NITRO_PRESET=vercel via vercel.json.)
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";
import { loadEnv, projectRoot } from "./load-env.mjs";

loadEnv();
if (!process.env.NITRO_PRESET) process.env.NITRO_PRESET = "node-server";

const require = createRequire(import.meta.url);
const viteBin = path.join(path.dirname(require.resolve("vite/package.json")), "bin", "vite.js");
const extra = process.argv.slice(2);

console.log(`[build] NITRO_PRESET=${process.env.NITRO_PRESET}`);
const result = spawnSync(process.execPath, [viteBin, "build", ...extra], {
  cwd: projectRoot,
  stdio: "inherit",
  env: process.env,
});
process.exit(result.status ?? 1);
