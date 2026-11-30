import { createMarkupSurfaceFacet } from "@forge/forge/markup";
import { createStudioCompanionFacet } from "@forge/studio-companion";

import {
  decodeScriptSurface,
  scriptManifest,
  scriptModuleRef,
  scriptMarkupSurfaces,
} from "./index.js";
import { scriptStudioTemporalDomains } from "./studio.js";

export const forgePackage = {
  format: "forge.package@1" as const,
  modules: [{ manifest: scriptManifest }],
  facets: [
    createMarkupSurfaceFacet({
      module: scriptModuleRef,
      declaration: scriptMarkupSurfaces.find((item) => item.name === "script")!,
      handler: decodeScriptSurface,
    }),
    createStudioCompanionFacet({ temporalDomains: scriptStudioTemporalDomains }),
  ],
};

export default forgePackage;
