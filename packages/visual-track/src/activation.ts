import { createAdmissionPackageFacet } from "@forge/forge/admission";
import { createProducerPackageFacet } from "@forge/forge/producer";
import { createMarkupSurfaceFacet } from "@forge/forge/markup";
import { createStudioCompanionFacet } from "@forge/studio-companion";
import {
  decodeVisualTrackSurface,
  decodeVisualMotionSurface,
  decodeVisualSourceTimeSurface,
  visualTrackComponent,
  visualTrackManifest,
  visualTrackModuleRef,
  visualTrackMarkupSurfaces,
} from "./index.js";
import { visualTrackStudioParameterCompanions, visualTrackStudioTrackCompanions } from "./studio.js";

export const forgePackage = {
  format: "forge.package@1" as const,
  modules: [{ manifest: visualTrackManifest }],
  facets: [
    ...[visualTrackComponent].flatMap((component) => [createProducerPackageFacet(component), createAdmissionPackageFacet(component)]),
    createMarkupSurfaceFacet({
      module: visualTrackModuleRef,
      declaration: visualTrackMarkupSurfaces.find((item) => item.name === "track")!,
      handler: decodeVisualTrackSurface,
    }),
    createMarkupSurfaceFacet({
      module: visualTrackModuleRef,
      declaration: visualTrackMarkupSurfaces.find((item) => item.name === "motion")!,
      handler: decodeVisualMotionSurface,
    }),
    createMarkupSurfaceFacet({
      module: visualTrackModuleRef,
      declaration: visualTrackMarkupSurfaces.find((item) => item.name === "source-time")!,
      handler: decodeVisualSourceTimeSurface,
    }),
    createStudioCompanionFacet({
      tracks: visualTrackStudioTrackCompanions,
      parameters: visualTrackStudioParameterCompanions,
    }),
  ],
};
export default forgePackage;
