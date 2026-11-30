import { createAdmissionPackageFacet } from "@forge/forge/admission";
import { createProducerPackageFacet } from "@forge/forge/producer";
import { createMarkupSurfaceFacet } from "@forge/forge/markup";

import {
  decodeImageComposeSurface,
  decodeImageTransformProgramSurface,
  decodeImageTransformSurface,
  imageComposeComponent,
  imageTransformComponent,
  imageOperationsManifest,
  imageOperationsModuleRef,
  imageOperationsMarkupSurfaces,
} from "./index.js";

export const forgePackage = {
  format: "forge.package@1" as const,
  modules: [{
    manifest: imageOperationsManifest,
  }],
  facets: [
    ...[imageTransformComponent, imageComposeComponent].flatMap((component) => [createProducerPackageFacet(component), createAdmissionPackageFacet(component)]),{
    ...createMarkupSurfaceFacet({
      module: imageOperationsModuleRef,
      declaration: imageOperationsMarkupSurfaces.find((item) => item.name === "program")!,
      handler: decodeImageTransformProgramSurface,
    }),
  }, {
    ...createMarkupSurfaceFacet({
      module: imageOperationsModuleRef,
      declaration: imageOperationsMarkupSurfaces.find((item) => item.name === "transform")!,
      handler: decodeImageTransformSurface,
    }),
  }, {
    ...createMarkupSurfaceFacet({
      module: imageOperationsModuleRef,
      declaration: imageOperationsMarkupSurfaces.find((item) => item.name === "compose")!,
      handler: decodeImageComposeSurface,
    }),
  }],
};

export default forgePackage;
