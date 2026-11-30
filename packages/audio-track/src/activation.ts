import { createAdmissionPackageFacet } from "@forge/forge/admission";
import { createProducerPackageFacet } from "@forge/forge/producer";
import { createMarkupSurfaceFacet } from "@forge/forge/markup";
import { createStudioCompanionFacet } from "@forge/studio-companion";
import {
  audioTrackComponent,
  audioTrackManifest,
  audioTrackModuleRef,
  decodeAudioTrackSurface,
  decodeAudioSourceTimeSurface,
  audioTrackMarkupSurfaces,
} from "./index.js";
import { audioTrackStudioParameterCompanions, audioTrackStudioTrackCompanions } from "./studio.js";

export const forgePackage = {
  format: "forge.package@1" as const,
  modules: [{ manifest: audioTrackManifest }],
  facets: [
    ...[audioTrackComponent].flatMap((component) => [createProducerPackageFacet(component), createAdmissionPackageFacet(component)]),
    createMarkupSurfaceFacet({
      module: audioTrackModuleRef,
      declaration: audioTrackMarkupSurfaces.find((item) => item.name === "track")!,
      handler: decodeAudioTrackSurface,
    }),
    createMarkupSurfaceFacet({
      module: audioTrackModuleRef,
      declaration: audioTrackMarkupSurfaces.find((item) => item.name === "source-time")!,
      handler: decodeAudioSourceTimeSurface,
    }),
    createStudioCompanionFacet({
      tracks: audioTrackStudioTrackCompanions,
      parameters: audioTrackStudioParameterCompanions,
    }),
  ],
};
export default forgePackage;
