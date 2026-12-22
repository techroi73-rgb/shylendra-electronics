// Vite config. Host / port / allowed hosts are driven ONLY by .env (see .env.example):
//   PORT           – port for `vite dev` / `vite preview` (and `npm start`)
//   HOST           – bind address (default 0.0.0.0)
//   ALLOWED_HOSTS  – comma separated hostnames allowed to reach the dev/preview server,
//                    e.g. "shylendraelectronics.in,www.shylendraelectronics.in,.example.com".
//                    Use "*" (or leave empty) to allow any host.
// Production `npm start` runs the built Nitro server (no host check), but we keep the
// dev/preview settings mapped to .env so "Blocked request. This host is not allowed"
// can never be caused by code.
import { loadEnv } from "vite";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const env = { ...loadEnv(process.env.NODE_ENV || "development", process.cwd(), ""), ...process.env };

const rawHosts = (env.ALLOWED_HOSTS || "").trim();
const allowedHosts: true | string[] =
  !rawHosts || rawHosts === "*" || rawHosts.toLowerCase() === "true"
    ? true
    : rawHosts
        .split(",")
        .map((h) => h.trim())
        .filter(Boolean);

const port = env.PORT ? Number(env.PORT) : undefined;
const host = env.HOST || "0.0.0.0";

const serverOptions = {
  host,
  ...(port ? { port, strictPort: true } : {}),
  allowedHosts,
};

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    server: serverOptions,
    preview: serverOptions,
  },
});
