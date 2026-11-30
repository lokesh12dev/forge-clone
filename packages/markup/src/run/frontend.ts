import type { RunFrontend } from "@forge/run";
import { decodeSourceText } from "@forge/source";

import { parseRunDocument } from "./syntax.js";

export const runMarkupFrontendId = "@forge/markup/run@1";

export const runMarkupFrontend: RunFrontend = {
  id: runMarkupFrontendId,
  discover(source) {
    const document = parseRunDocument(source.name, decodeSourceText(source));
    return { author: document.author, imports: document.imports };
  },
  decode(source) {
    return { document: parseRunDocument(source.name, decodeSourceText(source)) };
  },
};
