"use client";

import { Pose } from "@/lib/types";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { FlowCard } from "./FlowCard";

interface Props {
  poses: Pose[];
  onChange: (poses: Pose[]) => void;
  onClearAll: () => void;
}

export function FlowBuilder({ poses, onChange, onClearAll }: Props) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = poses.findIndex((p) => p.id === active.id);
      const newIndex = poses.findIndex((p) => p.id === over.id);
      onChange(arrayMove(poses, oldIndex, newIndex));
    }
  }

  function handleRemove(id: string) {
    onChange(poses.filter((p) => p.id !== id));
  }

  function handleMoveUp(index: number) {
    if (index === 0) return;
    onChange(arrayMove(poses, index, index - 1));
  }

  function handleMoveDown(index: number) {
    if (index === poses.length - 1) return;
    onChange(arrayMove(poses, index, index + 1));
  }

  return (
    <div className="flex flex-col gap-5 h-full">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-[28px] font-normal text-[#2C2825] leading-tight">
          Your Flow
        </h2>
        {poses.length > 0 && (
          <button
            onClick={onClearAll}
            className="text-xs text-[#C4B8AC] hover:text-[#D4785A] transition-colors"
          >
            Clear all
          </button>
        )}
      </div>

      {poses.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center py-16 gap-4">
          {/* Mountain line decoration */}
          <svg
            viewBox="0 0 200 60"
            fill="none"
            className="w-48 opacity-30"
          >
            <path
              d="M10 50 L70 15 L100 30 L130 8 L160 25 L190 50"
              stroke="#C4B8AC"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className="text-[14px] text-[#7A7068] text-center">
            Select poses to build your flow
          </p>
        </div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={poses.map((p) => p.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="flex flex-col gap-2">
              {poses.map((pose, index) => (
                <FlowCard
                  key={pose.id}
                  pose={pose}
                  index={index}
                  onRemove={handleRemove}
                  onMoveUp={() => handleMoveUp(index)}
                  onMoveDown={() => handleMoveDown(index)}
                  isFirst={index === 0}
                  isLast={index === poses.length - 1}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
}
