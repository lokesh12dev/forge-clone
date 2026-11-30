import { createAdmissionPackageFacet } from "@forge/forge/admission";
import { createProducerPackageFacet } from "@forge/forge/producer";
import { timelineComponent, timelineManifest } from "./index.js";

export const forgePackage = {
  format: "forge.package@1" as const,
  modules: [{ manifest: timelineManifest }],
  facets: [...[timelineComponent].flatMap((component) => [createProducerPackageFacet(component), createAdmissionPackageFacet(component)])],
};
export default forgePackage;
