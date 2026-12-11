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
      Loading HPSC photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "HPSC Photo & Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your HPSC photo and signature to the official size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/hpsc-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["hpsc-photo"];
const sigPreset = EXAM_PRESETS["hpsc-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-hpsc-photo",
    stepNumber: 1,
    title: "HPSC Photograph",
    subtitle: "350 × 450 px (3.5×4.5 cm) · 20–50 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your HPSC Passport Photo",
    downloadFilename: "hpsc-photo-350x450.jpg",
    pixelOptions: [
      { label: "350 × 450 px (3.5×4.5 cm Standard)", widthPx: 350, heightPx: 450 },
      { label: "240 × 320 px (Portal Compact)", widthPx: 240, heightPx: 320 },
      { label: "138 × 177 px (Legacy Notice)", widthPx: 138, heightPx: 177 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-hpsc-signature",
    stepNumber: 2,
    title: "HPSC Signature",
    subtitle: "280 × 120 px (3.5×1.5 cm) · 10–20 KB JPG",
    preset: sigPreset,
    uploadTitle: "Upload your HPSC Signature",
    downloadFilename: "hpsc-signature-280x120.jpg",
    pixelOptions: [
      { label: "280 × 120 px (3.5×1.5 cm Standard)", widthPx: 280, heightPx: 120 },
      { label: "138 × 59 px (Legacy Notice)", widthPx: 138, heightPx: 59 },
      { label: "140 × 60 px (Compact)", widthPx: 140, heightPx: 60 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "State PSC", path: "/#state-psc" },
  { name: "HPSC Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent portrait photo in Step 1",
    text: "Use a recent front-facing color photograph against a white or light background, align your face inside the locked 350×450 px frame (70–80% face coverage), and keep Target Size at 35 KB inside 20–50 KB.",
  },
  {
    name: "Download your HPSC photo JPG (20–50 KB)",
    text: "Verify the output badge reads 350×450 px and strictly 20–50 KB (passes 10–100 KB cycles too), then click Download HPSC Photograph JPG.",
  },
  {
    name: "Upload your running-hand signature in Step 2",
    text: "Sign cleanly on plain white unruled paper with a black or dark blue ballpoint pen (no CAPITAL letters), crop tightly inside 280×120 px, tap Brighten White Paper if shadows appear, and verify 10–20 KB.",
  },
  {
    name: "Download your signature JPG and preview at 100% on regn.hpsc.gov.in",
    text: "Confirm the tracker displays 2/2 Ready, download your 10–20 KB signature JPG, upload both files on HPSC before final lock (no correction window), and complete live webcam verification if prompted.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai HPSC Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, white-paper brightness fix, and exact-KB JPEG compression executes strictly inside your own browser memory. Your files never leave your device.",
  },
  {
    question: "What are the official HPSC HCS photo and signature sizes?",
    answer:
      "HPSC HCS guidelines on hpsc.gov.in / regn.hpsc.gov.in specify JPG/JPEG files: Passport Photograph in 20–50 KB (up to 100 KB on select cycles; 3.5×4.5 cm, 350×450 / 240×320 / 138×177 px) on a plain white or light background, and Signature in 10–20 KB (up to 50 KB in select cycles; 280×120 / 138×59 px) signed in black or dark blue ink on white paper.",
  },
  {
    question: "Does HPSC HCS require uploading a photo or live webcam capture?",
    answer:
      "HPSC registration on regn.hpsc.gov.in requires uploading your scanned 20–50 KB passport photo JPG and 10–20 KB signature JPG, and recent HPSC portal updates may also prompt a Live Webcam Photo Capture step during registration or submission.",
  },
  {
    question: "Why might my HPSC photo or signature be rejected?",
    answer:
      "Common causes include files exceeding 50 KB (photo) or 20 KB (signature), signatures written in ALL CAPITAL letters, blurry selfies or dark backgrounds, wide blank margins inflating file size, and PNG/WebP screenshots. Because HPSC rarely offers a correction window, verify both previews before locking.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "HPSC HCS (Executive Branch & Allied Services), PGT, ADO — hpsc.gov.in / regn.hpsc.gov.in",
  },
  {
    label: "Photo Mode",
    value: "20–50 KB JPG File Upload (+ Live Webcam Photo Capture check if prompted in active cycle)",
  },
  {
    label: "Photograph Format & Size",
    value: "JPG / JPEG · 20–50 KB standard (10–100 KB in select notices) · 350×450 / 240×320 / 138×177 px",
  },
  {
    label: "Photograph Background & Pose",
    value: "Plain white or light background; recent color portrait (70–80% face coverage, both ears visible)",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG · 10–20 KB standard (up to 50 KB in select notices) · 280×120 / 138×59 px",
  },
  {
    label: "Supporting Certificates",
    value: "Category, Haryana Domicile & ID Proof: PDF format up to 2 MB (2048 KB)",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "HSSC CET Photo & Signature Resizer",
    href: "/hssc-cet-photo-signature-resizer",
    description: "Resize HSSC CET Group C & D photo with Name & Date stamp and signature JPG.",
  },
  {
    title: "Haryana Police Photo & Signature Resizer",
    href: "/haryana-police-photo-signature-resizer",
    description: "Format HSSC Haryana Police Constable photo (20–50 KB) and signature (10–20 KB).",
  },
  {
    title: "UPPSC Photo & Signature Resizer",
    href: "/uppsc-photo-signature-resizer",
    description: "Prepare UPPSC OTR, PCS & RO/ARO photo (394×472 px) and signature (472×236 px).",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or scan cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function HpscPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        HPSC Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your HPSC HCS &amp; Allied Services passport photo (350×450 px, 20–50 KB) and
        signature (280×120 px, 10–20 KB) JPG files directly inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize HPSC Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your HPSC HCS photograph to 20–50 KB and signature to 10–20 KB JPG."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with HPSC. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="HPSC (HCS) Photo & Signature Rules, Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Candidates applying for{" "}
          <strong>
            Haryana Public Service Commission (HPSC) HCS (Executive Branch &amp; Allied Services),
            PGT, Assistant Professor, and ADO
          </strong>{" "}
          recruitments through{" "}
          <a
            href="https://hpsc.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            hpsc.gov.in
          </a>{" "}
          and <code>regn.hpsc.gov.in</code> face a strict verification check: unlike many state
          commissions that open post-submission edit windows, HPSC normally provides{" "}
          <strong>no correction window</strong> once your final application is locked and paid.
          Getting your photograph and signature sized accurately on the first attempt is
          essential.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official HPSC Photograph Rules (20–50 KB, Plain White Background)
        </h3>
        <p>
          Per HPSC HCS and <code>regn.hpsc.gov.in</code> candidate guidelines, your uploaded
          photograph must be a recent color passport-size portrait saved in{" "}
          <strong>JPG/JPEG</strong> format strictly inside <strong>20 KB to 50 KB</strong>{" "}
          (while select HPSC notifications permit 10–100 KB, keeping your portrait around{" "}
          <strong>35 KB</strong> inside 20–50 KB passes every HPSC batch). Standard dimensions
          follow <strong>3.5 cm × 4.5 cm</strong> proportions (default{" "}
          <strong>350 × 450 px</strong>, with <code>240 × 320 px</code> and legacy{" "}
          <code>138 × 177 px</code> choices selectable in Step 1).
        </p>
        <p>
          Pose against a <strong>plain white or light off-white background</strong> with 70–80%
          face coverage, both eyes open, and both ears clearly visible. Caps, hats, dark
          sunglasses, and over-filtered phone selfies are disallowed. Where a newer HPSC module
          also triggers a <strong>Live Webcam Photo Capture</strong> screen during registration,
          sit facing a bright plain white wall with glasses removed if they cause glare so your
          live snapshot matches your uploaded portrait.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official HPSC Signature Rules (10–20 KB JPG, Running Handwriting)
        </h3>
        <p>
          Your HPSC candidate signature must be written personally on clean, unruled white paper
          using a <strong>black or dark blue ballpoint pen</strong>, photographed straight from
          above, and saved as a genuine <strong>JPG/JPEG</strong> between{" "}
          <strong>10 KB and 20 KB</strong> (select HPSC cycles allow up to 50 KB, so targeting{" "}
          <strong>15 KB</strong> clears every portal check). Use standard horizontal proportions
          (default <strong>280 × 120 px</strong> for 3.5 × 1.5 cm, with{" "}
          <code>138 × 59 px</code> and <code>140 × 60 px</code> options built into Step 2).
          Always sign in natural running handwriting—signatures written in{" "}
          <strong>ALL CAPITAL / BLOCK letters</strong> risk rejection during prelims and mains
          scrutiny.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Resize HPSC Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare Portrait Photo (Step 1):</strong> Upload your recent portrait in Step
            1, center your face inside <code>350 × 450 px</code> (or switch to{" "}
            <code>240 × 320 px</code> / <code>138 × 177 px</code> if listed in your
            advertisement), keep Target Size at <strong>35 KB</strong> inside 20–50 KB, and click{" "}
            <em>Download HPSC Photograph JPG</em>.
          </li>
          <li>
            <strong>Prepare Signature (Step 2):</strong> Take a glare-free top-down photo of your
            black or dark-blue pen signature on white paper, tap <em>Brighten White Paper</em>{" "}
            if indoor light darkened the page, crop tightly inside <code>280 × 120 px</code>,
            confirm <strong>10–20 KB</strong>, and click <em>Download HPSC Signature JPG</em>.
          </li>
          <li>
            <strong>Check Tracker &amp; Preview at 100%:</strong> Ensure the tracker reads{" "}
            <strong>2/2 Ready</strong> before uploading both JPG files (and any 2 MB max PDF
            category/domicile certificates) onto <code>regn.hpsc.gov.in</code>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons HPSC Forms Reject Photo &amp; Signature Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Files exceeding 50 KB (photo) or 20 KB (signature):</strong> Raw camera
            files sit in megabytes, while extra empty white margins bloat signature sizes past 20
            KB.
          </li>
          <li>
            <strong>Signature written in ALL CAPITAL letters or blurred scans:</strong> Block
            script or dim indoor photos over ruled notebook paper fail HPSC verification.
          </li>
          <li>
            <strong>Poor selfies, hats, or tinted glasses:</strong> Dark backgrounds or shadowed
            ears trigger rejections during admit card generation and biometric check.
          </li>
          <li>
            <strong>PNG, WebP, or HEIC uploads:</strong> Upload genuine binary <code>.jpg</code>{" "}
            files only, and inspect both previews at 100% zoom on <code>regn.hpsc.gov.in</code>{" "}
            before locking your submission (since HPSC does not reopen forms).
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Pre-Submission Audit for HPSC HCS &amp; PGT Applicants
        </h3>
        <p>
          Before paying your examination fee on <code>regn.hpsc.gov.in</code>, open both
          downloaded files—<code>hpsc-photo-350x450.jpg</code> (20–50 KB) and{" "}
          <code>hpsc-signature-280x120.jpg</code> (10–20 KB)—to verify sharp edges, clean
          white background contrast, and zero distortion. Save a backup copy alongside your
          HPSC registration ID for Prelims, Mains, and Interview verification, and always check
          the active notification PDF on <code>hpsc.gov.in</code>. Everything inside PhotoBhai
          runs 100% locally in your browser memory with zero server uploads.
        </p>
      </ExamToolSections>
    </div>
  );
}
