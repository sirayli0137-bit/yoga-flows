"use client";

import { CueSet, Pose } from "@/lib/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface Props {
  cueSet: CueSet;
  pose: Pose | undefined;
  index: number;
}

export function PoseCueCard({ cueSet, pose, index }: Props) {
  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 border-t-2 border-[#E8C4B8] shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
      {/* Pose header */}
      <div className="flex items-baseline gap-2.5 mb-6">
        <span className="font-heading text-[36px] font-light text-[#E8C4B8] leading-none select-none">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <h3 className="font-heading text-[22px] font-normal text-[#2C2825] leading-tight">
            {pose?.englishName ?? cueSet.poseId}
          </h3>
          {pose?.sanskritName && (
            <p className="text-[13px] text-[#7A7068] italic font-light">
              {pose.sanskritName}
            </p>
          )}
        </div>
      </div>

      {/* Alignment cues */}
      <div className="mb-5">
        <p className="text-[10px] font-medium uppercase tracking-widest text-[#D4785A] mb-3">
          Alignment
        </p>
        <ul className="flex flex-col gap-2">
          {cueSet.alignmentCues.map((cue, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span
                className="mt-[7px] flex-shrink-0 w-1.5 h-1.5 rounded-sm bg-[#D4785A]"
                aria-hidden="true"
              />
              <span className="text-[15px] text-[#2C2825] leading-relaxed">
                {cue}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Inspirational cue */}
      <div className="mb-5 pl-4 border-l-[3px] border-[#E8C4B8]">
        <p className="text-[10px] font-medium uppercase tracking-widest text-[#C6CFC0] mb-2">
          Inspiration
        </p>
        <p className="text-[15px] text-[#7A7068] leading-[1.75] italic">
          {cueSet.inspirationalCue}
        </p>
      </div>

      {/* Beginner / Advanced accordion */}
      <Accordion className="w-full">
        <AccordionItem value="beginner" className="border-none">
          <AccordionTrigger className="text-[11px] font-medium uppercase tracking-widest text-[#C4B8AC] hover:text-[#D4785A] hover:no-underline py-2 [&>svg]:text-[#C4B8AC]">
            Beginner Version
          </AccordionTrigger>
          <AccordionContent>
            <div className="bg-[#F9F6F2] rounded-xl p-4 mt-1">
              {cueSet.beginnerVariation.propSuggestion && (
                <p className="text-[12px] text-[#7A7068] mb-2.5 font-medium">
                  Props: {cueSet.beginnerVariation.propSuggestion}
                </p>
              )}
              <ul className="flex flex-col gap-2">
                {cueSet.beginnerVariation.cues.map((cue, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      className="mt-[7px] flex-shrink-0 w-1.5 h-1.5 rounded-sm bg-[#C4B8AC]"
                      aria-hidden="true"
                    />
                    <span className="text-[14px] text-[#7A7068] leading-relaxed">
                      {cue}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="advanced" className="border-none">
          <AccordionTrigger className="text-[11px] font-medium uppercase tracking-widest text-[#C4B8AC] hover:text-[#D4785A] hover:no-underline py-2 [&>svg]:text-[#C4B8AC]">
            Advanced Version
          </AccordionTrigger>
          <AccordionContent>
            <div className="bg-[#F9F6F2] rounded-xl p-4 mt-1">
              <ul className="flex flex-col gap-2">
                {cueSet.advancedVariation.cues.map((cue, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      className="mt-[7px] flex-shrink-0 w-1.5 h-1.5 rounded-sm bg-[#C4B8AC]"
                      aria-hidden="true"
                    />
                    <span className="text-[14px] text-[#7A7068] leading-relaxed">
                      {cue}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
