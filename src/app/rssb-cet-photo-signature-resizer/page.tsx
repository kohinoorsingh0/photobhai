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
      Loading RSSB CET photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "RSSB CET Photo & Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your RSSB CET photo and signature to the official size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/rssb-cet-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["rssb-cet-photo"];
const sigPreset = EXAM_PRESETS["rssb-cet-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-rssb-cet-photo",
    stepNumber: 1,
    title: "RSSB CET Photograph",
    subtitle: "360 × 480 px (240×320–480×640) · 50–100 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your RSSB CET Passport Photo",
    downloadFilename: "rssb-cet-photo-360x480.jpg",
    pixelOptions: [
      { label: "360 × 480 px (Recommended 3:4)", widthPx: 360, heightPx: 480 },
      { label: "240 × 320 px (Minimum RSSB)", widthPx: 240, heightPx: 320 },
      { label: "480 × 640 px (Maximum RSSB)", widthPx: 480, heightPx: 640 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-rssb-cet-signature",
    stepNumber: 2,
    title: "RSSB CET Signature",
    subtitle: "280 × 80 px (up to 560×160) · 20–50 KB JPG",
    preset: sigPreset,
    uploadTitle: "Upload your RSSB CET Signature",
    downloadFilename: "rssb-cet-signature-280x80.jpg",
    pixelOptions: [
      { label: "280 × 80 px (Minimum RSSB)", widthPx: 280, heightPx: 80 },
      { label: "420 × 120 px (Standard 7:2)", widthPx: 420, heightPx: 120 },
      { label: "560 × 160 px (Maximum RSSB)", widthPx: 560, heightPx: 160 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "State PSC", path: "/#state-psc" },
  { name: "RSSB CET Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent portrait photo in Step 1",
    text: "Use a recent front-facing color photograph against a white or light background, align your face inside the locked 360×480 px frame (80% face coverage within 240×320 to 480×640 px), and keep Target Size at 70 KB inside 50–100 KB.",
  },
  {
    name: "Download your RSSB CET photo JPG (50–100 KB)",
    text: "Verify the output badge reads 360×480 px and strictly 50–100 KB (not under 50 KB), then click Download RSSB CET Photograph JPG.",
  },
  {
    name: "Upload your running-hand signature in Step 2",
    text: "Sign cleanly on plain white unruled paper with a black or dark blue ink pen (no CAPITAL letters), crop tightly inside 280×80 px (up to 560×160 px), tap Brighten White Paper if shadows appear, and verify 20–50 KB.",
  },
  {
    name: "Download your signature JPG and upload inside Rajasthan SSO OTR",
    text: "Confirm the tracker displays 2/2 Ready, download your 20–50 KB signature JPG, and upload both files inside your RSSB CET OTR profile on sso.rajasthan.gov.in.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai RSSB CET Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, brightness adjustment, and exact-KB JPEG compression runs strictly inside your own browser memory. Your files never leave your device.",
  },
  {
    question: "What are the official RSSB CET photo and signature sizes?",
    answer:
      "RSSB / RSMSSB CET (Graduation & Senior Secondary Level) guidelines on rssb.rajasthan.gov.in and sso.rajasthan.gov.in specify JPG/JPEG files: Passport Photograph at 240×320 px to 480×640 px in 50–100 KB (older circulars cite 20–50 KB) on a white or light background, and Signature at 280×80 px to 560×160 px in 20–50 KB (10–20 KB on select legacy forms) in black or dark blue ink on white paper.",
  },
  {
    question: "Does RSSB CET require uploading a photo or live webcam capture (and are Graduation & Senior Secondary specs the same)?",
    answer:
      "Both Graduation Level and Senior Secondary (12th) Level CET forms use the exact same Rajasthan SSO OTR specs: uploading a 50–100 KB portrait JPG and 20–50 KB signature JPG, with an optional Live Webcam Capture option also available directly inside sso.rajasthan.gov.in OTR.",
  },
  {
    question: "Why might my RSSB CET photo or signature be rejected?",
    answer:
      "Common causes include uploading photos under 50 KB (which triggers SSO OTR 'file too small' errors) or over 100 KB, signatures outside 20–50 KB or written in ALL CAPITAL letters, dark or shadowed portrait backgrounds, caps or dark sunglasses, and PNG/WebP screenshots.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "RSSB / RSMSSB CET (Graduation & Senior Secondary) — rssb.rajasthan.gov.in / sso.rajasthan.gov.in",
  },
  {
    label: "Photo Mode",
    value: "50–100 KB JPG File Upload in SSO OTR (or optional Live Webcam Capture in OTR)",
  },
  {
    label: "Photograph Format & Size",
    value: "JPG / JPEG · 50–100 KB (20–50 KB in older circulars) · 240×320 px (min) to 480×640 px (max)",
  },
  {
    label: "Photograph Background & Pose",
    value: "Plain white or light background; recent color portrait (~80% face coverage, no caps/glasses)",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG · 20–50 KB (10–20 KB in select categories) · 280×80 px (min) to 560×160 px (max)",
  },
  {
    label: "Other OTR Docs (if asked)",
    value: "Left Thumb (20–50 KB JPG) · Declaration (50–200 KB) · Certificates (100–400 KB PDF)",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "HSSC CET Photo & Signature Resizer",
    href: "/hssc-cet-photo-signature-resizer",
    description: "Resize Haryana HSSC CET Group C & D photo with Name & Date stamp and signature.",
  },
  {
    title: "REET Photo & Signature Resizer",
    href: "/reet-photo-signature-resizer",
    description: "Format RBSE REET Level 1 & Level 2 photo and signature files in browser.",
  },
  {
    title: "RPSC Photo & Signature Resizer",
    href: "/rpsc-photo-signature-resizer",
    description: "Prepare RPSC RAS SSO OTR photo (240×320 px, 50–100 KB) & signature (280×80 px).",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or scan cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function RssbCetPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        RSSB CET Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your Rajasthan RSSB CET (Graduation &amp; 12th Level) passport photo (240×320 to
        480×640 px, 50–100 KB) and signature (280×80 to 560×160 px, 20–50 KB) JPG files in your
        browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize RSSB CET Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your Rajasthan RSSB / RSMSSB CET photograph to 50–100 KB and signature to 20–50 KB JPG."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with RSSB. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="RSSB CET Photo & Signature Rules (SSO OTR), Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Candidates applying for the{" "}
          <strong>
            Rajasthan Staff Selection Board (RSSB / RSMSSB) Common Eligibility Test (CET —
            Graduation Level and Senior Secondary 12th Level)
          </strong>{" "}
          and allied state posts via{" "}
          <a
            href="https://rssb.rajasthan.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            rssb.rajasthan.gov.in
          </a>{" "}
          complete their registration on the <strong>Rajasthan SSO Recruitment Portal</strong>{" "}
          (<code>sso.rajasthan.gov.in</code>) using <strong>One-Time Registration (OTR)</strong>.
          Unlike Haryana HSSC CET (which caps photos at 20–50 KB with mandatory Name &amp; Date
          stamps), Rajasthan RSSB CET strictly validates pixel boundaries and enforces a{" "}
          <strong>50 KB minimum floor</strong> on passport photographs inside SSO OTR.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official RSSB CET Photograph Rules (240×320 to 480×640 px, 50–100 KB)
        </h3>
        <p>
          Per RSSB / RSMSSB CET guidelines, your uploaded photograph must be a recent color
          passport-style portrait measuring between <strong>240 × 320 pixels (minimum)</strong>{" "}
          and <strong>480 × 640 pixels (maximum)</strong> (defaulting cleanly to{" "}
          <strong>360 × 480 px</strong> at 3:4 passport ratio), saved as a true{" "}
          <strong>JPG/JPEG</strong> strictly between <strong>50 KB and 100 KB</strong> (while
          older circulars cite 20–50 KB, active SSO OTR screens reject files below 50 KB). Stand
          against a <strong>plain white or light-colored background</strong> with around 80% face
          coverage, direct eye contact, and zero caps, dark glasses, or beauty filters. Where
          SSO OTR offers an optional <strong>Live Webcam Capture</strong> button, sit facing a
          bright plain white wall without harsh shadows.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official RSSB CET Signature Rules (280×80 to 560×160 px, 20–50 KB)
        </h3>
        <p>
          Your RSSB CET signature must be written personally on clean, unruled white paper using
          a <strong>black or dark blue ink pen</strong>, photographed flat from above, and saved
          as a genuine <strong>JPG/JPEG</strong> measuring between{" "}
          <strong>280 × 80 pixels (minimum)</strong> and{" "}
          <strong>560 × 160 pixels (maximum)</strong> strictly inside{" "}
          <strong>20 KB to 50 KB</strong> (select legacy categories accept 10–20 KB, so match
          your live portal counter if prompted). Always sign in your normal running
          handwriting—signatures written in <strong>ALL CAPITAL / BLOCK letters</strong> risk
          rejection during OTR scrutiny.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Resize RSSB CET Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare Portrait Photo (Step 1):</strong> Upload your recent portrait in Step
            1, center your face inside the locked <code>360 × 480 px</code> guide (or pick{" "}
            <code>240 × 320 px</code> / <code>480 × 640 px</code>), keep Target Size at{" "}
            <strong>70 KB</strong> inside 50–100 KB, and click{" "}
            <em>Download RSSB CET Photograph JPG</em>.
          </li>
          <li>
            <strong>Prepare Signature (Step 2):</strong> Take a glare-free top-down photo of your
            black or dark-blue pen signature on white paper, tap <em>Brighten White Paper</em> if
            indoor light dimmed the paper, crop tightly inside <code>280 × 80 px</code> (or{" "}
            <code>420 × 120 px</code> / <code>560 × 160 px</code>), verify{" "}
            <strong>20–50 KB</strong>, and click <em>Download RSSB CET Signature JPG</em>.
          </li>
          <li>
            <strong>Check Tracker &amp; Upload in SSO OTR:</strong> Confirm the tracker displays{" "}
            <strong>2/2 Ready</strong> before uploading both JPG files (plus any Left Thumb
            20–50 KB JPG, Declaration, or 100–400 KB PDF certificates) on{" "}
            <code>sso.rajasthan.gov.in</code>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons RSSB CET Forms Reject Photo &amp; Signature Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Photo under 50 KB or outside 240×320–480×640 px:</strong> Reusing tiny
            20–30 KB files built for other state exams triggers instant upload errors on SSO OTR.
          </li>
          <li>
            <strong>Signature below 20 KB or in ALL CAPITAL letters:</strong> Over-compressed
            signature thumbnails or block-letter signatures fail automated validation.
          </li>
          <li>
            <strong>Ruled notebook lines or wide blank borders:</strong> Leaving large white
            margins shrinks your signature inside the admit card box and blurs ink strokes.
          </li>
          <li>
            <strong>PNG, WebP, or HEIC screenshots:</strong> Always upload genuine binary{" "}
            <code>.jpg</code> files and inspect the SSO OTR preview at 100% zoom before paying
            your exam fee.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Pre-Submission Check Before Locking Your RSSB CET Form
        </h3>
        <p>
          Before paying your examination fee on <code>sso.rajasthan.gov.in</code>, open both
          downloaded files—<code>rssb-cet-photo-360x480.jpg</code> (50–100 KB) and{" "}
          <code>rssb-cet-signature-280x80.jpg</code> (20–50 KB)—to verify sharp edges, clean
          white background contrast, and zero distortion. Double-check your active CET
          Graduation or Senior Secondary notification PDF on <code>rssb.rajasthan.gov.in</code>{" "}
          for any cycle-specific updates. Every crop, brightening pass, and exact-KB compression in
          PhotoBhai runs 100% locally in your browser memory with zero server uploads.
        </p>
      </ExamToolSections>
    </div>
  );
}
