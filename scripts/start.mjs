// `npm start` — runs the production server built by `npm run build`.
// Host/port are controlled ONLY by .env (PORT / HOST); nothing is hard-coded.
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { loadEnv, projectRoot } from "./load-env.mjs";

loadEnv();

const entry = path.join(projectRoot, ".output", "server", "index.mjs");
if (!fs.existsSync(entry)) {
  console.error("[start] .output/server/index.mjs not found. Run `npm run build` first.");
  process.exit(1);
}

const port = process.env.PORT || process.env.NITRO_PORT;
if (!port) {
  console.error("[start] PORT is not set. Define PORT=<number> in .env (see .env.example).");
  process.exit(1);
}
const host = process.env.HOST || process.env.NITRO_HOST || "0.0.0.0";

// Nitro's node-server reads NITRO_PORT/NITRO_HOST (and PORT/HOST).
process.env.NITRO_PORT = String(port);
process.env.PORT = String(port);
process.env.NITRO_HOST = host;
process.env.HOST = host;

console.log(`[start] Shylendra Electronics listening on http://${host}:${port}`);
const child = spawn(process.execPath, [entry], {
  cwd: projectRoot,
  stdio: "inherit",
  env: process.env,
});
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => child.kill(sig));
child.on("exit", (code) => process.exit(code ?? 0));
