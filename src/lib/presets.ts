export type ToolCategory =
  | "ssc"
  | "railway"
  | "banking"
  | "teaching"
  | "state-police"
  | "state-psc"
  | "defence"
  | "entrance"
  | "utility"
  | "calculator";

export type ToolKind =
  | "signature"
  | "photo"
  | "photo-signature"
  | "compress"
  | "pdf"
  | "background"
  | "name-date"
  | "calculator";

export type PresetImageFormat = "image/jpeg" | "image/png";

export type PresetBackground = "white" | "light" | "original";

export interface SpecConflictVariant {
  label: string;
  value: string;
}

export interface SpecConflict {
  field: string;
  summary: string;
  variants: SpecConflictVariant[];
}

export interface ExamPreset {
  id: string;
  slug: string;
  label: string;
  examName: string;
  examBody: string;
  category: ToolCategory;
  kind: ToolKind;
  widthPx: number;
  heightPx: number;
  aspectRatio: number;
  lockAspectRatio: boolean;
  minKb: number;
  maxKb: number;
  targetKb: number;
  format: PresetImageFormat;
  background: PresetBackground;
  dpi?: number;
  lastChecked: string;
  sourceUrl: string;
  conflict?: SpecConflict;
  notes?: string;
}

export const EXAM_PRESETS: Record<string, ExamPreset> = {
  "ssc-signature": {
    id: "ssc-signature",
    slug: "/ssc-signature-resizer",
    label: "SSC Signature",
    examName: "SSC CGL, CHSL, MTS, GD",
    examBody: "SSC",
    category: "ssc",
    kind: "signature",
    widthPx: 140,
    heightPx: 60,
    aspectRatio: 140 / 60,
    lockAspectRatio: true,
    minKb: 10,
    maxKb: 20,
    targetKb: 15,
    format: "image/jpeg",
    background: "white",
    lastChecked: "2026-12-03",
    sourceUrl: "https://ssc.gov.in",
    conflict: {
      field: "Physical dimensions in notice text",
      summary:
        "SSC notices generally ask for a horizontal signature of 10–20 KB in JPEG/JPG, with 140 × 60 px (approx. 4.0 cm × 2.0 cm) used widely; some recent ssc.gov.in notifications mention 6.0 cm × 2.0 cm.",
      variants: [
        { label: "Standard pixel preset", value: "140 × 60 px (approx. 4.0 × 2.0 cm), 10–20 KB JPG" },
        { label: "Select OTR / new notices", value: "6.0 × 2.0 cm box, 10–20 KB JPG" },
      ],
    },
    notes: "SSC forms capture the candidate photograph live via webcam/phone camera; only the signature file is uploaded.",
  },
};

export function getPresetById(id: string): ExamPreset | undefined {
  return EXAM_PRESETS[id];
}
