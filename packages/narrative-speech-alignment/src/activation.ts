import { createAdmissionPackageFacet } from "@forge/forge/admission";
import { createProducerPackageFacet } from "@forge/forge/producer";
import { speechAlignmentComponent, speechAlignmentManifest } from "./index.js";

export const forgePackage = {
  format: "forge.package@1" as const,
  modules: [{ manifest: speechAlignmentManifest }],
  facets: [...[speechAlignmentComponent].flatMap((component) => [createProducerPackageFacet(component), createAdmissionPackageFacet(component)])],
};
export default forgePackage;
