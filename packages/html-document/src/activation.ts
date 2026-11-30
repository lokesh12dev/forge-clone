import { createMarkupSurfaceFacet } from "@forge/forge/markup";
import { createProducerPackageFacet } from "@forge/forge/producer";
import { createAdmissionPackageFacet } from "@forge/forge/admission";
import { htmlDocumentManifest, htmlDocumentModuleRef, htmlDocumentMarkupSurfaces } from "./manifest.js";
import { htmlDocumentComponent } from "./component.js";
import { decodeHtmlDocumentSurface } from "./surface.js";

export const forgePackage = {
  format: "forge.package@1" as const,
  modules: [{ manifest: htmlDocumentManifest }],
  facets: [
    createMarkupSurfaceFacet({ module: htmlDocumentModuleRef, declaration: htmlDocumentMarkupSurfaces[0], handler: decodeHtmlDocumentSurface }),
    createProducerPackageFacet(htmlDocumentComponent),
    createAdmissionPackageFacet(htmlDocumentComponent),
  ],
};
export default forgePackage;
