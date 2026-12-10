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
      Loading Rajasthan Police photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "Rajasthan Police Photo & Signature Resizer";
const PAGE_DESCRIPTION =
  "Resize your Rajasthan Police photo and signature to the size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/rajasthan-police-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["rajasthan-police-photo"];
const sigPreset = EXAM_PRESETS["rajasthan-police-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-rajasthan-police-photo",
    stepNumber: 1,
    title: "Rajasthan Police Photo",
    subtitle: "350 × 450 px (SSO OTR) · 50–100 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your Rajasthan Police Passport Photo",
    downloadFilename: "rajasthan-police-photo-350x450.jpg",
    pixelOptions: [
      { label: "350 × 450 px (SSO / OTR Standard)", widthPx: 350, heightPx: 450 },
      { label: "200 × 230 px (Compact Module)", widthPx: 200, heightPx: 230 },
      { label: "413 × 531 px (300 DPI)", widthPx: 413, heightPx: 531 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-rajasthan-police-signature",
    stepNumber: 2,
    title: "Rajasthan Police Signature",
    subtitle: "400 × 200 px · 20–50 KB JPG (black/blue ink)",
    preset: sigPreset,
    uploadTitle: "Upload your Rajasthan Police Signature",
    downloadFilename: "rajasthan-police-signature-400x200.jpg",
    pixelOptions: [
      { label: "400 × 200 px (Standard SSO OTR)", widthPx: 400, heightPx: 200 },
      { label: "280 × 120 px (Horizontal Box)", widthPx: 280, heightPx: 120 },
      { label: "140 × 60 px (Compact Box)", widthPx: 140, heightPx: 60 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "State Police", path: "/#state-police" },
  { name: "Rajasthan Police Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent passport photo in Step 1",
    text: "Choose a recent color passport photograph (within 6 months) against a plain white or light background, align your face inside the locked 350×450 px frame, and keep Target Size between 50 KB and 100 KB.",
  },
  {
    name: "Download your Rajasthan Police photo JPG (50–100 KB)",
    text: "Confirm the output badge reads 350×450 px and strictly 50–100 KB, then click Download Rajasthan Police Photo JPG.",
  },
  {
    name: "Upload your black or dark blue ink signature in Step 2",
    text: "Sign inside a rectangular box on plain white unruled paper with a black or dark blue ballpoint pen (no CAPITAL letters), crop cleanly inside 400×200 px, tap Brighten White Paper if shadows appear, and verify 20–50 KB.",
  },
  {
    name: "Download your signature JPG and upload via Rajasthan SSO OTR",
    text: "Confirm the readiness tracker displays 2/2 Ready, download your 20–50 KB signature JPG, upload both files in your Rajasthan SSO OTR profile, and complete live webcam verification if prompted.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai Rajasthan Police Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, brightness adjustment, and exact-KB JPEG compression runs strictly inside your own browser memory. Your files never leave your device.",
  },
  {
    question: "What are the official Rajasthan Police photo and signature sizes?",
    answer:
      "Rajasthan Police Constable / SI registration via the Rajasthan SSO OTR portal requires JPG/JPEG files: Passport Photograph in 50–100 KB (350 × 450 px standard, or 200 × 230 px on select modules) on a plain white or light background, and Signature in 20–50 KB (400 × 200 px or 140 × 60 px) signed in black or dark blue ballpoint ink on white paper.",
  },
  {
    question: "Does Rajasthan Police use file upload or live webcam capture for photos?",
    answer:
      "Rajasthan Police applications through sso.rajasthan.gov.in require uploading your scanned 50–100 KB passport photo JPG inside your One-Time Registration (OTR) / recruitment profile, and recent SSO updates may also prompt a live webcam face capture check during submission.",
  },
  {
    question: "Why might my Rajasthan Police photo or signature be rejected?",
    answer:
      "Common causes include photos under 50 KB or over 100 KB, signatures outside 20–50 KB or written in ALL CAPITAL letters, dark or colored walls behind your face, caps or dark sunglasses, and non-JPG screenshots (PNG/WebP/PDF).",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "Rajasthan Police Constable & SI — police.rajasthan.gov.in / sso.rajasthan.gov.in (OTR)",
  },
  {
    label: "Photo Mode",
    value: "50–100 KB JPG File Upload in SSO OTR (+ Live Webcam Capture check if enabled)",
  },
  {
    label: "Photograph Format & Size",
    value: "JPG / JPEG · 50 KB to 100 KB · 350 × 450 px standard (200 × 230 px on select modules)",
  },
  {
    label: "Photograph Background",
    value: "Plain white or off-white/light background; recent color portrait (last 6 months, 60–70% face)",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG · 20 KB to 50 KB · 400 × 200 px (or 140 × 60 px) · Black/dark blue pen",
  },
  {
    label: "Signature Paper & Rules",
    value: "Plain white unruled paper; natural running handwriting (no CAPITAL / BLOCK letters)",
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
    title: "REET Photo & Signature Resizer",
    href: "/reet-photo-signature-resizer",
    description: "Format RBSE REET Level 1 & Level 2 photo and signature for Rajasthan portals.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or scan cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function RajasthanPolicePhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        Rajasthan Police Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your Rajasthan Police Constable &amp; SSO OTR passport photo (50–100 KB,
        350×450 px) and signature (20–50 KB, 400×200 px) JPG files directly inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize Rajasthan Police Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your Rajasthan Police Constable SSO OTR photograph to 50–100 KB and signature to 20–50 KB JPG."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with Rajasthan Police. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="Rajasthan Police Photo & Signature Rules (SSO OTR), Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Candidates applying for{" "}
          <strong>Rajasthan Police Constable (GD, Driver, Band, Mounted, Dog Squad) and SI</strong>{" "}
          recruitment released by{" "}
          <a
            href="https://police.rajasthan.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            police.rajasthan.gov.in
          </a>{" "}
          submit their forms through the <strong>Rajasthan SSO (Single Sign-On) Recruitment
          Portal</strong> using <strong>One-Time Registration (OTR)</strong>. Unlike UP Police
          or SSC forms that rely purely on live photo capture with no photo upload, Rajasthan
          Police SSO OTR still requires uploading a properly sized passport photograph alongside
          your scanned signature—making exact kilobyte formatting essential before locking your
          OTR profile.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official Rajasthan Police Photograph Rules (50–100 KB, Plain White Background)
        </h3>
        <p>
          Per Rajasthan Police Constable and SSO OTR upload guidelines, your uploaded photograph
          must be a recent color passport portrait (taken within the last six months) saved in{" "}
          <strong>JPG/JPEG</strong> format strictly between <strong>50 KB and 100 KB</strong>.
          Modern OTR screens default to <strong>350 × 450 pixels</strong> (matching standard
          passport proportions, while select legacy windows mention <strong>200 × 230 px</strong>).
          Stand in front of a <strong>plain white or light/off-white background</strong> with
          even lighting so no shadows obscure your ears, forehead, or chin, and frame your face
          to cover roughly 60–70% of the portrait. Caps, hats, and dark sunglasses are not
          permitted; prescription spectacles are acceptable only when completely free of flash
          glare.
        </p>
        <p>
          In updated Rajasthan SSO Recruitment Portal releases, the final submission or profile
          verification step may also activate a <strong>Live Webcam Photo Capture</strong> check.
          Sit in front of a well-lit white wall with a neutral gaze so your live webcam capture
          aligns cleanly with your uploaded 50–100 KB OTR photograph.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official Rajasthan Police Signature Rules (20–50 KB JPG)
        </h3>
        <p>
          Your Rajasthan Police signature must be signed personally inside a clean rectangular
          area on unruled white paper using a <strong>black or dark blue ballpoint pen</strong>,
          captured flat from above, and exported as a true <strong>JPG/JPEG</strong> strictly
          between <strong>20 KB and 50 KB</strong> (commonly <strong>400 × 200 px</strong> on
          SSO OTR, with 280 × 120 px and 140 × 60 px options also available). Always sign in your
          natural running handwriting—Rajasthan Police recruitment boards discourage and reject
          signatures written in <strong>ALL CAPITAL / BLOCK letters</strong>. Keep this same
          signature consistent across your CBT exam, Physical Standard Test (PST/PET), and
          document verification.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Resize Rajasthan Police Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare Passport Photo (Step 1):</strong> Upload your recent portrait in Step
            1, center your head inside the locked <code>350 × 450 px</code> frame (or switch to{" "}
            <code>200 × 230 px</code> if your active form mentions it), keep Target Size around{" "}
            <strong>70 KB</strong> inside 50–100 KB, and click{" "}
            <em>Download Rajasthan Police Photo JPG</em>.
          </li>
          <li>
            <strong>Prepare Signature (Step 2):</strong> Take a glare-free photo of your black or
            dark-blue ballpoint signature on plain white paper, tap{" "}
            <em>Brighten White Paper</em> if shadows dimmed the page, crop tightly inside{" "}
            <code>400 × 200 px</code>, confirm <strong>20–50 KB</strong>, and click{" "}
            <em>Download Rajasthan Police Signature JPG</em>.
          </li>
          <li>
            <strong>Upload in Rajasthan SSO OTR:</strong> Confirm the top tracker reads{" "}
            <strong>2/2 Ready</strong>, log into <code>sso.rajasthan.gov.in</code>, upload both
            files in your OTR or Recruitment Dashboard, and preview at 100% zoom before final
            lock.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons Rajasthan Police SSO Forms Reject Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Photo under 50 KB or over 100 KB:</strong> Because Rajasthan Police enforces a
            higher 50 KB minimum floor than SSC/IBPS exams, heavily compressed 20–30 KB photos get
            rejected immediately alongside multi-megabyte camera originals.
          </li>
          <li>
            <strong>Signature under 20 KB, over 50 KB, or in CAPITAL letters:</strong> Over-cropped
            tiny scans under 20 KB or all-caps block signatures fail OTR scrutiny.
          </li>
          <li>
            <strong>Ruled paper, grey shadows, or clipped edges:</strong> Notebook lines or tight
            crops cutting off signature loops lead to rejection during document verification.
          </li>
          <li>
            <strong>PNG, WebP, or PDF uploads:</strong> SSO photo and signature slots accept
            genuine <code>.jpg</code> / <code>.jpeg</code> files only.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Pre-Submission Check Before Locking Your OTR Profile
        </h3>
        <p>
          Before paying the recruitment fee on <code>sso.rajasthan.gov.in</code>, inspect both
          downloaded files—<code>rajasthan-police-photo-350x450.jpg</code> (50–100 KB) and{" "}
          <code>rajasthan-police-signature-400x200.jpg</code> (20–50 KB)—to verify crisp
          readability, upright orientation, and clean white background contrast. Always verify
          your active Rajasthan Police Constable notification PDF on{" "}
          <code>police.rajasthan.gov.in</code> for any cycle updates. Everything in PhotoBhai
          processes 100% locally in your browser with zero server uploads, keeping your
          personal files private on your own device.
        </p>
      </ExamToolSections>
    </div>
  );
}
