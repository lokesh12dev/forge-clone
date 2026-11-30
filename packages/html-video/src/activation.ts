import { createMarkupSurfaceFacet } from "@forge/forge/markup";
import {
  decodeHtmlVideoSurface, htmlVideoManifest,
  htmlVideoModuleRef,
  htmlVideoMarkupSurfaces,
} from "./index.js";

export const forgePackage = {
  format: "forge.package@1" as const,
  modules: [{ manifest: htmlVideoManifest }],
  facets: [createMarkupSurfaceFacet({
    module: htmlVideoModuleRef,
    declaration: htmlVideoMarkupSurfaces.find((item) => item.name === "video")!,
    handler: decodeHtmlVideoSurface,
  })],
};
export default forgePackage;
