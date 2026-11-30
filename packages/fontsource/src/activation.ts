import { createMarkupSurfaceFacet } from "@forge/forge/markup";
import { createStudioCompanionFacet } from "@forge/studio-companion";
import {
  decodeFontsourceFaceSurface,
  fontsourceManifest,
  fontsourceMarkupSurfaces,
  fontsourceModuleRef,
  fontsourceStudioParameterCompanions,
} from "./index.js";

export default {
  format: "forge.package@1" as const,
  modules: [{ manifest: fontsourceManifest }],
  facets: [
    createMarkupSurfaceFacet({
      module: fontsourceModuleRef,
      declaration: fontsourceMarkupSurfaces[0]!,
      handler: decodeFontsourceFaceSurface,
    }),
    createStudioCompanionFacet({ parameters: fontsourceStudioParameterCompanions }),
  ],
};
