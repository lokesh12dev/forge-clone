import { blobManifest } from "./index.js";

export const forgePackage = {
  format: "forge.package@1" as const,
  modules: [{ manifest: blobManifest }],
};

export default forgePackage;
