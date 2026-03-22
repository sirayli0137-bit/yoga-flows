"use client";

import { Pose } from "@/lib/types";
import { categoryLabels } from "@/data/poses";

interface Props {
  pose: Pose;
  selected: boolean;
  onToggle: (pose: Pose) => void;
}

export function PoseCard({ pose, selected, onToggle }: Props) {
  return (
    <button
      onClick={() => onToggle(pose)}
      className={`relative text-left w-full p-4 rounded-2xl border transition-all duration-150 group ${
        selected
          ? "border-[#D4785A] bg-[#FDF6F3] shadow-[0_1px_4px_rgba(212,120,90,0.12)]"
          : "border-[#EDE8E3] bg-white hover:border-[#D4785A]/40 hover:shadow-[0_1px_4px_rgba(0,0,0,0.04)]"
      }`}
    >
      {selected && (
        <span className="absolute top-3 right-3 w-4 h-4 flex items-center justify-center">
          <svg
            viewBox="0 0 16 16"
            fill="none"
            className="w-4 h-4 text-[#D4785A]"
          >
            <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M5 8l2 2 4-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
      <p className="font-medium text-[15px] text-[#2C2825] leading-snug pr-6">
        {pose.englishName}
      </p>
      <p className="text-[12px] text-[#7A7068] italic font-light mt-0.5">
        {pose.sanskritName}
      </p>
      <span className="inline-block mt-2.5 text-[10px] font-medium uppercase tracking-wide text-[#7A7068] bg-[#F0ECE8] rounded-full px-2 py-0.5">
        {categoryLabels[pose.category]}
      </span>
    </button>
  );
}
