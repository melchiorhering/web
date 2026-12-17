import { defineConfig } from "cf/config";

export default defineConfig((ctx) => ({
  worker: {
    name: ctx.mode === "preview" ? "astro-medusa-starter-preview" : "astro-medusa-starter",
    compatibilityDate: "2026-09-23",
    compatibilityFlags: ["global_fetch_strictly_public", "nodejs_compat"],
    observability: { enabled: true },
  },
}));
