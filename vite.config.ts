import { defineConfig, lazyPlugins } from "vite-plus";
import monkey from "vite-plugin-monkey";
import packageJson from "./package.json" with { type: "json" };

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {},
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
  plugins: [
    lazyPlugins(() => [
      monkey({
        entry: "src/index.ts",
        userscript: {
          name: "Faster AtCoder Problems",
          version: packageJson.version,
          match: ["https://kenkoooo.com/atcoder/*"],
          updateURL:
            "https://raw.githubusercontent.com/sevenc-nanashi/faster-atcoder-problems/built/faster-atcoder-problems.user.js",
          "inject-into": "page",
          "run-at": "document-start",
          sandbox: "raw",
        },
      }),
    ]),
  ],
});
