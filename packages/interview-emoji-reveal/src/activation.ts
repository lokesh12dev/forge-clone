import { createMarkupSurfaceFacet } from "@forge/forge/markup";
import { createAdmissionPackageFacet } from "@forge/forge/admission";
import { createProducerPackageFacet } from "@forge/forge/producer";

import { emojiRevealComponent, emojiRevealManifest, emojiRevealMarkupSurfaces, emojiRevealModuleRef } from "./index.js";
import { decodeEmojiRevealStyleSurface, decodeEmojiRevealTrackSurface } from "./surface.js";

export const forgePackage = {
  format: "forge.package@1" as const,
  modules: [{ manifest: emojiRevealManifest }],
  facets: [
    createProducerPackageFacet(emojiRevealComponent),
    createAdmissionPackageFacet(emojiRevealComponent),
    createMarkupSurfaceFacet({ module: emojiRevealModuleRef, declaration: emojiRevealMarkupSurfaces.find((item) => item.name === "style")!, handler: decodeEmojiRevealStyleSurface }),
    createMarkupSurfaceFacet({ module: emojiRevealModuleRef, declaration: emojiRevealMarkupSurfaces.find((item) => item.name === "emojiReveal")!, handler: decodeEmojiRevealTrackSurface }),
  ],
};
export default forgePackage;
