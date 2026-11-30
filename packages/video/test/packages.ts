import artifact from "../../blob/src/activation.js";
import captionFine from "../../caption-fine/src/activation.js";
import caption from "../../caption/src/activation.js";
import composition from "../../composition/src/activation.js";
import film from "../../film/src/activation.js";
import fontsource from "../../fontsource/src/activation.js";
import generation from "../../generation/src/activation.js";
import renderHTML from "../../html-video/src/activation.js";
import htmlProgram from "../../html-program/src/activation.js";
import mediaOperations from "../../media-operations/src/activation.js";
import mediaTrack from "../../visual-track/src/activation.js";
import media from "../../media/src/activation.js";
import narrative from "../../narrative/src/activation.js";
import narrativeCaption from "../../narrative-caption/src/activation.js";
import narrativeTemporal from "../../narrative-temporal/src/activation.js";
import text from "../../text/src/activation.js";
import runMarkup from "../../markup/src/run/activation.js";
import script from "../../script/src/activation.js";
import seedance from "../../seedance/src/activation.js";
import speechAlignment from "../../narrative-speech-alignment/src/activation.js";
import timelineAuthor from "../../timeline-author/src/activation.js";
import speechEvidence from "../../speech-evidence/src/activation.js";
import timeline from "../../timeline/src/activation.js";
import spatial from "../../spatial/src/activation.js";
import temporal from "../../temporal/src/activation.js";
import svs from "../../recipe/src/activation.js";
import textFine from "../../text-fine/src/activation.js";
import whisperX from "../../whisperx/src/activation.js";
import type { PackageContribution } from "@forge/loader";

const bind = (specifier: string, contribution: PackageContribution) => ({
  specifier,
  contribution,
});

/** Test-only explicit environment; the production Video application starts with no author packages. */
export const videoTestPackages = [
  bind("@forge/blob", artifact),
  bind("@forge/narrative", narrative),
  bind("@forge/narrative-caption", narrativeCaption),
  bind("@forge/narrative-temporal", narrativeTemporal),
  bind("@forge/media", media),
  bind("@forge/speech-evidence", speechEvidence),
  bind("@forge/timeline", timeline),
  bind("@forge/composition", composition),
  bind("@forge/recipe", svs),
  bind("@forge/script", script),
  bind("@forge/fontsource", fontsource),
  bind("@forge/text", text),
  bind("@forge/generation", generation),
  bind("@forge/seedance", seedance),
  bind("@forge/caption", caption),
  bind("@forge/caption-fine", captionFine),
  bind("@forge/narrative-speech-alignment", speechAlignment),
  bind("@forge/timeline-author", timelineAuthor),
  bind("@forge/whisperx", whisperX),
  bind("@forge/spatial", spatial),
  bind("@forge/temporal", temporal),
  bind("@forge/visual-track", mediaTrack),
  bind("@forge/text-fine", textFine),
  bind("@forge/film", film),
  bind("@forge/html-program", htmlProgram),
  bind("@forge/media-operations", mediaOperations),
  bind("@forge/html-video", renderHTML),
  bind("@forge/markup", runMarkup),
] as const;
