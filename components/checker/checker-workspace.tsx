"use client";

import { startTransition, useCallback, useEffect, useState } from "react";
import { ResumeChecker, type CheckerInputSnapshot } from "./resume-checker";
import { RoleFitCompassPanel } from "./role-fit-compass-panel";
import {
  DEFAULT_ANALYSIS_MODE,
  resolveAnalysisMode,
} from "@/lib/analyzer/modes";
import type {
  AnalysisMode,
  AnalysisResult,
  RoleFitCompass,
} from "@/lib/analyzer/types";

const initialSnapshot: CheckerInputSnapshot = {
  hasResumeText: false,
  hasJobDescription: false,
  isExtracting: false,
  fileName: "",
};

export function CheckerWorkspace({
  initialMode = DEFAULT_ANALYSIS_MODE,
  compactMobile = false,
}: {
  initialMode?: AnalysisMode;
  compactMobile?: boolean;
} = {}) {
  const [mode, setMode] = useState<AnalysisMode>(initialMode);
  const [snapshot, setSnapshot] = useState<CheckerInputSnapshot>(initialSnapshot);
  const [compass, setCompass] = useState<RoleFitCompass | null>(null);

  useEffect(() => {
    const modeParam = new URLSearchParams(window.location.search).get("mode");
    // A ?mode= query param (e.g. deep links from CTAs) wins; otherwise keep the
    // mode the host page opened in (initialMode), so an embedded checker on a
    // landing page defaults to that page's application mode.
    const nextMode = modeParam ? resolveAnalysisMode(modeParam) : initialMode;

    startTransition(() => {
      setMode(nextMode);
    });
  }, [initialMode]);

  const handleAnalysisResultChange = useCallback((result: AnalysisResult | null) => {
    setCompass(result?.roleFitCompass ?? null);
  }, []);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(720px,1fr)_370px]">
      <ResumeChecker
        compactMobile={compactMobile}
        mode={mode}
        onModeChange={setMode}
        onInputSnapshotChange={setSnapshot}
        onAnalysisResultChange={handleAnalysisResultChange}
      />
      <RoleFitCompassPanel
        mode={mode}
        compass={compass}
        hasResumeText={snapshot.hasResumeText}
        hasJobDescription={snapshot.hasJobDescription}
        isExtracting={snapshot.isExtracting}
        fileName={snapshot.fileName}
      />
    </div>
  );
}
