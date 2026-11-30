import assert from "node:assert/strict";
import test from "node:test";

import { resolve } from "node:path";

import {
  installDistributionPackageResolution,
  resolveDistributionPackageImport,
} from "../src/node/distribution-resolution.js";

test("one Distribution resolves its internal and public package spellings", () => {
  assert.equal(
    resolveDistributionPackageImport(process.cwd(), "@forge/recipe"),
    resolve(process.cwd(), "packages/recipe/src/index.ts"),
  );
  assert.equal(
    resolveDistributionPackageImport(process.cwd(), "@forge/forge/recipe"),
    resolve(process.cwd(), "packages/recipe/src/index.ts"),
  );
  assert.equal(resolveDistributionPackageImport(process.cwd(), "example-package"), undefined);
  assert.equal(resolveDistributionPackageImport(process.cwd(), "@forge/script"), undefined);
  assert.equal(resolveDistributionPackageImport(process.cwd(), "@forge/temporal"), undefined);
});

test("an external Author Package imports the active Distribution public API", async () => {
  installDistributionPackageResolution([process.cwd()]);
  const author = await import(String("@forge/forge/author")) as { readonly sealGraphFragment?: unknown };
  const composition = await import(String("@forge/composition")) as { readonly sealVisualTrack?: unknown };
  assert.equal(typeof author.sealGraphFragment, "function");
  assert.equal(typeof composition.sealVisualTrack, "function");
});
