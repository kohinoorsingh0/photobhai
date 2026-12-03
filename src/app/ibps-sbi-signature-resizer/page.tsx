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
      Loading IBPS &amp; SBI 3-file resizer…
    </div>
  ),
});

const PAGE_TITLE = "IBPS & SBI Signature Resizer Online — Free";
const PAGE_DESCRIPTION =
  "Resize your IBPS Clerk, IBPS PO and SBI Clerk signature, thumb impression and declaration to exam size online. Free, no signup, files stay in your browser.";
const PAGE_SLUG = "/ibps-sbi-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const sigPreset = EXAM_PRESETS["ibps-sbi-signature"];
const thumbPreset = EXAM_PRESETS["ibps-sbi-thumb"];
const declPreset = EXAM_PRESETS["ibps-sbi-declaration"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-signature",
    stepNumber: 1,
    title: "Signature",
    subtitle: "140 × 60 px · 10–20 KB JPG (black ink)",
    preset: sigPreset,
    uploadTitle: "Upload your IBPS / SBI signature",
    downloadFilename: "ibps-sbi-signature-140x60.jpg",
  },
  {
    slotId: "slot-thumb",
    stepNumber: 2,
    title: "Left Thumb Impression",
    subtitle: "240 × 240 px · 20–50 KB JPG (200 DPI)",
    preset: thumbPreset,
    uploadTitle: "Upload your Left Thumb Impression",
    downloadFilename: "ibps-sbi-thumb-240x240.jpg",
  },
  {
    slotId: "slot-declaration",
    stepNumber: 3,
    title: "Handwritten Declaration",
    subtitle: "800 × 400 px · 50–100 KB JPG (black ink)",
    preset: declPreset,
    uploadTitle: "Upload your Handwritten Declaration",
    downloadFilename: "ibps-sbi-declaration-800x400.jpg",
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Banking", path: "/#banking" },
  { name: "IBPS & SBI Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Prepare signature, left thumb impression, and declaration on white paper",
    text: "Sign in black ink, stamp your left thumb cleanly using black or blue ink pad, and write the official English declaration in black ink on plain white paper.",
  },
  {
    name: "Resize your signature to 140×60 px and 10–20 KB",
    text: "Upload your signature in Section 1, crop horizontally with clean white margins, check the 10–20 KB status, and download the JPG.",
  },
  {
    name: "Resize your left thumb impression to 240×240 px and 20–50 KB",
    text: "Upload your thumbprint in Section 2, center the print inside the square 240×240 px frame, and download the 20–50 KB JPG.",
  },
  {
    name: "Resize your handwritten declaration to 800×400 px and 50–100 KB",
    text: "Upload your handwritten declaration in Section 3, verify every word is legible inside the 800×400 px frame, check 3/3 Ready, and download the 50–100 KB JPG.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. Resizing your IBPS Clerk, IBPS PO, SBI Clerk, and SBI PO signature, left thumb impression, and handwritten declaration is 100% free with no signup or watermarks.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, contrast cleanup, and binary-search JPG compression runs directly inside your browser. Your signature, thumbprint, and declaration never leave your device.",
  },
  {
    question: "What are the official IBPS signature, thumb and declaration sizes?",
    answer:
      "Official IBPS and SBI notifications specify JPG/JPEG files: Signature 140×60 px (10–20 KB), Left Thumb Impression 240×240 px at 200 DPI (20–50 KB), and Handwritten Declaration 800×400 px at 200 DPI (50–100 KB).",
  },
  {
    question: "How do I write the declaration?",
    answer:
      "Write the exact English paragraph printed in your active IBPS or SBI notification in your own handwriting using black ink on plain white paper. Never write in ALL CAPITAL letters or get someone else to write it.",
  },
  {
    question: "Can I use this on my phone?",
    answer:
      "Yes. All three croppers support mobile touch drag, pinch-to-zoom, and contrast brightening on 360px+ phone screens so you can prepare and download all three JPGs right from your phone.",
  },
];

const specRows = [
  { label: "Exams Covered", value: "IBPS PO, IBPS Clerk, IBPS SO, SBI PO, SBI Clerk" },
  { label: "1. Signature", value: "140 × 60 px · 10–20 KB · JPG/JPEG · Black ink on white paper" },
  {
    label: "2. Left Thumb Impression",
    value: "240 × 240 px (200 DPI, ~3×3 cm) · 20–50 KB · JPG/JPEG · Black/blue ink pad",
  },
  {
    label: "3. Handwritten Declaration",
    value: "800 × 400 px (200 DPI, ~10×5 cm) · 50–100 KB · JPG/JPEG · Black ink on white paper",
  },
  { label: "All-Caps Restriction", value: "Signature & Declaration in CAPITAL LETTERS are rejected" },
  {
    label: "SBI Careers Reference",
    value: "Same scanning specs used across SBI PO/Clerk (verify active notice on sbi.co.in)",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "SSC Signature Resizer",
    href: "/ssc-signature-resizer",
    description: "Resize SSC CGL, CHSL, MTS & GD signatures cleanly to 140×60 px and 10–20 KB.",
  },
  {
    title: "RRB Signature Resizer",
    href: "/rrb-signature-resizer",
    description: "Format Railway NTPC, Group D & ALP signatures strictly inside 30–49 KB JPG.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress banking photos or documents to 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
  {
    title: "Image to PDF",
    href: "/image-to-pdf",
    description: "Merge bank exam certificates, IDs, or scorecards into one browser-made PDF.",
  },
];

export default function IbpsSbiSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        IBPS &amp; SBI Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize all three scanned uploads for IBPS Clerk, IBPS PO, SBI Clerk, and SBI PO
        in one place: Signature (10–20 KB), Left Thumb Impression (20–50 KB), and
        Handwritten Declaration (50–100 KB).
      </p>

      {/* 3-File Interactive Tool at Top */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize IBPS & SBI Signature, Thumb Impression & Declaration"
        howToDescription="Step-by-step guide to crop and compress Signature (10–20 KB), Left Thumb Impression (20–50 KB), and Handwritten Declaration (50–100 KB) for IBPS and SBI exams."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with IBPS or SBI. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="IBPS Clerk/PO & SBI Signature, Thumb Impression & Declaration Guide"
      >
        <p>
          Banking recruitment portals run by <strong>IBPS</strong> (for IBPS PO, Clerk,
          and SO) and <strong>State Bank of India</strong> (for SBI Clerk and SBI PO)
          ask candidates to upload three scanned document images alongside their
          photograph: a <strong>Signature</strong>, a{" "}
          <strong>Left Thumb Impression</strong>, and a{" "}
          <strong>Handwritten Declaration</strong>. Each file has its own pixel
          dimensions and KB bracket. Uploading a 25 KB signature or a 40 KB declaration
          triggers an instant portal error, so preparing all three with exact presets
          saves time during peak form-filling hours.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Three Files Required in IBPS &amp; SBI Online Forms
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Signature (140 × 60 px, 10–20 KB JPG):</strong> Sign on plain white
            unruled paper using a <strong>black ink pen</strong> in your natural running
            handwriting. Crop closely around the signature with a slim white margin and
            keep the size between 10 KB and 20 KB.
          </li>
          <li>
            <strong>Left Thumb Impression (240 × 240 px, 20–50 KB JPG):</strong> Press
            your left thumb gently onto a clean <strong>black or blue stamp pad</strong>{" "}
            and stamp once firmly onto white paper without rolling or smudging. Crop into
            a neat 1:1 square so ridges stay visible within 20–50 KB. (If your left
            thumb is missing, official guidelines permit the right thumb.)
          </li>
          <li>
            <strong>Handwritten Declaration (800 × 400 px, 50–100 KB JPG):</strong>{" "}
            Write the declaration paragraph yourself in English on white paper using{" "}
            <strong>black ink</strong>. The wider 800 × 400 px (2:1) box and higher
            50–100 KB budget keep every line of handwriting crisp and readable.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. How to Write the Handwritten Declaration Correctly
        </h3>
        <p>
          IBPS and SBI print the exact declaration wording inside the &ldquo;Scanning
          and Upload of Documents&rdquo; annexure of every recruitment advertisement.
          For IBPS exams, the standard phrasing typically reads:{" "}
          <em>
            &ldquo;I, _______ (Name of the candidate), hereby declare that all the
            information submitted by me in the application form is correct, true and
            valid. I will present the supporting documents as and when required.&rdquo;
          </em>{" "}
          Note that SBI notifications often include your <strong>Date of Birth</strong>{" "}
          and confirm that the photograph, signature, and left thumb impression are
          yours. Always copy the exact sentence word-for-word from your active{" "}
          <a
            href="https://www.ibps.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            ibps.in
          </a>{" "}
          or{" "}
          <a
            href="https://sbi.co.in/web/careers"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            sbi.co.in
          </a>{" "}
          notification PDF.
        </p>
        <p>
          Write across 3 to 4 clean horizontal lines in natural sentence case inside a
          roughly 10 cm × 5 cm area on blank white paper. Do not write the declaration
          in ALL CAPITAL LETTERS, do not type and print it, and never let another
          person write it for you—the handwriting sample is matched during Mains and
          document verification.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Common Reasons Banking Forms Reject Document Uploads
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Writing Signature or Declaration in CAPITAL LETTERS:</strong> Both
            IBPS and SBI strictly forbid all-caps signatures and all-caps handwritten
            declarations.
          </li>
          <li>
            <strong>Smudged or overly faint Left Thumb Impression:</strong> Too much ink
            turns the thumbprint into a dark blob with no ridge pattern, while dry ink
            leaves half the print blank. Practice once on scrap paper before stamping
            your final white sheet.
          </li>
          <li>
            <strong>Declaration under 50 KB or over 100 KB:</strong> Because the
            declaration needs 800 × 400 px resolution, generic compressors often drop it
            below 50 KB (which IBPS rejects) or leave camera photos above 100 KB.
            PhotoBhai targets 75 KB right in the safe 50–100 KB middle.
          </li>
          <li>
            <strong>Shadowy phone photos or wrong file format:</strong> Always shoot
            under bright daylight without flash glare, use <em>Brighten White Paper</em>{" "}
            if your sheet looks grey, and export genuine <code>.jpg</code> files rather
            than renamed screenshots.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Mobile Scanning &amp; Fast Checklist Before Final Submission
        </h3>
        <p>
          You do not need a flatbed office scanner to meet IBPS and SBI 200 DPI
          standards. Place all three white sheets near bright natural window light,
          turn off your smartphone camera flash so paper ink does not reflect glare, and
          hold the camera flat and parallel above each sheet. Crop closely around the
          black ink strokes using the locked aspect frames above—140 × 60 px for
          signature, 240 × 240 px for left thumb impression, and 800 × 400 px for the
          handwritten declaration.
        </p>
        <p>
          Check the Readiness Tracker at the top of this page until all three boxes show{" "}
          <strong>Ready</strong> (<code>3/3 Ready</code>). Open each downloaded JPG in
          your phone gallery to verify that your signature is horizontal, thumb ridges
          are clear, and every line of the handwritten declaration is sharp and upright
          before uploading to the IBPS or SBI portal. Because every canvas resize runs
          inside your own browser, your personal handwriting and thumbprint never leave
          your device.
        </p>
      </ExamToolSections>
    </div>
  );
}
