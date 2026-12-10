import dynamic from "next/dynamic";
import type { Metadata } from "next";
import ExamToolSections, {
  ExamBreadcrumb,
  type RelatedToolLink,
} from "@/components/ExamToolSections";
import type { MultiPresetSlot } from "@/components/MultiPresetResizer";
import { EXAM_PRESETS } from "@/lib/presets";
import { toolMetadata, type BreadcrumbItem, type FaqItem, type HowToStep } from "@/lib/seo";

const MultiPresetResizer = dynamic(() => import("@/components/MultiPresetResizer"), {
  loading: () => (
    <div className="rounded-2xl border border-[#0F1530]/15 bg-white p-8 text-center text-sm text-[#1F2937]">
      Loading MP Police photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "MP Police Photo & Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your MP Police photo and signature to the official size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/mp-police-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["mp-police-photo"];
const sigPreset = EXAM_PRESETS["mp-police-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-mp-police-photo",
    stepNumber: 1,
    title: "MP Police Photo (+ Name & Date Stamp)",
    subtitle: "200 × 250 px (4:5) · 20–100 / 200 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your MP Police Passport Photo",
    downloadFilename: "mp-police-photo-200x250.jpg",
    pixelOptions: [
      { label: "200 × 250 px (4:5 Standard MPESB)", widthPx: 200, heightPx: 250 },
      { label: "200 × 230 px (Compact MPESB)", widthPx: 200, heightPx: 230 },
      { label: "400 × 500 px (High Res)", widthPx: 400, heightPx: 500 },
    ],
    showFaceGuide: true,
    showNameDateControls: true,
  },
  {
    slotId: "slot-mp-police-signature",
    stepNumber: 2,
    title: "MP Police Signature",
    subtitle: "280 × 120 px (min 140×60) · 10–50 KB JPG",
    preset: sigPreset,
    uploadTitle: "Upload your MP Police Signature",
    downloadFilename: "mp-police-signature-280x120.jpg",
    pixelOptions: [
      { label: "280 × 120 px (Crisp MPESB)", widthPx: 280, heightPx: 120 },
      { label: "140 × 60 px (Compact)", widthPx: 140, heightPx: 60 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "State Police", path: "/#state-police" },
  { name: "MP Police Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent portrait and add Name & Date in Step 1",
    text: "Use a recent photo (within 3 months) on a plain white or light background, align your face inside 200×250 px, fill in your Full Name and Date of Photo (DOP) stamp, and keep Target Size between 30 KB and 100 KB.",
  },
  {
    name: "Download your stamped MP Police photo JPG",
    text: "Confirm the preview clearly displays your face plus Name & DOP strip and sits inside 20–200 KB, then click Download MP Police Photo JPG.",
  },
  {
    name: "Upload your running-hand signature in Step 2",
    text: "Sign cleanly on white unruled paper with black or dark blue ink (no CAPITAL letters or short initials), crop inside 280×120 px, tap Brighten White Paper if shadows appear, and verify 10–50 KB.",
  },
  {
    name: "Download your signature JPG and upload on esb.mp.gov.in",
    text: "Confirm the tracker displays 2/2 Ready, download your signature JPG, and upload your assets individually or onto the MPOnline MPESB Profile Registration template.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai MP Police Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, Name & Date stamp, white-paper brightening pass, and exact-KB compression executes strictly inside your own browser memory. Your files never leave your device.",
  },
  {
    question: "What are the official MP Police photo and signature sizes?",
    answer:
      "MPESB (Vyapam) guidelines on esb.mp.gov.in specify JPG/JPEG files: Passport Photo (200×230 to 200×250 px, 20–100 KB / 30–200 KB) on a white/light background with Candidate Name and Date of Photo stamped at the bottom, and Signature (140×60 to 280×120 px, 10–50 KB) in black or dark blue ink on white paper. Note that initial MPOnline Profile Registration stacks Photo, Signature, and Declaration on one combined template JPG under 220 KB.",
  },
  {
    question: "Does MP Police require uploading a photo or live webcam capture?",
    answer:
      "MPESB / MP Police Constable registration relies on scanned file uploads (either individual JPG uploads or the MPOnline Profile Registration combined template), rather than mandatory webcam-only live capture like SSC or UP Police.",
  },
  {
    question: "Why might my MP Police photo or signature be rejected?",
    answer:
      "Common causes include missing Candidate Name or Date of Photo (DOP) on the portrait, photos older than 3 months, signatures written in ALL CAPITAL letters or short initials, dark/Polaroid backgrounds, and files exceeding MPESB KB limits or using PNG/WebP formats.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "MP Police Constable & SI (MPESB / PEB) — esb.mp.gov.in / esb.mponline.gov.in",
  },
  {
    label: "Photo Mode",
    value: "Scanned File Upload (Individual JPG or MPOnline Combined Profile Template)",
  },
  {
    label: "Photograph Format & Size",
    value: "JPG / JPEG · 20–100 KB / 30–200 KB · 200 × 230 px to 200 × 250 px (4:5 ratio)",
  },
  {
    label: "Mandatory Photo Stamp & BG",
    value: "Plain white/light background; photo within 3 months with Name & Date of Photo (DOP)",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG · 10 KB to 50 KB · 140 × 60 px to 280 × 120 px · Black/dark blue ink",
  },
  {
    label: "MPOnline Profile Template",
    value: "Combined Photo + Signature + Handwritten Declaration JPG capped under 220 KB",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "UP Police Signature Resizer",
    href: "/up-police-signature-resizer",
    description: "Resize UP Police Constable & SI signatures to 30–50 KB (140×60 px) JPG.",
  },
  {
    title: "Bihar Police Photo & Signature Resizer",
    href: "/bihar-police-photo-signature-resizer",
    description: "Prepare CSBC Bihar Police photo plus English & Hindi signatures (15–25 KB).",
  },
  {
    title: "MPPSC Photo & Signature Resizer",
    href: "/mppsc-photo-signature-resizer",
    description: "Format Madhya Pradesh PSC State Service photo and signature JPG files.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or scan cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function MpPolicePhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        MP Police Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your MPESB MP Police Constable photo with Name &amp; Date stamp (200×250 px,
        20–200 KB) and signature (280×120 px, 10–50 KB) JPG files directly inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize MP Police Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your MPESB MP Police Constable photograph with Name & Date stamp and signature JPG to official specifications."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with MP Police. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="MP Police (MPESB) Photo & Signature Rules, Profile Template & Rejection Fixes"
      >
        <p>
          Applicants registering for{" "}
          <strong>Madhya Pradesh Police Constable (GD, Radio, Technical) and SI</strong>{" "}
          recruitment through the{" "}
          <strong>Madhya Pradesh Employees Selection Board (MPESB / formerly PEB)</strong> at{" "}
          <a
            href="https://esb.mp.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            esb.mp.gov.in
          </a>{" "}
          and <code>esb.mponline.gov.in</code> follow image rules that differ noticeably from
          other state police portals. Unlike UP Police (which captures photos live via webcam),
          MPESB relies on scanned uploads—and strictly mandates a recent passport photograph
          displaying your <strong>Full Name and Date of Photo (DOP)</strong> alongside a
          running-hand signature and, during Profile Registration, a consolidated MPOnline
          template sheet.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official MP Police Photograph Rules (Name &amp; Date Slate, 20–200 KB)
        </h3>
        <p>
          Per MPESB / MPOnline instructions, your uploaded photograph must be a recent color
          passport portrait taken within the last <strong>three months</strong> on a{" "}
          <strong>plain white or light-colored background</strong> (Polaroid prints and dark or
          patterned backdrops are disallowed). Individual upload modules generally specify{" "}
          <strong>200 × 230 px to 200 × 250 px</strong> (4:5 ratio) in <strong>JPG/JPEG</strong>{" "}
          format between <strong>20–100 KB</strong> or <strong>30–200 KB</strong>—targeting{" "}
          <strong>60 KB</strong> safely satisfies both ranges.
        </p>
        <p>
          Crucially, MPESB mandates a legible white/black slate box at the bottom of the
          photograph showing the <strong>Candidate&rsquo;s Full Legal Name</strong> and the{" "}
          <strong>Date of Photo (DOP)</strong>. Toggle the built-in{" "}
          <em>Name &amp; Date Stamp</em> inside Step 1 above to add a crisp, centered Name + DOP
          strip automatically without obscuring your chin or shoulders. Caps and dark/tinted
          glasses are strictly prohibited; regular prescription glasses are permitted if there is
          no glare over your eyes.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official MP Police Signature Rules (10–50 KB, Running Hand Only)
        </h3>
        <p>
          Your candidate signature must be written by you personally on clean, unruled white
          paper using a <strong>black or dark blue ink pen</strong> and saved as a true{" "}
          <strong>JPG/JPEG</strong> between <strong>10 KB and 50 KB</strong> (commonly{" "}
          <strong>140 × 60 px to 280 × 120 px</strong>). MPESB enforces strict rules against
          invalid signatures: signatures written in <strong>ALL CAPITAL / BLOCK letters</strong>{" "}
          or reduced to <strong>short initials / single letters</strong> are rejected during
          verification. Always sign in full running handwriting matching your attendance sheet
          signature.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. MPOnline Profile Registration Template vs Individual Uploads
        </h3>
        <p>
          When creating or updating your <strong>MPESB Profile Panjiyan</strong> on MPOnline, the
          portal commonly prompts for a single scanned{" "}
          <strong>Combined Profile Template Sheet</strong> (kept under <strong>220 KB</strong>{" "}
          JPG) containing three boxes stacked vertically: your Passport Photo (with Name &amp; DOP
          slate) at the top, your Signature in the middle, and a Handwritten Declaration at the
          bottom. You can download crisp individual JPGs from Steps 1 and 2 here to upload on
          individual modules or place cleanly onto the official MPOnline template sheet before
          re-compressing under 220 KB.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Step-by-Step: Resize MP Police Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare Stamped Photo (Step 1):</strong> Upload your recent portrait, align
            your face inside <code>200 × 250 px</code>, enter your Full Name and recent DOP in
            the Name &amp; Date Stamp controls, keep Target Size around <strong>60 KB</strong>,
            and click <em>Download MP Police Photo JPG</em>.
          </li>
          <li>
            <strong>Prepare Signature (Step 2):</strong> Capture a glare-free photo of your
            black or dark-blue ink running-hand signature on white paper, tap{" "}
            <em>Brighten White Paper</em> if shadows dimmed the page, crop tightly inside{" "}
            <code>280 × 120 px</code>, verify <strong>10–50 KB</strong>, and click{" "}
            <em>Download MP Police Signature JPG</em>.
          </li>
          <li>
            <strong>Verify Tracker &amp; Submit:</strong> Confirm the readiness bar displays{" "}
            <strong>2/2 Ready</strong> before uploading your files on{" "}
            <code>esb.mponline.gov.in</code>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Common Reasons MP Police Applications Reject Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Missing Name &amp; Date of Photo (DOP) or photo older than 3 months:</strong>{" "}
            MPESB routinely cancels forms when the photo omits the Name/DOP slate or shows an
            outdated date.
          </li>
          <li>
            <strong>Signature in CAPITAL letters or short initials:</strong> Block letters or
            abbreviated initials fail MPOnline profile scrutiny.
          </li>
          <li>
            <strong>Oversized files or dark Polaroid backgrounds:</strong> Multi-megabyte camera
            files, patterned backdrops, or combined template sheets above 220 KB trigger portal
            rejection.
          </li>
          <li>
            <strong>Non-JPG formats (PNG, WebP, HEIC):</strong> Save all MPESB uploads strictly as
            binary <code>.jpg</code> / <code>.jpeg</code> files.
          </li>
        </ul>
      </ExamToolSections>
    </div>
  );
}
