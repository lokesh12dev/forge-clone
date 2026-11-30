import { createAdmissionPackageFacet } from "@forge/admission";
import { createProducerPackageFacet } from "@forge/producer";
import { createAuthorFrontendFacet } from "@forge/author";
import { createMarkupSurfaceFacet } from "@forge/markup";

import {
  decodeTextRenderSurface,
  decodeTextValueSurface,
  textComponent,
  textManifest,
  textModuleRef,
  textRecipeFrontend,
  textMarkupSurfaces,
} from "./index.js";

export const forgePackage = {
  format: "forge.package@1" as const,
  modules: [{ manifest: textManifest }],
  facets: [
    ...[textComponent].flatMap((component) => [createProducerPackageFacet(component), createAdmissionPackageFacet(component)]),
    createAuthorFrontendFacet(textRecipeFrontend),
    createMarkupSurfaceFacet({
      module: textModuleRef,
    declaration: textMarkupSurfaces.find((item) => item.name === "value")!,
      handler: decodeTextValueSurface,
    }),
    createMarkupSurfaceFacet({
      module: textModuleRef,
    declaration: textMarkupSurfaces.find((item) => item.name === "render")!,
      handler: decodeTextRenderSurface,
    }),
  ],
};

export default forgePackage;
