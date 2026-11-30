import { createAdmissionPackageFacet } from "@forge/forge/admission";
import { createProducerPackageFacet } from "@forge/forge/producer";
import { createMarkupSurfaceFacet } from "@forge/forge/markup";
import { createStudioCompanionFacet } from "@forge/studio-companion";

import {
  captionFineComponent,
  captionFineManifest,
  captionFineModuleRef,
  decodeFineCaptionStyleSurface,
  decodeFineCaptionTrackSurface,
  captionFineMarkupSurfaces,
} from "./index.js";
import { captionFineStudioParameterCompanions, captionFineStudioTrackCompanions } from "./studio.js";

export const forgePackage = {
  format: "forge.package@1" as const,
  modules: [{
    manifest: captionFineManifest,
  }],
  facets: [
    ...[captionFineComponent].flatMap((component) => [createProducerPackageFacet(component), createAdmissionPackageFacet(component)]),
    createMarkupSurfaceFacet({
      module: captionFineModuleRef,
      declaration: captionFineMarkupSurfaces.find((item) => item.name === "style")!,
      handler: decodeFineCaptionStyleSurface,
    }),
    createMarkupSurfaceFacet({
      module: captionFineModuleRef,
      declaration: captionFineMarkupSurfaces.find((item) => item.name === "caption")!,
      handler: decodeFineCaptionTrackSurface,
    }),
    createStudioCompanionFacet({
      tracks: captionFineStudioTrackCompanions,
      parameters: captionFineStudioParameterCompanions,
    }),
  ],
};

export default forgePackage;
