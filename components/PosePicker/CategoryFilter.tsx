"use client";

import { PoseCategory } from "@/lib/types";
import { categoryLabels } from "@/data/poses";

const ALL_CATEGORIES: PoseCategory[] = [
  "grounding",
  "warrior",
  "balance",
  "standing-fold",
  "hip-opener",
  "lateral",
  "twist",
];

interface Props {
  active: PoseCategory | "all";
  onChange: (cat: PoseCategory | "all") => void;
}

export function CategoryFilter({ active, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onChange("all")}
        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors duration-150 border ${
          active === "all"
            ? "bg-[#E8C4B8] border-[#D4785A] text-[#2C2825]"
            : "border-[#C4B8AC] text-[#7A7068] hover:border-[#D4785A] hover:text-[#D4785A]"
        }`}
      >
        All
      </button>
      {ALL_CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors duration-150 border ${
            active === cat
              ? "bg-[#E8C4B8] border-[#D4785A] text-[#2C2825]"
              : "border-[#C4B8AC] text-[#7A7068] hover:border-[#D4785A] hover:text-[#D4785A]"
          }`}
        >
          {categoryLabels[cat]}
        </button>
      ))}
    </div>
  );
}
