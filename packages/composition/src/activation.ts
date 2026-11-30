import { createAdmissionPackageFacet } from "@forge/forge/admission";
import { compositionComponent, compositionManifest } from "./index.js";
export const forgePackage = {
  format: "forge.package@1" as const,
  modules: [{ manifest: compositionManifest }],
  facets: [createAdmissionPackageFacet(compositionComponent)],
};
export default forgePackage;
