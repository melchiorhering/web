import { defineConfig } from "vite-plus";

// Astro owns the application build; this config is for Vite+ tooling only.
export default defineConfig({
  fmt: {
    printWidth: 100,
    tabWidth: 2,
    semi: true,
    singleQuote: false,
    trailingComma: "all",
    ignorePatterns: [
      "dist/**",
      "node_modules/**",
      ".astro/**",
      ".cloudflare/**",
      ".agents/**",
      ".cursor/**",
      ".github/**",
      ".vscode/**",
      ".zed/**",
    ],
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
});
