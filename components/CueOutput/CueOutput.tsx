"use client";

import { CueSet, Pose, Theme } from "@/lib/types";
import { PoseCueCard } from "./PoseCueCard";

interface Props {
  cueSets: CueSet[];
  poses: Pose[];
  theme: Theme;
  onRegenerate: () => void;
  isRegenerating: boolean;
}

export function CueOutput({
  cueSets,
  poses,
  theme,
  onRegenerate,
  isRegenerating,
}: Props) {
  const poseMap = new Map(poses.map((p) => [p.id, p]));

  async function handleCopyAll() {
    const text = cueSets
      .map((cs) => {
        const pose = poseMap.get(cs.poseId);
        const name = pose
          ? `${pose.englishName} (${pose.sanskritName})`
          : cs.poseId;
        return [
          `── ${name} ──`,
          "",
          "ALIGNMENT",
          cs.alignmentCues.map((c) => `• ${c}`).join("\n"),
          "",
          "INSPIRATION",
          cs.inspirationalCue,
          "",
          "BEGINNER",
          cs.beginnerVariation.cues.map((c) => `• ${c}`).join("\n"),
          cs.beginnerVariation.propSuggestion
            ? `Props: ${cs.beginnerVariation.propSuggestion}`
            : "",
          "",
          "ADVANCED",
          cs.advancedVariation.cues.map((c) => `• ${c}`).join("\n"),
        ]
          .filter((l) => l !== undefined)
          .join("\n");
      })
      .join("\n\n");

    await navigator.clipboard.writeText(text);
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="font-heading text-[28px] font-normal text-[#2C2825] leading-tight">
            Your Teaching Cues
          </h2>
          <p className="text-[13px] text-[#7A7068] mt-1">
            Theme:{" "}
            <span className="text-[#D4785A] font-medium">{theme.label}</span>
            {" · "}
            {cueSets.length} pose{cueSets.length !== 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleCopyAll}
            className="px-5 py-2 rounded-full text-[13px] font-medium border border-[#C4B8AC] text-[#7A7068] hover:border-[#D4785A] hover:text-[#D4785A] transition-colors"
          >
            Copy all
          </button>
          <button
            onClick={onRegenerate}
            disabled={isRegenerating}
            className="px-5 py-2 rounded-full text-[13px] font-medium bg-[#D4785A] text-white hover:bg-[#C06A4D] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isRegenerating ? "Regenerating…" : "Regenerate"}
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {cueSets.map((cs, i) => {
          const pose = poseMap.get(cs.poseId);
          return (
            <PoseCueCard
              key={cs.poseId}
              cueSet={cs}
              pose={pose}
              index={i}
            />
          );
        })}
      </div>
    </div>
  );
}
