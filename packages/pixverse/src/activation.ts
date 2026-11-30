import { createMarkupSurfaceFacet } from "@forge/forge/markup";
import { createAdmissionPackageFacet } from "@forge/forge/admission";
import { createProducerPackageFacet } from "@forge/forge/producer";
import {
  pixverseComponent, pixverseDefinition, pixverseManifest, pixverseModuleRef, pixverseMarkupSurfaces,
} from "./index.js";
import { decodePixverseReferenceVideoSurface, decodePixverseVideoSurface } from "./surface.js";
export const forgePackage = { format: "forge.package@1" as const, modules: [{ manifest: pixverseManifest }], facets: [
  createProducerPackageFacet(pixverseComponent),
  createAdmissionPackageFacet(pixverseComponent),
  pixverseDefinition.facet,
  createMarkupSurfaceFacet({ module: pixverseModuleRef,
    declaration: pixverseMarkupSurfaces.find((item) => item.name === "video")!, handler: decodePixverseVideoSurface }),
  createMarkupSurfaceFacet({ module: pixverseModuleRef,
    declaration: pixverseMarkupSurfaces.find((item) => item.name === "reference-video")!, handler: decodePixverseReferenceVideoSurface }),
] };
export default forgePackage;
