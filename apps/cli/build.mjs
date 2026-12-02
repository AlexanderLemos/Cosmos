// Bundle the CLI into one ESM file. Some dependencies are CommonJS and call `require`, which
// ESM lacks, so the banner provides one.
import { build } from "esbuild";

await build({
  entryPoints: ["src/main.ts"],
  bundle: true,
  platform: "node",
  target: "node22",
  format: "esm",
  outfile: "dist/cosmos.mjs",
  banner: {
    js: '#!/usr/bin/env node\nimport { createRequire as __cr } from "node:module";\nconst require = __cr(import.meta.url);',
  },
});
