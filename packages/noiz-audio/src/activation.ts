import { createAdmissionPackageFacet } from "@forge/forge/admission";
import { createMarkupSurfaceFacet } from "@forge/forge/markup";
import { createProducerPackageFacet } from "@forge/forge/producer";
import {
  decodeNoizMusicCoverSurface,
  decodeNoizMusicSurface,
  decodeNoizSoundEffectSurface,
  decodeNoizTtsSurface,
  decodeNoizVoiceCloneSurface,
  decodeNoizVoiceDesignSurface,
  noizAudioComponent,
  noizAudioDefinition,
  noizAudioManifest,
  noizAudioMarkupSurfaces,
  noizAudioModuleRef,
} from "./index.js";

export const forgePackage = {
  format: "forge.package@1" as const,
  modules: [{ manifest: noizAudioManifest }],
  facets: [
    createProducerPackageFacet(noizAudioComponent),
    createAdmissionPackageFacet(noizAudioComponent),
    noizAudioDefinition.facet,
    createMarkupSurfaceFacet({
      module: noizAudioModuleRef,
      declaration: noizAudioMarkupSurfaces.find((item) => item.name === "sound-effect")!,
      handler: decodeNoizSoundEffectSurface,
    }),
    createMarkupSurfaceFacet({
      module: noizAudioModuleRef,
      declaration: noizAudioMarkupSurfaces.find((item) => item.name === "tts")!,
      handler: decodeNoizTtsSurface,
    }),
    createMarkupSurfaceFacet({
      module: noizAudioModuleRef,
      declaration: noizAudioMarkupSurfaces.find((item) => item.name === "voice-clone")!,
      handler: decodeNoizVoiceCloneSurface,
    }),
    createMarkupSurfaceFacet({
      module: noizAudioModuleRef,
      declaration: noizAudioMarkupSurfaces.find((item) => item.name === "voice-design")!,
      handler: decodeNoizVoiceDesignSurface,
    }),
    createMarkupSurfaceFacet({
      module: noizAudioModuleRef,
      declaration: noizAudioMarkupSurfaces.find((item) => item.name === "music")!,
      handler: decodeNoizMusicSurface,
    }),
    createMarkupSurfaceFacet({
      module: noizAudioModuleRef,
      declaration: noizAudioMarkupSurfaces.find((item) => item.name === "music-cover")!,
      handler: decodeNoizMusicCoverSurface,
    }),
  ],
};

export default forgePackage;
