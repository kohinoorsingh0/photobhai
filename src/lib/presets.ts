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

/**
 * Exam presets registry. Individual exam presets are added in subsequent steps.
 */
export const EXAM_PRESETS: Record<string, ExamPreset> = {};

export function getPresetById(id: string): ExamPreset | undefined {
  return EXAM_PRESETS[id];
}
