# Banana reference variant

An independent ranking variant with a banana presenter. Read `reference-banana.svml`, its SVS
recipes, and `build.svrun` together; the Run starts with no generated media satisfied.

From this directory, install the locked dependencies and check the Run:

```sh
npm ci
npx forge check build.svrun
```

The project installs `@forge/ranking` from npm. Review its Runtime Profile and
`npx forge plan build.svrun --runtime ./forge.runtime.json` before paid execution.
