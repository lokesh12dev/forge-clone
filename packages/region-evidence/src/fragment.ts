import { sealGraphFragment } from "@forge/forge/author";
import { spatialTypes } from "@forge/spatial";
import { recipeType } from "@forge/forge/recipe";
import { timelineTypes } from "@forge/timeline";

import { regionEvidenceProducers, regionEvidenceTypes } from "./manifest.js";

const input = (name: string) => ({ kind: "fragment-input" as const, name });

export const regionEvidenceFragment = sealGraphFragment({
  inputs: [
    { name: "within", type: spatialTypes.frame },
    { name: "timeline", type: timelineTypes.timeline },
    { name: "recipe", type: recipeType },
  ],
  operations: [{ id: "resolve", producer: regionEvidenceProducers.resolve, inputs: {
    within: input("within"), timeline: input("timeline"), recipe: input("recipe"),
  }, result: { kind: "output", name: "evidence" } }],
  exports: [{ name: "evidence", type: regionEvidenceTypes.evidence, root: { kind: "fragment-operation", operation: "resolve" } }],
});
