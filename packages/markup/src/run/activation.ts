import { createRunFrontendFacet } from "@forge/run";

import { runMarkupFrontend } from "./index.js";

export const forgePackage = {
  format: "forge.package@1" as const,
  facets: [createRunFrontendFacet(runMarkupFrontend)],
};

export default forgePackage;
