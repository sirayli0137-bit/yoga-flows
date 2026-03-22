"use client";

import { Theme } from "@/lib/types";
import { themes } from "@/data/themes";

interface Props {
  selected: Theme | null;
  onSelect: (theme: Theme) => void;
}

export function ThemePicker({ selected, onSelect }: Props) {
  return (
    <div className="flex flex-col gap-5">
      <h2 className="font-heading text-[28px] font-normal text-[#2C2825] leading-tight">
        Choose a Theme
      </h2>
      <div className="flex flex-wrap gap-2.5">
        {themes.map((theme) => {
          const isSelected = selected?.id === theme.id;
          return (
            <button
              key={theme.id}
              onClick={() => onSelect(theme)}
              title={theme.description}
              className={`px-5 py-2.5 rounded-full text-[14px] font-medium transition-all duration-150 ${
                isSelected
                  ? "bg-[#D4785A] text-white border border-transparent shadow-[0_1px_6px_rgba(212,120,90,0.25)]"
                  : "border border-[#C4B8AC] text-[#7A7068] hover:border-[#D4785A] hover:text-[#D4785A] hover:bg-[#F0ECE8]"
              }`}
            >
              {theme.label}
            </button>
          );
        })}
      </div>
      {selected && (
        <p className="text-[13px] text-[#7A7068] italic leading-relaxed">
          {selected.description}
        </p>
      )}
    </div>
  );
}
