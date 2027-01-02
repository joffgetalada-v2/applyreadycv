import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ReportCard } from "../components/checker/report-card";
import { analyzeResume } from "../lib/analyzer/analyzeResume";
import type { AnalysisResult } from "../lib/analyzer/types";

const resumeText = `Alex Morgan
alex@example.com
Summary
Project coordinator
Experience
- Managed 12 projects and improved reporting.
- Delivered weekly updates to 5 clients.
Skills
Excel, Jira, documentation
Education
Business administration`;

function reportText(result: AnalysisResult) {
  return renderToStaticMarkup(createElement(ReportCard, {
    mode: "general", result, copied: false, onCopy: () => {}, onStartOver: () => {},
  })).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
}

for (const jobDescription of ["", " \t\n ", undefined]) {
  test(`job match is unassessed for ${JSON.stringify(jobDescription)}`, () => {
    const result = analyzeResume({ mode: "general", resumeText, jobDescription });
    const { jobMatch, atsReadability, clarityAchievements, modeFit, completeness } = result.categories;
    assert.equal(jobMatch, null);
    assert.equal(result.roleFitCompass.targetFitLabel, "CV only");
    assert.doesNotMatch(result.roleFitCompass.nextBestAction, /pasted|job description|target role/i);
    assert.doesNotMatch(result.modeSpecificSuggestions.join(" "), /paste the target/i);
    const earned = atsReadability + clarityAchievements + modeFit + completeness;
    assert.equal(result.score, Math.round(earned * 100 / 75));
    assert.doesNotMatch(result.topFixes.join(" "), /job description|job match/i);
    const text = reportText(result);
    assert.match(text, /Job match Not assessed/);
    assert.match(text, new RegExp(earned + " of 75"));
    assert.match(text, /Fix this first: Clarity and achievements/);
    assert.doesNotMatch(text, /Fix this first: Job match/);
  });
}

test("CV-only guidance works across modes even with sparse evidence", () => {
  for (const mode of ["general", "remote", "freelance", "local"] as const) {
    const result = analyzeResume({ mode, resumeText: "Summary\nReliable professional." });
    assert.equal(result.roleFitCompass.targetFitLabel, "CV only");
    assert.match(result.roleFitCompass.nextBestAction, /project or work example/);
    assert.doesNotMatch(result.modeSpecificSuggestions.join(" "), /from the posting|paste the target/i);
  }
});

test("a long resume also skips job match and can exceed the old 85 point ceiling", () => {
  const result = analyzeResume({
    mode: "general",
    resumeText: resumeText + "\n- Created reports and reduced costs for 20 clients.\n".repeat(30),
    jobDescription: " ",
  });
  assert.equal(result.categories.jobMatch, null);
  assert.ok(result.score > 85 && result.score <= 100);
  assert.doesNotMatch(reportText(result), /Fix this first: Job match/);
});

test("a provided description with zero matches still counts and can be the first fix", () => {
  const result = analyzeResume({ mode: "general", resumeText, jobDescription: "Kubernetes" });
  assert.equal(result.categories.jobMatch, 0);
  assert.equal(result.score, 61);
  assert.match(reportText(result), /Fix this first: Job match/);
  assert.match(reportText(result), /Job match 0 \/ 25/);
});

test("a provided description retains the existing partial match score", () => {
  const result = analyzeResume({ mode: "general", resumeText, jobDescription: " Excel Kubernetes " });
  assert.equal(result.categories.jobMatch, 12);
  assert.equal(result.score, 73);
  assert.notEqual(result.roleFitCompass.targetFitLabel, "CV only");
  assert.match(reportText(result), /Job match 12 \/ 25/);
});
