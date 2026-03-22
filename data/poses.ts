import { Pose } from "@/lib/types";

export const standingPoses: Pose[] = [
  // Grounding
  {
    id: "tadasana",
    englishName: "Mountain Pose",
    sanskritName: "Tadasana",
    category: "grounding",
    level: "beginner",
    tags: ["foundational", "standing"],
  },
  {
    id: "utkatasana",
    englishName: "Chair Pose",
    sanskritName: "Utkatasana",
    category: "grounding",
    level: "beginner",
    tags: ["standing", "strengthening"],
  },

  // Warrior family
  {
    id: "virabhadrasana-i",
    englishName: "Warrior I",
    sanskritName: "Virabhadrasana I",
    category: "warrior",
    level: "intermediate",
    tags: ["standing", "hip-opener"],
  },
  {
    id: "virabhadrasana-ii",
    englishName: "Warrior II",
    sanskritName: "Virabhadrasana II",
    category: "warrior",
    level: "beginner",
    tags: ["standing", "hip-opener"],
  },
  {
    id: "virabhadrasana-iii",
    englishName: "Warrior III",
    sanskritName: "Virabhadrasana III",
    category: "warrior",
    level: "intermediate",
    tags: ["standing", "balance"],
  },
  {
    id: "viparita-virabhadrasana",
    englishName: "Reverse Warrior",
    sanskritName: "Viparita Virabhadrasana",
    category: "warrior",
    level: "beginner",
    tags: ["standing", "lateral"],
  },

  // Balance
  {
    id: "vrksasana",
    englishName: "Tree Pose",
    sanskritName: "Vrksasana",
    category: "balance",
    level: "beginner",
    tags: ["balance", "standing"],
  },
  {
    id: "garudasana",
    englishName: "Eagle Pose",
    sanskritName: "Garudasana",
    category: "balance",
    level: "intermediate",
    tags: ["balance", "standing"],
  },
  {
    id: "natarajasana",
    englishName: "Dancer's Pose",
    sanskritName: "Natarajasana",
    category: "balance",
    level: "advanced",
    tags: ["balance", "backbend"],
  },
  {
    id: "ardha-chandrasana",
    englishName: "Half Moon Pose",
    sanskritName: "Ardha Chandrasana",
    category: "balance",
    level: "intermediate",
    tags: ["balance", "lateral"],
  },

  // Standing forward folds
  {
    id: "uttanasana",
    englishName: "Standing Forward Fold",
    sanskritName: "Uttanasana",
    category: "standing-fold",
    level: "beginner",
    tags: ["standing", "forward-fold"],
  },
  {
    id: "ardha-uttanasana",
    englishName: "Half Standing Forward Fold",
    sanskritName: "Ardha Uttanasana",
    category: "standing-fold",
    level: "beginner",
    tags: ["standing", "forward-fold"],
  },
  {
    id: "prasarita-padottanasana",
    englishName: "Wide-Legged Forward Fold",
    sanskritName: "Prasarita Padottanasana",
    category: "standing-fold",
    level: "beginner",
    tags: ["standing", "forward-fold"],
  },

  // Hip openers
  {
    id: "utthita-parsvakonasana",
    englishName: "Extended Side Angle",
    sanskritName: "Utthita Parsvakonasana",
    category: "hip-opener",
    level: "intermediate",
    tags: ["standing", "hip-opener", "lateral"],
  },
  {
    id: "utthita-trikonasana",
    englishName: "Triangle Pose",
    sanskritName: "Utthita Trikonasana",
    category: "hip-opener",
    level: "beginner",
    tags: ["standing", "hip-opener", "lateral"],
  },
  {
    id: "baddha-parsvakonasana",
    englishName: "Bound Side Angle",
    sanskritName: "Baddha Parsvakonasana",
    category: "hip-opener",
    level: "advanced",
    tags: ["standing", "hip-opener", "bind"],
  },

  // Lateral
  {
    id: "utthita-hasta-padangusthasana",
    englishName: "Extended Hand-to-Big-Toe",
    sanskritName: "Utthita Hasta Padangusthasana",
    category: "lateral",
    level: "intermediate",
    tags: ["balance", "lateral", "hamstring"],
  },
  {
    id: "parivrtta-parsvakonasana",
    englishName: "Revolved Side Angle",
    sanskritName: "Parivrtta Parsvakonasana",
    category: "twist",
    level: "intermediate",
    tags: ["standing", "twist"],
  },
  {
    id: "parivrtta-trikonasana",
    englishName: "Revolved Triangle",
    sanskritName: "Parivrtta Trikonasana",
    category: "twist",
    level: "intermediate",
    tags: ["standing", "twist"],
  },

  // Twists
  {
    id: "parivrtta-utkatasana",
    englishName: "Revolved Chair",
    sanskritName: "Parivrtta Utkatasana",
    category: "twist",
    level: "intermediate",
    tags: ["standing", "twist"],
  },

  // Advanced standing
  {
    id: "virabhadrasana-iii-bound",
    englishName: "Warrior III with Bind",
    sanskritName: "Virabhadrasana III with Bind",
    category: "warrior",
    level: "advanced",
    tags: ["balance", "bind", "standing"],
  },
  {
    id: "svarga-dvijasana",
    englishName: "Bird of Paradise",
    sanskritName: "Svarga Dvijasana",
    category: "balance",
    level: "advanced",
    tags: ["balance", "bind", "standing"],
  },
  {
    id: "parivritta-ardha-chandrasana",
    englishName: "Revolved Half Moon",
    sanskritName: "Parivrtta Ardha Chandrasana",
    category: "twist",
    level: "advanced",
    tags: ["balance", "twist", "standing"],
  },
  {
    id: "virasana",
    englishName: "Hero Pose",
    sanskritName: "Virasana",
    category: "grounding",
    level: "beginner",
    tags: ["standing", "quad-stretch"],
  },
  {
    id: "anjaneyasana",
    englishName: "Low Lunge",
    sanskritName: "Anjaneyasana",
    category: "hip-opener",
    level: "beginner",
    tags: ["standing", "hip-opener", "lunge"],
  },
  {
    id: "ashta-chandrasana",
    englishName: "High Lunge",
    sanskritName: "Ashta Chandrasana",
    category: "warrior",
    level: "beginner",
    tags: ["standing", "hip-opener", "lunge"],
  },
];

export const categoryLabels: Record<string, string> = {
  warrior: "Warrior",
  balance: "Balance",
  "standing-fold": "Forward Fold",
  "hip-opener": "Hip Opener",
  lateral: "Lateral",
  twist: "Twist",
  grounding: "Grounding",
};
