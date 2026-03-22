export type PoseCategory =
  | "warrior"
  | "balance"
  | "standing-fold"
  | "hip-opener"
  | "lateral"
  | "twist"
  | "grounding";

export interface Pose {
  id: string;
  englishName: string;
  sanskritName: string;
  category: PoseCategory;
  level: "beginner" | "intermediate" | "advanced";
  tags?: string[];
}

export interface Theme {
  id: string;
  label: string;
  description: string;
}

export interface CueSet {
  poseId: string;
  alignmentCues: string[];
  inspirationalCue: string;
  beginnerVariation: {
    cues: string[];
    propSuggestion?: string;
  };
  advancedVariation: {
    cues: string[];
  };
}

export interface GenerateRequest {
  poses: Pose[];
  theme: Theme;
}

export interface GenerateResponse {
  cueSets: CueSet[];
}
