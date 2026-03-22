"use client";

import { useState } from "react";
import { Pose, Theme, CueSet } from "@/lib/types";
import { PosePicker } from "@/components/PosePicker/PosePicker";
import { FlowBuilder } from "@/components/FlowBuilder/FlowBuilder";
import { ThemePicker } from "@/components/ThemePicker/ThemePicker";
import { CueOutput } from "@/components/CueOutput/CueOutput";
import { LoadingCues } from "@/components/LoadingCues";

type AppStep = "build" | "generating" | "output";

export default function Home() {
  const [step, setStep] = useState<AppStep>("build");
  const [selectedPoses, setSelectedPoses] = useState<Pose[]>([]);
  const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null);
  const [cueSets, setCueSets] = useState<CueSet[]>([]);
  const [error, setError] = useState<string | null>(null);

  function handleTogglePose(pose: Pose) {
    setSelectedPoses((prev) =>
      prev.some((p) => p.id === pose.id)
        ? prev.filter((p) => p.id !== pose.id)
        : [...prev, pose]
    );
  }

  async function handleGenerate() {
    if (!selectedTheme || selectedPoses.length === 0) return;
    setError(null);
    setStep("generating");
    try {
      const res = await fetch("/api/generate-cues", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ poses: selectedPoses, theme: selectedTheme }),
      });
      if (!res.ok) throw new Error("Generation failed");
      const data = await res.json();
      setCueSets(data.cueSets);
      setStep("output");
    } catch {
      setError("Something went wrong. Please try again.");
      setStep("build");
    }
  }

  function handleStartOver() {
    setStep("build");
    setSelectedPoses([]);
    setSelectedTheme(null);
    setCueSets([]);
    setError(null);
  }

  const canGenerate = selectedPoses.length > 0 && selectedTheme !== null;

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      {/* Header */}
      <header className="px-6 py-6 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
            <circle cx="16" cy="16" r="6" fill="url(#sun-grad-h)" />
            <circle cx="16" cy="16" r="10" stroke="#D4785A" strokeWidth="0.5" strokeOpacity="0.4" />
            <circle cx="16" cy="16" r="14" stroke="#D4785A" strokeWidth="0.5" strokeOpacity="0.2" />
            <defs>
              <radialGradient id="sun-grad-h" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#F2C9A8" />
                <stop offset="100%" stopColor="#D4785A" stopOpacity="0.6" />
              </radialGradient>
            </defs>
          </svg>
          <span className="font-heading text-[22px] font-normal text-[#2C2825]">
            YogaCues
          </span>
        </div>
        {step !== "build" && (
          <button
            onClick={handleStartOver}
            className="text-xs text-[#C4B8AC] hover:text-[#D4785A] transition-colors"
          >
            Start over
          </button>
        )}
      </header>

      {/* Hero — only shown on initial load */}
      {step === "build" && selectedPoses.length === 0 && (
        <div className="flex flex-col items-center text-center px-6 pt-6 pb-14">
          <svg viewBox="0 0 120 120" fill="none" className="w-24 h-24 mb-6 opacity-80">
            <circle cx="60" cy="60" r="22" fill="url(#hero-sun)" />
            <circle cx="60" cy="60" r="36" stroke="#D4785A" strokeWidth="0.75" strokeOpacity="0.3" />
            <circle cx="60" cy="60" r="50" stroke="#D4785A" strokeWidth="0.5" strokeOpacity="0.15" />
            <defs>
              <radialGradient id="hero-sun" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FAD4B0" />
                <stop offset="100%" stopColor="#D4785A" stopOpacity="0.5" />
              </radialGradient>
            </defs>
          </svg>
          <h1 className="font-heading text-[48px] sm:text-[56px] font-light text-[#2C2825] leading-[1.1] mb-4">
            Build your flow.
            <br />
            Find your cues.
          </h1>
          <p className="text-[16px] text-[#7A7068] leading-relaxed max-w-md">
            Select your standing poses, arrange the sequence, choose a class
            theme, and generate refined teaching cues in one click.
          </p>
        </div>
      )}

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        {step === "generating" && <LoadingCues />}

        {step === "output" && selectedTheme && (
          <CueOutput
            cueSets={cueSets}
            poses={selectedPoses}
            theme={selectedTheme}
            onRegenerate={handleGenerate}
            isRegenerating={false}
          />
        )}

        {step === "build" && (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              <PosePicker
                selectedPoses={selectedPoses}
                onToggle={handleTogglePose}
              />
              <div className="lg:sticky lg:top-6 lg:self-start">
                <FlowBuilder
                  poses={selectedPoses}
                  onChange={setSelectedPoses}
                  onClearAll={() => setSelectedPoses([])}
                />
              </div>
            </div>

            {selectedPoses.length > 0 && (
              <div className="mt-12 pt-12 border-t border-[#EDE8E3]">
                <ThemePicker
                  selected={selectedTheme}
                  onSelect={setSelectedTheme}
                />
              </div>
            )}

            {selectedPoses.length > 0 && (
              <div className="mt-10 flex flex-col items-center gap-3">
                {error && (
                  <p className="text-sm text-[#D4785A]">{error}</p>
                )}
                <button
                  onClick={handleGenerate}
                  disabled={!canGenerate}
                  className="px-10 py-4 rounded-full text-[15px] font-medium bg-[#D4785A] text-white hover:bg-[#C06A4D] disabled:bg-[#E8DDD5] disabled:text-[#C4B8AC] disabled:cursor-not-allowed transition-colors duration-200 shadow-[0_2px_12px_rgba(212,120,90,0.2)]"
                >
                  {canGenerate ? "Generate Cues" : "Choose a theme to continue"}
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
