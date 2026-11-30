import { createMarkupSurfaceFacet } from "@forge/forge/markup";
import { createAdmissionPackageFacet } from "@forge/forge/admission";
import { createProducerPackageFacet } from "@forge/forge/producer";
import { bachComponent, bachDefinition, bachManifest, bachModuleRef, bachMarkupSurfaces } from "./index.js";
import { decodeBachFrameVideoSurface, decodeBachReferenceVideoSurface, decodeBachTextVideoSurface } from "./surface.js";

export const forgePackage = {
  format: "forge.package@1" as const,
  modules: [{ manifest: bachManifest }],
  facets: [
    createProducerPackageFacet(bachComponent),
    createAdmissionPackageFacet(bachComponent),
    bachDefinition.facet,
    createMarkupSurfaceFacet({
      module: bachModuleRef,
      declaration: bachMarkupSurfaces.find((item) => item.name === "text-video")!,
      handler: decodeBachTextVideoSurface,
    }),
    createMarkupSurfaceFacet({
      module: bachModuleRef,
      declaration: bachMarkupSurfaces.find((item) => item.name === "frame-video")!,
      handler: decodeBachFrameVideoSurface,
    }),
    createMarkupSurfaceFacet({
      module: bachModuleRef,
      declaration: bachMarkupSurfaces.find((item) => item.name === "reference-video")!,
      handler: decodeBachReferenceVideoSurface,
    }),
  ],
};
export default forgePackage;
