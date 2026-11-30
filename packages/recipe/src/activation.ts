import { createAuthorFrontendFacet } from "@forge/author";

import { recipeFrontend, recipeManifest } from "./index.js";

export const forgePackage = {
  format: "forge.package@1" as const,
  modules: [{ manifest: recipeManifest }],
  facets: [createAuthorFrontendFacet(recipeFrontend)],
};

export default forgePackage;
