"use client";

import { useState } from "react";
import { Pose, PoseCategory } from "@/lib/types";
import { standingPoses } from "@/data/poses";
import { CategoryFilter } from "./CategoryFilter";
import { PoseCard } from "./PoseCard";

interface Props {
  selectedPoses: Pose[];
  onToggle: (pose: Pose) => void;
}

export function PosePicker({ selectedPoses, onToggle }: Props) {
  const [activeCategory, setActiveCategory] = useState<PoseCategory | "all">(
    "all"
  );

  const filtered =
    activeCategory === "all"
      ? standingPoses
      : standingPoses.filter((p) => p.category === activeCategory);

  const selectedIds = new Set(selectedPoses.map((p) => p.id));

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-[28px] font-normal text-[#2C2825] leading-tight">
          Pick Your Poses
        </h2>
        {selectedPoses.length > 0 && (
          <span className="text-xs text-[#7A7068] font-medium">
            {selectedPoses.length} selected
          </span>
        )}
      </div>
      <CategoryFilter active={activeCategory} onChange={setActiveCategory} />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-3">
        {filtered.map((pose) => (
          <PoseCard
            key={pose.id}
            pose={pose}
            selected={selectedIds.has(pose.id)}
            onToggle={onToggle}
          />
        ))}
      </div>
    </div>
  );
}
