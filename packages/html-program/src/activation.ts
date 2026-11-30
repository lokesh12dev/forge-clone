import { createAdmissionPackageFacet } from "@forge/forge/admission";
import { createProducerPackageFacet } from "@forge/forge/producer";
import { htmlProgramComponent, htmlProgramManifest } from "./index.js";

export const forgePackage = {
  format: "forge.package@1" as const,
  modules: [{ manifest: htmlProgramManifest }],
  facets: [...[htmlProgramComponent].flatMap((component) => [createProducerPackageFacet(component), createAdmissionPackageFacet(component)])],
};
export default forgePackage;
