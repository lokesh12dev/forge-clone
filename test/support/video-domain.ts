import { blobManifest } from "@forge/blob";
import { compositionComponent, compositionManifest } from "@forge/composition";
import { mediaComponent, mediaManifest } from "@forge/media";
import { narrativeManifest } from "@forge/narrative";
import { narrativeTemporalManifest } from "@forge/narrative-temporal";
import { timelineManifest } from "@forge/timeline";
import { spatialComponent, spatialManifest } from "@forge/spatial";
import { speechAlignmentManifest } from "@forge/narrative-speech-alignment";
import { speechEvidenceManifest } from "@forge/speech-evidence";
import { recipeManifest } from "@forge/recipe";
import { temporalManifest } from "@forge/temporal";

/** Shared test fixture only; production packages import only the contracts they use. */
export const videoContractManifests = [
  blobManifest,
  narrativeManifest,
  narrativeTemporalManifest,
  mediaManifest,
  speechAlignmentManifest,
  speechEvidenceManifest,
  recipeManifest,
  timelineManifest,
  spatialManifest,
  temporalManifest,
  compositionManifest,
] as const;

export { compositionComponent, mediaComponent, spatialComponent };
