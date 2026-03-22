"use client";

import { Pose } from "@/lib/types";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface Props {
  pose: Pose;
  index: number;
  onRemove: (id: string) => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  isFirst?: boolean;
  isLast?: boolean;
}

export function FlowCard({
  pose,
  index,
  onRemove,
  onMoveUp,
  onMoveDown,
  isFirst,
  isLast,
}: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: pose.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-3 bg-white border border-[#EDE8E3] rounded-xl px-4 py-3 group"
    >
      {/* Drag handle */}
      <button
        {...attributes}
        {...listeners}
        className="touch-none text-[#C4B8AC] hover:text-[#D4785A] transition-colors cursor-grab active:cursor-grabbing flex-shrink-0 hidden sm:flex flex-col gap-0.5"
        aria-label="Drag to reorder"
      >
        <span className="block w-3.5 h-px bg-current" />
        <span className="block w-3.5 h-px bg-current" />
        <span className="block w-3.5 h-px bg-current" />
      </button>

      {/* Left accent bar + number */}
      <span className="font-heading text-[22px] font-light text-[#C4B8AC] leading-none w-6 flex-shrink-0 select-none">
        {index + 1}
      </span>

      {/* Pose info */}
      <div className="flex-1 min-w-0">
        <p className="text-[14px] font-medium text-[#2C2825] truncate">
          {pose.englishName}
        </p>
        <p className="text-[11px] text-[#7A7068] italic font-light truncate">
          {pose.sanskritName}
        </p>
      </div>

      {/* Mobile reorder arrows */}
      <div className="flex flex-col gap-0.5 sm:hidden">
        <button
          onClick={onMoveUp}
          disabled={isFirst}
          className="text-[#C4B8AC] hover:text-[#D4785A] disabled:opacity-30 transition-colors"
          aria-label="Move up"
        >
          <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
            <path d="M8 11V5M5 8l3-3 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          onClick={onMoveDown}
          disabled={isLast}
          className="text-[#C4B8AC] hover:text-[#D4785A] disabled:opacity-30 transition-colors"
          aria-label="Move down"
        >
          <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
            <path d="M8 5v6M5 8l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Remove */}
      <button
        onClick={() => onRemove(pose.id)}
        className="text-[#C4B8AC] hover:text-[#D4785A] transition-colors flex-shrink-0 ml-1"
        aria-label={`Remove ${pose.englishName}`}
      >
        <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
          <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
