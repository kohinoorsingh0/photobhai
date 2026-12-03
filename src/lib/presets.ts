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
  minWidthPx?: number;
  minHeightPx?: number;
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
  "rrb-signature": {
    id: "rrb-signature",
    slug: "/rrb-signature-resizer",
    label: "RRB Signature",
    examName: "RRB NTPC, Group D, ALP, Technician",
    examBody: "RRB",
    category: "railway",
    kind: "signature",
    widthPx: 280,
    heightPx: 120,
    minWidthPx: 140,
    minHeightPx: 60,
    aspectRatio: 140 / 60,
    lockAspectRatio: true,
    minKb: 30,
    maxKb: 49,
    targetKb: 40,
    format: "image/jpeg",
    background: "white",
    lastChecked: "2026-12-03",
    sourceUrl: "https://www.rrbapply.gov.in",
    notes:
      "RRB CEN 06/2026 and 07/2026 capture your photograph live inside the portal; only your scanned signature (30–49 KB, minimum 140×60 px) is uploaded.",
  },
  "bihar-police-photo": {
    id: "bihar-police-photo",
    slug: "/bihar-police-photo-signature-resizer",
    label: "Bihar Police Photo",
    examName: "Bihar Police Constable (CSBC)",
    examBody: "Bihar Police (CSBC)",
    category: "state-police",
    kind: "photo",
    widthPx: 276,
    heightPx: 354,
    aspectRatio: 276 / 354,
    lockAspectRatio: true,
    minKb: 15,
    maxKb: 25,
    targetKb: 20,
    format: "image/jpeg",
    background: "white",
    lastChecked: "2026-12-03",
    sourceUrl: "https://csbc.bihar.gov.in",
    conflict: {
      field: "Photo pixel dimensions",
      summary:
        "CSBC Bihar Police notifications strictly enforce 15–25 KB JPG size, while third-party sites list different pixel dimensions (413×531, 276×354, or 200×230). Apne notification mein diye pixels hi use karo, ye page KB target pehle set karta hai, pixels notification se verify karo.",
      variants: [
        { label: "3.5 × 4.5 cm @ 200 DPI (default)", value: "276 × 354 px, 15–25 KB JPG" },
        { label: "3.5 × 4.5 cm @ 300 DPI", value: "413 × 531 px, 15–25 KB JPG" },
        { label: "Compact portal preset", value: "200 × 230 px, 15–25 KB JPG" },
      ],
    },
  },
  "bihar-police-en-sig": {
    id: "bihar-police-en-sig",
    slug: "/bihar-police-photo-signature-resizer",
    label: "Bihar Police English Signature",
    examName: "Bihar Police Constable (CSBC)",
    examBody: "Bihar Police (CSBC)",
    category: "state-police",
    kind: "signature",
    widthPx: 280,
    heightPx: 120,
    aspectRatio: 280 / 120,
    lockAspectRatio: true,
    minKb: 15,
    maxKb: 25,
    targetKb: 20,
    format: "image/jpeg",
    background: "white",
    lastChecked: "2026-12-03",
    sourceUrl: "https://csbc.bihar.gov.in",
  },
  "bihar-police-hi-sig": {
    id: "bihar-police-hi-sig",
    slug: "/bihar-police-photo-signature-resizer",
    label: "Bihar Police Hindi Signature",
    examName: "Bihar Police Constable (CSBC)",
    examBody: "Bihar Police (CSBC)",
    category: "state-police",
    kind: "signature",
    widthPx: 280,
    heightPx: 120,
    aspectRatio: 280 / 120,
    lockAspectRatio: true,
    minKb: 15,
    maxKb: 25,
    targetKb: 20,
    format: "image/jpeg",
    background: "white",
    lastChecked: "2026-12-03",
    sourceUrl: "https://csbc.bihar.gov.in",
  },
  "passport-photo-35x45": {
    id: "passport-photo-35x45",
    slug: "/passport-size-photo-maker",
    label: "Passport Photo (35×45 mm)",
    examName: "Indian Passport & Exam Forms (35×45 mm)",
    examBody: "Passport Seva / Exam Portals",
    category: "utility",
    kind: "photo",
    widthPx: 413,
    heightPx: 531,
    aspectRatio: 413 / 531,
    lockAspectRatio: true,
    minKb: 20,
    maxKb: 200,
    targetKb: 100,
    format: "image/jpeg",
    background: "white",
    dpi: 300,
    lastChecked: "2026-12-03",
    sourceUrl: "https://www.passportindia.gov.in",
    conflict: {
      field: "Print 300 DPI vs portal upload pixels",
      summary:
        "35 × 45 mm equals 413 × 531 px at 300 DPI for crisp studio printing, while some Passport Seva digital uploads ask for 630 × 810 px (10–250 KB) and exam portals often cap file size at 20–50 KB.",
      variants: [
        { label: "35 × 45 mm @ 300 DPI print standard", value: "413 × 531 px, JPG, white background" },
        { label: "Passport Seva digital upload note", value: "630 × 810 px (same 35:45 ratio), 10–250 KB" },
      ],
    },
  },
  "compress-20kb": {
    id: "compress-20kb",
    slug: "/compress-image-to-20kb",
    label: "Compress Image to 20 KB",
    examName: "General Exam & Job Portals (20 / 50 / 100 / 200 KB)",
    examBody: "Exam Portals",
    category: "utility",
    kind: "compress",
    widthPx: 0,
    heightPx: 0,
    aspectRatio: 1,
    lockAspectRatio: false,
    minKb: 1,
    maxKb: 20,
    targetKb: 20,
    format: "image/jpeg",
    background: "white",
    lastChecked: "2026-12-03",
    sourceUrl: "https://ssc.gov.in",
  },
  "ibps-sbi-signature": {
    id: "ibps-sbi-signature",
    slug: "/ibps-sbi-signature-resizer",
    label: "IBPS / SBI Signature",
    examName: "IBPS Clerk, IBPS PO, SBI Clerk, SBI PO",
    examBody: "IBPS & SBI",
    category: "banking",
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
    sourceUrl: "https://www.ibps.in",
  },
  "ibps-sbi-thumb": {
    id: "ibps-sbi-thumb",
    slug: "/ibps-sbi-signature-resizer",
    label: "Left Thumb Impression",
    examName: "IBPS Clerk, IBPS PO, SBI Clerk, SBI PO",
    examBody: "IBPS & SBI",
    category: "banking",
    kind: "signature",
    widthPx: 240,
    heightPx: 240,
    aspectRatio: 1,
    lockAspectRatio: true,
    minKb: 20,
    maxKb: 50,
    targetKb: 35,
    format: "image/jpeg",
    background: "white",
    dpi: 200,
    lastChecked: "2026-12-03",
    sourceUrl: "https://www.ibps.in",
  },
  "ibps-sbi-declaration": {
    id: "ibps-sbi-declaration",
    slug: "/ibps-sbi-signature-resizer",
    label: "Handwritten Declaration",
    examName: "IBPS Clerk, IBPS PO, SBI Clerk, SBI PO",
    examBody: "IBPS & SBI",
    category: "banking",
    kind: "signature",
    widthPx: 800,
    heightPx: 400,
    aspectRatio: 2,
    lockAspectRatio: true,
    minKb: 50,
    maxKb: 100,
    targetKb: 75,
    format: "image/jpeg",
    background: "white",
    dpi: 200,
    lastChecked: "2026-12-03",
    sourceUrl: "https://www.ibps.in",
  },
  "hssc-cet-photo": {
    id: "hssc-cet-photo",
    slug: "/hssc-cet-photo-signature-resizer",
    label: "HSSC CET Photo",
    examName: "HSSC CET Group C & Group D",
    examBody: "HSSC",
    category: "state-psc",
    kind: "photo",
    widthPx: 350,
    heightPx: 450,
    aspectRatio: 35 / 45,
    lockAspectRatio: true,
    minKb: 20,
    maxKb: 50,
    targetKb: 35,
    format: "image/jpeg",
    background: "white",
    lastChecked: "2026-12-03",
    sourceUrl: "https://www.hssc.gov.in",
    conflict: {
      field: "Photo KB limit across sites & cycles",
      summary:
        "HSSC CET Group C/D guides commonly specify 20–50 KB (3.5 × 4.5 cm), while ranking sites quote 10–40 KB, 10–100 KB, 50–100 KB, or 20–50 KB. Apne notification mein diya KB hi use karo.",
      variants: [
        { label: "Common HSSC CET photo limit", value: "20–50 KB JPG (3.5 × 4.5 cm) with Name & Date" },
        { label: "Other quoted portal cycles", value: "10–40 KB / 10–100 KB / 50–100 KB" },
      ],
    },
  },
  "hssc-cet-signature": {
    id: "hssc-cet-signature",
    slug: "/hssc-cet-photo-signature-resizer",
    label: "HSSC CET Signature",
    examName: "HSSC CET Group C & Group D",
    examBody: "HSSC",
    category: "state-psc",
    kind: "signature",
    widthPx: 350,
    heightPx: 150,
    aspectRatio: 35 / 15,
    lockAspectRatio: true,
    minKb: 10,
    maxKb: 20,
    targetKb: 15,
    format: "image/jpeg",
    background: "white",
    lastChecked: "2026-12-03",
    sourceUrl: "https://www.hssc.gov.in",
  },
  "up-police-signature": {
    id: "up-police-signature",
    slug: "/up-police-signature-resizer",
    label: "UP Police Signature",
    examName: "UP Police Constable & SI (UPPRPB / UPPBPB)",
    examBody: "UP Police",
    category: "state-police",
    kind: "signature",
    widthPx: 140,
    heightPx: 60,
    aspectRatio: 140 / 60,
    lockAspectRatio: true,
    minKb: 30,
    maxKb: 50,
    targetKb: 40,
    format: "image/jpeg",
    background: "white",
    lastChecked: "2026-12-03",
    sourceUrl: "https://uppbpb.gov.in",
    conflict: {
      field: "Signature KB limit across cycles",
      summary:
        "UP Police signature ke KB ke baare mein sites aur notices alag-alag batati hain: 5–20 KB vs 30–50 KB. Apne notification / portal par diya KB hi use karo.",
      variants: [
        { label: "30–50 KB portal preset (default)", value: "140 × 60 px, 30–50 KB JPG" },
        { label: "5–20 KB OTR / Constable brochure", value: "140 × 60 px, 5–20 KB JPG (set Target KB to 15)" },
      ],
    },
    notes: "UP Police portals capture candidate photograph live via webcam; only signature file is uploaded.",
  },
  "neet-photo": {
    id: "neet-photo",
    slug: "/neet-photo-signature-resizer",
    label: "NEET UG Passport Photo",
    examName: "NTA NEET UG",
    examBody: "NTA / NEET",
    category: "entrance",
    kind: "photo",
    widthPx: 413,
    heightPx: 531,
    aspectRatio: 35 / 45,
    lockAspectRatio: true,
    minKb: 10,
    maxKb: 200,
    targetKb: 80,
    format: "image/jpeg",
    background: "white",
    dpi: 300,
    lastChecked: "2026-12-03",
    sourceUrl: "https://neet.nta.nic.in",
    notes: "Passport photo 10–200 KB JPG on white background with 80% face and ears visible; optional postcard 4×6 inch version uses same portrait.",
  },
  "neet-signature": {
    id: "neet-signature",
    slug: "/neet-photo-signature-resizer",
    label: "NEET UG Signature",
    examName: "NTA NEET UG",
    examBody: "NTA / NEET",
    category: "entrance",
    kind: "signature",
    widthPx: 350,
    heightPx: 150,
    aspectRatio: 35 / 15,
    lockAspectRatio: true,
    minKb: 10,
    maxKb: 100,
    targetKb: 25,
    format: "image/jpeg",
    background: "white",
    lastChecked: "2026-12-03",
    sourceUrl: "https://neet.nta.nic.in",
  },
  "neet-hand-impression": {
    id: "neet-hand-impression",
    slug: "/neet-photo-signature-resizer",
    label: "Left & Right Hand Fingers/Thumb",
    examName: "NTA NEET UG",
    examBody: "NTA / NEET",
    category: "entrance",
    kind: "signature",
    widthPx: 800,
    heightPx: 450,
    aspectRatio: 16 / 9,
    lockAspectRatio: true,
    minKb: 10,
    maxKb: 200,
    targetKb: 90,
    format: "image/jpeg",
    background: "white",
    lastChecked: "2026-12-03",
    sourceUrl: "https://neet.nta.nic.in",
  },
  "upsc-photo": {
    id: "upsc-photo",
    slug: "/upsc-photo-signature-resizer",
    label: "UPSC Photo",
    examName: "UPSC CSE, NDA, CDS, OTR",
    examBody: "UPSC",
    category: "ssc",
    kind: "photo",
    widthPx: 500,
    heightPx: 500,
    minWidthPx: 350,
    minHeightPx: 350,
    aspectRatio: 1,
    lockAspectRatio: true,
    minKb: 20,
    maxKb: 300,
    targetKb: 80,
    format: "image/jpeg",
    background: "white",
    lastChecked: "2026-12-03",
    sourceUrl: "https://upsconline.nic.in",
    notes: "UPSC OTR/CSE requires 350×350 to 1000×1000 px JPG (20–300 KB), recent photo with Name & Date strip if specified by notice.",
  },
  "upsc-signature": {
    id: "upsc-signature",
    slug: "/upsc-photo-signature-resizer",
    label: "UPSC Signature",
    examName: "UPSC CSE, NDA, CDS, OTR",
    examBody: "UPSC",
    category: "ssc",
    kind: "signature",
    widthPx: 400,
    heightPx: 400,
    minWidthPx: 350,
    minHeightPx: 350,
    aspectRatio: 1,
    lockAspectRatio: true,
    minKb: 20,
    maxKb: 300,
    targetKb: 60,
    format: "image/jpeg",
    background: "white",
    lastChecked: "2026-12-03",
    sourceUrl: "https://upsconline.nic.in",
    notes: "Min 350×350 px JPG (20–300 KB; 20–100 KB on select OTR modules). Note: recent UPSC forms may ask for triple vertical signature.",
  },
  "image-to-pdf": {
    id: "image-to-pdf",
    slug: "/image-to-pdf",
    label: "Image to PDF (A4)",
    examName: "Exam Certificates & Marksheets (A4 PDF)",
    examBody: "Exam Portals",
    category: "utility",
    kind: "pdf",
    widthPx: 0,
    heightPx: 0,
    aspectRatio: 210 / 297,
    lockAspectRatio: false,
    minKb: 10,
    maxKb: 5000,
    targetKb: 200,
    format: "image/jpeg",
    background: "white",
    lastChecked: "2026-12-03",
    sourceUrl: "https://upsconline.nic.in",
  },
};

export function getPresetById(id: string): ExamPreset | undefined {
  return EXAM_PRESETS[id];
}
