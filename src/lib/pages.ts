export type PageGroup =
  | "home"
  | "ssc"
  | "railway"
  | "banking"
  | "teaching"
  | "state-police"
  | "state-psc"
  | "defence"
  | "entrance"
  | "photo-tools"
  | "pdf-tools"
  | "calculators"
  | "legal";

export interface SitePageEntry {
  slug: string;
  label: string;
  description: string;
  group: PageGroup;
  phase: 1 | 2;
  priority: number;
  changeFrequency: "weekly" | "monthly";
  badge?: string;
}

/**
 * Single source of truth for every route on PhotoBhai.
 * Phase 1: 1 homepage + 15 Phase 1 tool/calculator pages + 4 legal pages = 20 URLs.
 * Phase 2 pages are appended here one by one up to 60 total URLs.
 */
export const SITE_PAGES: SitePageEntry[] = [
  {
    slug: "/",
    label: "PhotoBhai Home",
    description: "Exam photo, signature, PDF, and calculator tools running 100% in your browser.",
    group: "home",
    phase: 1,
    priority: 1.0,
    changeFrequency: "weekly",
  },
  // Phase 1 — 15 core pages
  {
    slug: "/ssc-signature-resizer",
    label: "SSC Signature Resizer",
    description: "10–20 KB, 140×60 px JPG for SSC CGL, CHSL, MTS & GD (live photo capture).",
    group: "ssc",
    phase: 1,
    priority: 0.9,
    changeFrequency: "weekly",
    badge: "Signature-first",
  },
  {
    slug: "/rrb-signature-resizer",
    label: "RRB Signature Resizer",
    description: "30–49 KB, min 140×60 px JPG for RRB NTPC, Group D & ALP.",
    group: "railway",
    phase: 1,
    priority: 0.9,
    changeFrequency: "weekly",
    badge: "Signature-first",
  },
  {
    slug: "/bihar-police-photo-signature-resizer",
    label: "Bihar Police Photo & Signature Resizer",
    description: "3 files in 15–25 KB JPG: Photo, English Signature & Hindi Signature.",
    group: "state-police",
    phase: 1,
    priority: 0.9,
    changeFrequency: "weekly",
  },
  {
    slug: "/passport-size-photo-maker",
    label: "Passport Size Photo Maker",
    description: "35×45 mm (413×531 px @ 300 DPI) white background + 8-photo 4×6 print sheet.",
    group: "photo-tools",
    phase: 1,
    priority: 0.9,
    changeFrequency: "weekly",
  },
  {
    slug: "/compress-image-to-20kb",
    label: "Compress Image to 20 KB",
    description: "Shrink JPG, PNG & WebP under 20 KB, 50 KB, 100 KB, or 200 KB.",
    group: "photo-tools",
    phase: 1,
    priority: 0.9,
    changeFrequency: "weekly",
  },
  {
    slug: "/ibps-sbi-signature-resizer",
    label: "IBPS & SBI Signature Resizer",
    description: "Signature (10–20 KB), Left Thumb (20–50 KB) & Declaration (50–100 KB).",
    group: "banking",
    phase: 1,
    priority: 0.9,
    changeFrequency: "weekly",
  },
  {
    slug: "/hssc-cet-photo-signature-resizer",
    label: "HSSC CET Photo & Signature Resizer",
    description: "Group C/D photo with customizable Name & Date stamp + signature JPG.",
    group: "state-psc",
    phase: 1,
    priority: 0.9,
    changeFrequency: "weekly",
  },
  {
    slug: "/up-police-signature-resizer",
    label: "UP Police Signature Resizer",
    description: "140×60 px, 30–50 KB JPG (or 5–20 KB adjustable) for UPPRPB forms.",
    group: "state-police",
    phase: 1,
    priority: 0.9,
    changeFrequency: "weekly",
    badge: "Signature-first",
  },
  {
    slug: "/neet-photo-signature-resizer",
    label: "NEET Photo & Signature Resizer",
    description: "Passport photo (10–200 KB), Signature (10–100 KB) & Hand Impressions.",
    group: "entrance",
    phase: 1,
    priority: 0.9,
    changeFrequency: "weekly",
  },
  {
    slug: "/upsc-photo-signature-resizer",
    label: "UPSC Photo & Signature Resizer",
    description: "CSE, NDA, CDS & OTR photo and signature in 20–300 KB, min 350×350 px.",
    group: "ssc",
    phase: 1,
    priority: 0.9,
    changeFrequency: "weekly",
  },
  {
    slug: "/image-to-pdf",
    label: "Image to PDF",
    description: "Combine JPG, PNG & WebP scans into a multi-page A4 PDF in browser.",
    group: "pdf-tools",
    phase: 1,
    priority: 0.8,
    changeFrequency: "weekly",
  },
  {
    slug: "/compress-pdf-to-200kb",
    label: "Compress PDF to 200 KB",
    description: "Re-save certificate & marksheet PDFs locally for 100 / 200 / 300 KB caps.",
    group: "pdf-tools",
    phase: 1,
    priority: 0.8,
    changeFrequency: "weekly",
  },
  {
    slug: "/white-background-photo-maker",
    label: "White Background Photo Maker",
    description: "Fill background pure white and adjust brightness/contrast (not an AI cutout).",
    group: "photo-tools",
    phase: 1,
    priority: 0.8,
    changeFrequency: "weekly",
  },
  {
    slug: "/add-name-date-on-photo",
    label: "Add Name & Date on Photo",
    description: "Stamp Candidate Name & DOP strip (bottom/top, custom font size).",
    group: "photo-tools",
    phase: 1,
    priority: 0.8,
    changeFrequency: "weekly",
  },
  {
    slug: "/8th-pay-commission-salary-calculator",
    label: "8th Pay Commission Salary Calculator",
    description: "Estimate-only salary scenarios (1.92× to 2.86×) with DA 63%.",
    group: "calculators",
    phase: 1,
    priority: 0.8,
    changeFrequency: "weekly",
    badge: "Estimate Only",
  },
  // 4 Legal / Info pages
  {
    slug: "/about",
    label: "About PhotoBhai",
    description: "How PhotoBhai works 100% inside your browser with zero file uploads.",
    group: "legal",
    phase: 1,
    priority: 0.4,
    changeFrequency: "monthly",
  },
  {
    slug: "/privacy-policy",
    label: "Privacy Policy",
    description: "Zero server file uploads; cookies/analytics notice and contact privacy.",
    group: "legal",
    phase: 1,
    priority: 0.4,
    changeFrequency: "monthly",
  },
  {
    slug: "/contact",
    label: "Contact",
    description: "Report an outdated exam spec or bug via mailto without signup.",
    group: "legal",
    phase: 1,
    priority: 0.4,
    changeFrequency: "monthly",
  },
  {
    slug: "/terms",
    label: "Terms of Use",
    description: "Free as-is usage terms and official exam non-affiliation notice.",
    group: "legal",
    phase: 1,
    priority: 0.4,
    changeFrequency: "monthly",
  },
  // Phase 2 — All-exams expansion
  {
    slug: "/ssc-cpo-signature-resizer",
    label: "SSC CPO Signature Resizer",
    description: "10–20 KB JPG signature for SSC CPO (SI in Delhi Police & CAPF).",
    group: "ssc",
    phase: 2,
    priority: 0.85,
    changeFrequency: "weekly",
    badge: "Signature-first",
  },
  {
    slug: "/ssc-je-signature-resizer",
    label: "SSC JE Signature Resizer",
    description: "10–20 KB JPG signature for SSC Junior Engineer (Civil/Mech/Elec).",
    group: "ssc",
    phase: 2,
    priority: 0.85,
    changeFrequency: "weekly",
    badge: "Signature-first",
  },
  {
    slug: "/ssc-stenographer-signature-resizer",
    label: "SSC Stenographer Signature Resizer",
    description: "10–20 KB JPG signature for SSC Stenographer Grade C & Grade D.",
    group: "ssc",
    phase: 2,
    priority: 0.85,
    changeFrequency: "weekly",
    badge: "Signature-first",
  },
  {
    slug: "/ssc-selection-post-signature-resizer",
    label: "SSC Selection Post Signature Resizer",
    description: "10–20 KB JPG signature for SSC Selection Post Phase exams.",
    group: "ssc",
    phase: 2,
    priority: 0.85,
    changeFrequency: "weekly",
    badge: "Signature-first",
  },
  {
    slug: "/upsc-capf-photo-signature-resizer",
    label: "UPSC CAPF Photo & Signature Resizer",
    description: "CAPF AC photo (20–200 KB) & signature (20–100 KB, 350–500 px) JPG.",
    group: "defence",
    phase: 2,
    priority: 0.85,
    changeFrequency: "weekly",
  },
  {
    slug: "/upsc-ifs-photo-signature-resizer",
    label: "UPSC IFS Photo & Signature Resizer",
    description: "Indian Forest Service photo (20–200 KB) & signature (20–100 KB, 350–500 px) JPG.",
    group: "ssc",
    phase: 2,
    priority: 0.85,
    changeFrequency: "weekly",
  },
  {
    slug: "/upsc-ies-photo-signature-resizer",
    label: "UPSC IES Photo & Signature Resizer",
    description: "Engineering Services (ESE) photo (20–200 KB) & signature (20–100 KB, 350–500 px) JPG.",
    group: "ssc",
    phase: 2,
    priority: 0.85,
    changeFrequency: "weekly",
  },
  {
    slug: "/rrb-je-signature-resizer",
    label: "RRB JE Signature Resizer",
    description: "30–49 KB, min 140×60 px JPG signature for RRB Junior Engineer (CEN).",
    group: "railway",
    phase: 2,
    priority: 0.85,
    changeFrequency: "weekly",
    badge: "Signature-first",
  },
  {
    slug: "/rrb-technician-signature-resizer",
    label: "RRB Technician Signature Resizer",
    description: "30–49 KB, min 140×60 px JPG signature for RRB Technician Grade I & III.",
    group: "railway",
    phase: 2,
    priority: 0.85,
    changeFrequency: "weekly",
    badge: "Signature-first",
  },
  {
    slug: "/rpf-constable-si-signature-resizer",
    label: "RPF Constable & SI Signature Resizer",
    description: "30–49 KB, min 140×60 px JPG signature for RPF Constable & Sub-Inspector.",
    group: "railway",
    phase: 2,
    priority: 0.85,
    changeFrequency: "weekly",
    badge: "Signature-first",
  },
  {
    slug: "/ibps-rrb-signature-resizer",
    label: "IBPS RRB Signature Resizer",
    description: "IBPS RRB Clerk & PO signature (10–20 KB), thumb (20–50 KB) & declaration (50–100 KB).",
    group: "banking",
    phase: 2,
    priority: 0.85,
    changeFrequency: "weekly",
  },
  {
    slug: "/rbi-assistant-photo-signature-resizer",
    label: "RBI Assistant Photo & Signature Resizer",
    description: "RBI Assistant photo (200×230 px, 20–50 KB) & signature (140×60 px, 10–20 KB) JPG.",
    group: "banking",
    phase: 2,
    priority: 0.85,
    changeFrequency: "weekly",
  },
  {
    slug: "/lic-aao-ado-photo-signature-resizer",
    label: "LIC AAO & ADO Photo & Signature Resizer",
    description: "LIC AAO & ADO photo (200×230 px, 20–50 KB) & signature (140×60 px, 10–20 KB) JPG.",
    group: "banking",
    phase: 2,
    priority: 0.85,
    changeFrequency: "weekly",
  },
];
