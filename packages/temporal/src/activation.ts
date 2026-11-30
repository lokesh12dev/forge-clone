import { createAdmissionPackageFacet } from "@forge/forge/admission";
import { createProducerPackageFacet } from "@forge/forge/producer";
import { temporalManifest } from "./index.js";
import { temporalComponent } from "./component.js";
import { createStudioCompanionFacet } from "@forge/studio-companion";
import { commonTemporalStudioRelations } from "./studio.js";

export const forgePackage = {
  format: "forge.package@1" as const,
  modules: [{ manifest: temporalManifest }],
  facets: [
    ...[temporalComponent].flatMap((component) => [createProducerPackageFacet(component), createAdmissionPackageFacet(component)]),
    createStudioCompanionFacet({ temporalRelations: commonTemporalStudioRelations }),
  ],
};
export default forgePackage;
