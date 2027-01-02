import assert from "node:assert/strict";
import test from "node:test";
import { analyzeResume } from "../lib/analyzer/analyzeResume";

const keywords = "kubernetes docker terraform ansible prometheus grafana python ruby linux azure jenkins mongodb redis postgres kafka nginx elasticsearch react angular typescript".split(" ");

for (const [matches, expected] of [[12, 16], [13, 17], [20, 25]]) {
  test(`score all ${matches} matching keywords out of 20 while displaying 12`, () => {
    const result = analyzeResume({
      mode: "general",
      resumeText: keywords.slice(0, matches).join(" "),
      jobDescription: keywords.join(" "),
    });
    assert.equal(result.categories.jobMatch, expected);
    assert.equal(result.matchedKeywords.length, 12);
    assert.equal(result.missingKeywords.length, 20 - matches);
  });
}
