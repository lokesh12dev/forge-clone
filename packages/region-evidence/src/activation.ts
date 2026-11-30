import { createAdmissionPackageFacet } from "@forge/forge/admission";
import { createProducerPackageFacet } from "@forge/forge/producer";
import { createMarkupSurfaceFacet } from "@forge/forge/markup";

import {
  decodeRegionEvidenceSurface,
  regionEvidenceComponent,
  regionEvidenceManifest,
  regionEvidenceMarkupSurface,
  regionEvidenceModuleRef,
} from "./index.js";

export const forgePackage = {
  format: "forge.package@1" as const,
  modules: [{ manifest: regionEvidenceManifest }],
  facets: [
    ...[regionEvidenceComponent].flatMap((component) => [createProducerPackageFacet(component), createAdmissionPackageFacet(component)]),createMarkupSurfaceFacet({
    module: regionEvidenceModuleRef,
    declaration: regionEvidenceMarkupSurface,
    handler: decodeRegionEvidenceSurface,
  })],
};
export default forgePackage;
