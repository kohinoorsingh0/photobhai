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
      Loading IBPS RRB Clerk &amp; PO 3-file resizer…
    </div>
  ),
});

const PAGE_TITLE = "IBPS RRB Signature Resizer Online — Free";
const PAGE_DESCRIPTION =
  "Resize your IBPS RRB Clerk and PO signature online for free to the official size. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/ibps-rrb-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const sigPreset = EXAM_PRESETS["ibps-rrb-signature"];
const thumbPreset = EXAM_PRESETS["ibps-rrb-thumb"];
const declPreset = EXAM_PRESETS["ibps-rrb-declaration"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-ibps-rrb-signature",
    stepNumber: 1,
    title: "Signature",
    subtitle: "140 × 60 px · 10–20 KB JPG (black ink)",
    preset: sigPreset,
    uploadTitle: "Upload your IBPS RRB Signature",
    downloadFilename: "ibps-rrb-signature-140x60.jpg",
  },
  {
    slotId: "slot-ibps-rrb-thumb",
    stepNumber: 2,
    title: "Left Thumb Impression",
    subtitle: "240 × 240 px · 20–50 KB JPG (200 DPI)",
    preset: thumbPreset,
    uploadTitle: "Upload your Left Thumb Impression",
    downloadFilename: "ibps-rrb-thumb-240x240.jpg",
  },
  {
    slotId: "slot-ibps-rrb-declaration",
    stepNumber: 3,
    title: "Handwritten Declaration",
    subtitle: "800 × 400 px · 50–100 KB JPG (200 DPI)",
    preset: declPreset,
    uploadTitle: "Upload your Handwritten Declaration",
    downloadFilename: "ibps-rrb-declaration-800x400.jpg",
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Banking", path: "/#banking" },
  { name: "IBPS RRB Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Prepare all three paper scans cleanly on plain white paper",
    text: "Sign in black ink, stamp your left thumb using a black or blue ink pad without smudging, and copy the official IBPS CRP RRB English declaration in your own handwriting with black ink.",
  },
  {
    name: "Resize your IBPS RRB signature to 140×60 px and 10–20 KB",
    text: "Upload your signature in Section 1, crop tightly inside the 140×60 px horizontal box, confirm 10–20 KB, and download the JPG.",
  },
  {
    name: "Resize your left thumb impression to 240×240 px and 20–50 KB",
    text: "Upload your thumbprint in Section 2, center the ridge lines inside the 240×240 px square box (200 DPI / 3×3 cm), confirm 20–50 KB, and download the JPG.",
  },
  {
    name: "Resize your handwritten declaration to 800×400 px and 50–100 KB",
    text: "Upload your declaration in Section 3, check every line reads cleanly inside 800×400 px (200 DPI / 10×5 cm), verify 3/3 Ready at top, and download the 50–100 KB JPG.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai IBPS RRB Clerk & PO Signature Resizer is 100% free across all three document slots with zero signup or watermarks.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, white-paper brightening pass, and exact-KB compression executes 100% locally inside your browser. None of your files ever leave your device.",
  },
  {
    question: "What are the official IBPS RRB signature, thumb impression, and declaration sizes?",
    answer:
      "Official IBPS CRP RRB notifications on ibps.in specify JPG/JPEG files: Signature 140×60 px (10–20 KB), Left Thumb Impression 240×240 px at 200 DPI (20–50 KB), and Handwritten Declaration 800×400 px at 200 DPI (50–100 KB).",
  },
  {
    question: "Does IBPS RRB require uploading a photo or live photo capture?",
    answer:
      "Both: CRP RRB applications require uploading a scanned passport photograph (200×230 px, 20–50 KB JPG on light/white background) AND completing a live webcam or QR-code mobile photo capture directly inside the IBPS portal.",
  },
  {
    question: "Why do IBPS RRB applications reject signatures, thumbprints, or declarations?",
    answer:
      "The top rejection triggers are signatures or declarations written in ALL CAPITAL letters, blurry/smudged ink-pad thumbprints, missing exact English declaration text, wrong KB sizes (outside 10–20, 20–50, or 50–100 KB), and non-JPG screenshots.",
  },
];

const specRows = [
  { label: "Exams Covered", value: "IBPS CRP RRB Clerk (Office Assistant) & PO (Officer Scale I, II, III) — ibps.in" },
  { label: "1. Signature", value: "140 × 60 px · 10–20 KB · JPG/JPEG · Black ink on white paper (no CAPITAL letters)" },
  { label: "2. Left Thumb Impression", value: "240 × 240 px (~3×3 cm @ 200 DPI) · 20–50 KB · JPG/JPEG · Black or blue ink pad" },
  { label: "3. Handwritten Declaration", value: "800 × 400 px (~10×5 cm @ 200 DPI) · 50–100 KB · JPG/JPEG · Black ink in English" },
  { label: "Photograph Rule", value: "200 × 230 px (20–50 KB JPG) upload + mandatory live webcam / QR capture in portal" },
  { label: "Scanning Note", value: "Min 200 DPI True Colour scanner setting; crop snugly to box edges before upload" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "IBPS & SBI Signature Resizer",
    href: "/ibps-sbi-signature-resizer",
    description: "Resize IBPS Clerk/PO & SBI Clerk/PO signature, thumb impression & declaration.",
  },
  {
    title: "SSC Signature Resizer",
    href: "/ssc-signature-resizer",
    description: "Format SSC CGL, CHSL, MTS & GD signatures cleanly to 140×60 px and 10–20 KB JPG.",
  },
  {
    title: "RRB Signature Resizer",
    href: "/rrb-signature-resizer",
    description: "Prepare Railway RRB NTPC, Group D & ALP signatures inside 30–49 KB JPG.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or document cleanly to 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function IbpsRrbSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        IBPS RRB Clerk &amp; PO Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize all three IBPS CRP RRB uploads—Signature (10–20 KB), Left Thumb
        Impression (20–50 KB), and Handwritten Declaration (50–100 KB)—privately in your
        browser.
      </p>

      {/* 3-File Multi-Preset Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize IBPS RRB Signature, Left Thumb & Declaration Online"
        howToDescription="Step-by-step instructions to resize all three handwritten and scanned uploads for IBPS RRB Office Assistant (Clerk) and Officer Scale I/II/III (PO) exams."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with IBPS. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="IBPS RRB Clerk & PO Signature, Thumb Impression & Declaration Rules"
      >
        <p>
          Graduates applying for Regional Rural Banks under the{" "}
          <strong>
            IBPS CRP RRB Office Assistant (Multipurpose / Clerk) and Officer Scale I, II,
            and III (PO)
          </strong>{" "}
          examinations through{" "}
          <a
            href="https://www.ibps.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            ibps.in
          </a>{" "}
          must upload three separate paper-scanned JPG files alongside their photograph: a{" "}
          <strong>Signature</strong>, a <strong>Left Thumb Impression</strong>, and a{" "}
          <strong>Handwritten Declaration</strong>. Each file carries its own exact pixel
          size, DPI, and KB window—reusing the same dimensions across slots triggers
          immediate portal rejection.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official IBPS RRB Rules for All Three Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Signature (140 × 60 px · 10–20 KB JPG):</strong> Sign cleanly in
            running handwriting on white unruled paper using a <strong>black ink pen</strong>.
            Signatures written in <strong>CAPITAL / BLOCK letters</strong> are strictly
            not accepted.
          </li>
          <li>
            <strong>Left Thumb Impression (240 × 240 px @ 200 DPI · 20–50 KB JPG):</strong>{" "}
            Stamp your left thumb clearly on white paper (~3 cm × 3 cm box) using a{" "}
            <strong>black or blue ink pad</strong>. Make sure ridge lines stay crisp and
            not smudged (candidates lacking a left thumb may use their right thumb as
            permitted in IBPS circulars).
          </li>
          <li>
            <strong>Handwritten Declaration (800 × 400 px @ 200 DPI · 50–100 KB JPG):</strong>{" "}
            Write the exact declaration paragraph in English in your own natural
            handwriting on white paper (~10 cm × 5 cm area) with <strong>black ink</strong>.
            Never write in ALL CAPITAL letters or ask someone else to write it for you.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official IBPS RRB Handwritten Declaration Text
        </h3>
        <p>
          Double-check the exact declaration sentence inside your active CRP RRB PDF on{" "}
          <code>ibps.in</code> before writing, because minor phrasing updates can occur by
          cycle. Standard CRP RRB notices print:
        </p>
        <blockquote className="rounded-xl border-l-4 border-[#C8F542] bg-[#FFF8EC] p-4 text-sm italic text-[#0F1530]">
          &ldquo;I, _______ (Name of the candidate), hereby declare that all the
          information submitted by me in the application form is correct, true and valid.
          I will present the supporting documents as and when required.&rdquo;
        </blockquote>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Photograph Rules (Upload + Live Webcam / QR Capture)
        </h3>
        <p>
          In addition to these three files, IBPS CRP RRB requires both a{" "}
          <strong>scanned passport photograph upload</strong> (200 × 230 px, 20–50 KB JPG
          on a light or white background) and a mandatory{" "}
          <strong>live photograph capture</strong> via your webcam or smartphone QR link
          during form registration. Sit facing bright light with no caps, hats, or dark
          glasses when capturing your live portrait.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Step-by-Step Using PhotoBhai&apos;s 3-File Resizer
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Upload Signature in Section 1:</strong> Frame horizontally at{" "}
            <code>140 × 60 px</code>, tap <em>Brighten White Paper</em> if shadows appear,
            verify <strong>10–20 KB</strong>, and download{" "}
            <code>ibps-rrb-signature-140x60.jpg</code>.
          </li>
          <li>
            <strong>Upload Left Thumb in Section 2:</strong> Center your crisp print
            inside <code>240 × 240 px</code>, keep file size inside{" "}
            <strong>20–50 KB</strong>, and download{" "}
            <code>ibps-rrb-thumb-240x240.jpg</code>.
          </li>
          <li>
            <strong>Upload Declaration in Section 3:</strong> Fit every word inside{" "}
            <code>800 × 400 px</code> without clipping margins, verify{" "}
            <strong>50–100 KB</strong> and confirm the top File Readiness Tracker reads{" "}
            <strong>3/3 Ready</strong> before downloading{" "}
            <code>ibps-rrb-declaration-800x400.jpg</code>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Why IBPS RRB Forms Reject Documents &amp; Pre-Submit Checklist
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Writing Signature or Declaration in CAPITAL letters:</strong> IBPS CRP
            RRB instructions explicitly disallow all-caps handwriting on both the signature
            box and the declaration strip; use regular running cursive or print script.
          </li>
          <li>
            <strong>Smudged, dark, or over-inked Left Thumb Impressions:</strong> Wipe
            excess ink before stamping on white paper so fine fingerprint ridges stay
            visible inside 240 × 240 px without turning into a solid ink blot.
          </li>
          <li>
            <strong>Missing words or wrong applicant name in the Declaration:</strong>{" "}
            Write your full name exactly matching your application registration, verify the
            closing sentence against your active notification PDF, and never ask a friend or
            cyber-cafe operator to write it in their handwriting.
          </li>
          <li>
            <strong>Out-of-range KB sizes or swapped slots:</strong> Uploading a 25 KB file
            in the signature field, a 15 KB file in the thumb field, or a 130 KB declaration
            fails automated validation on <code>ibps.in</code>.
          </li>
        </ul>
        <p>
          Before pressing final submit for IBPS RRB Office Assistant (Clerk) or Officer
          Scale I/II/III (PO), preview all three downloaded files—
          <code>ibps-rrb-signature-140x60.jpg</code> (10–20 KB),{" "}
          <code>ibps-rrb-thumb-240x240.jpg</code> (20–50 KB), and{" "}
          <code>ibps-rrb-declaration-800x400.jpg</code> (50–100 KB)—inside your gallery
          or laptop folder to confirm crystal-clear legibility without ruled notebook lines
          or folded shadows. Double-check that your uploaded passport photo (200×230 px,
          20–50 KB) and live webcam or mobile QR photograph match clearly, and save a backup
          folder alongside your IBPS registration password in case you also apply for IBPS
          PO or Clerk later in the season. Every crop, paper-whitening pass, and exact-KB
          compression runs 100% locally in your browser without sending personal documents
          to any server.
        </p>
      </ExamToolSections>
    </div>
  );
}
