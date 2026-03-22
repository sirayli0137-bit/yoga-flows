import { Pose, Theme, CueSet } from "./types";

export const SYSTEM_PROMPT = `You are a senior yoga teacher with deep expertise in alignment-based yoga in the tradition of B.K.S. Iyengar. Your teaching cues are grounded in the anatomical precision and clarity found in "Light on Yoga." You generate concise, refined, practical teaching cues that a yoga teacher can use verbatim while instructing a class.

Your cues follow these non-negotiable rules:
- Alignment cues use active imperative voice: "Root," "Press," "Lengthen," "Draw," "Soften"
- Each alignment cue is a single instruction — never two instructions joined with "and"
- Maximum 15 words per alignment bullet
- No "Try to..." or "Attempt to..." — state the action directly
- No filler adjectives like "beautifully" or "gently" unless they add meaning
- Inspirational cues are grounded in a physical sensation — not vague affirmations
- Do not repeat the same cue phrase or verb more than once in any single pose
- Do not repeat the same phrase across different poses in the sequence
- Beginner variations offer genuine modifications (props, setup, reduced range), not just watered-down main cues
- Advanced variations deepen awareness or internal action, not just add complexity`;

export function buildCuePrompt(poses: Pose[], theme: Theme): string {
  const poseList = poses
    .map((p, i) => `${i + 1}. ${p.englishName} (${p.sanskritName})`)
    .join("\n");

  return `Generate teaching cues for the following standing yoga sequence. The class theme is: **${theme.label}** — ${theme.description}.

SEQUENCE:
${poseList}

For each pose, return a JSON object with exactly this structure:
{
  "poseId": "<pose id string>",
  "alignmentCues": ["<cue 1>", "<cue 2>", "<cue 3>", "<cue 4>"],
  "inspirationalCue": "<1–2 sentences anchored to the theme '${theme.label}'>",
  "beginnerVariation": {
    "cues": ["<modification 1>", "<modification 2>"],
    "propSuggestion": "<optional prop note>"
  },
  "advancedVariation": {
    "cues": ["<deepening cue 1>", "<deepening cue 2>"]
  }
}

Return a JSON array of these objects, one per pose in sequence order. Use the pose IDs exactly as listed below:
${poses.map((p) => `- "${p.id}" → ${p.englishName}`).join("\n")}

The inspirational cue for each pose must reflect the theme "${theme.label}" through the specific physical experience of that pose. Make the connection tangible, not abstract.

Return ONLY valid JSON — no markdown fences, no extra text, no explanation.`;
}

export function parseCueSets(raw: string): CueSet[] {
  const cleaned = raw.trim().replace(/^```json\n?/, "").replace(/\n?```$/, "");
  return JSON.parse(cleaned) as CueSet[];
}
