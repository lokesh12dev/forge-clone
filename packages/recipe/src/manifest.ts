import type { ModuleManifest, TypeRef } from "@forge/protocol";

export const recipeModuleRef = { name: "@forge/recipe", version: "1" } as const;
export const recipeType = { module: recipeModuleRef, name: "Recipe" } satisfies TypeRef;
export const recipeFrontendId = "@forge/recipe@1";

export const recipeManifest: ModuleManifest = {
  format: "forge.module@1",
  name: recipeModuleRef.name,
  version: recipeModuleRef.version,
  dependencies: [],
  types: [{
    name: recipeType.name,
  }],
  capabilities: [],
  producers: [],
};
