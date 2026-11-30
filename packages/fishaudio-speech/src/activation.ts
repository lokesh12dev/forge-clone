import { createAdmissionPackageFacet } from "@forge/forge/admission";
import { createProducerPackageFacet } from "@forge/forge/producer";
import { createMarkupSurfaceFacet } from "@forge/forge/markup";

import {
  decodeFishAudioVoiceCloneSurface,
  decodeFishAudioVoiceDesignSurface,
  fishAudioSpeechComponent,
  fishAudioSpeechDefinition,
  fishAudioSpeechManifest,
  fishAudioSpeechMarkupSurfaces,
  fishAudioSpeechModuleRef,
} from "./index.js";

export const forgePackage = {
  format: "forge.package@1" as const,
  modules: [{ manifest: fishAudioSpeechManifest }],
  facets: [
    ...[fishAudioSpeechComponent].flatMap((component) => [createProducerPackageFacet(component), createAdmissionPackageFacet(component)]),
    fishAudioSpeechDefinition.facet,
    createMarkupSurfaceFacet({
      module: fishAudioSpeechModuleRef,
      declaration: fishAudioSpeechMarkupSurfaces.find((item) => item.name === "voiceDesign")!,
      handler: decodeFishAudioVoiceDesignSurface,
    }),
    createMarkupSurfaceFacet({
      module: fishAudioSpeechModuleRef,
      declaration: fishAudioSpeechMarkupSurfaces.find((item) => item.name === "voiceClone")!,
      handler: decodeFishAudioVoiceCloneSurface,
    }),
  ],
};

export default forgePackage;
