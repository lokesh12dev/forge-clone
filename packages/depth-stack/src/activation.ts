import { createAdmissionPackageFacet } from "@forge/forge/admission";
import { createProducerPackageFacet } from "@forge/forge/producer";
import { createMarkupSurfaceFacet } from "@forge/forge/markup";
import { createStudioTrackCompanionFacet } from "@forge/studio-companion";

import {
  decodeDepthStackLabelSurface,
  decodeDepthStackSurface,
  depthStackComponent,
  depthStackManifest,
  depthStackModuleRef,
  depthStackMarkupSurfaces,
} from "./index.js";
import { depthStackStudioTrackCompanions } from "./studio.js";

export const forgePackage = {
  format: "forge.package@1" as const,
  modules: [{
    manifest: depthStackManifest,
  }],
  facets: [
    ...[depthStackComponent].flatMap((component) => [createProducerPackageFacet(component), createAdmissionPackageFacet(component)]),
    createMarkupSurfaceFacet({
      module: depthStackModuleRef,
    declaration: depthStackMarkupSurfaces.find((item) => item.name === "label")!,
      handler: decodeDepthStackLabelSurface,
    }),
    createMarkupSurfaceFacet({
      module: depthStackModuleRef,
    declaration: depthStackMarkupSurfaces.find((item) => item.name === "track")!,
      handler: decodeDepthStackSurface,
    }),
    createStudioTrackCompanionFacet(depthStackStudioTrackCompanions),
  ],
};

export default forgePackage;
