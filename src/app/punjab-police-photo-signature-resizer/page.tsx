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
      Loading Punjab Police photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "Punjab Police Photo & Signature Resizer";
const PAGE_DESCRIPTION =
  "Resize your Punjab Police photo and signature to the size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/punjab-police-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["punjab-police-photo"];
const sigPreset = EXAM_PRESETS["punjab-police-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-punjab-police-photo",
    stepNumber: 1,
    title: "Punjab Police Photo",
    subtitle: "200 × 240 px (4.5×3.5 cm) · 20–50 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your Punjab Police Passport Photo",
    downloadFilename: "punjab-police-photo-200x240.jpg",
    pixelOptions: [
      { label: "200 × 240 px (Standard digialm)", widthPx: 200, heightPx: 240 },
      { label: "200 × 230 px (Compact)", widthPx: 200, heightPx: 230 },
      { label: "350 × 450 px (3.5×4.5 cm)", widthPx: 350, heightPx: 450 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-punjab-police-signature",
    stepNumber: 2,
    title: "Punjab Police Signature",
    subtitle: "140 × 80 px · 10–20 KB JPG (black/blue ink)",
    preset: sigPreset,
    uploadTitle: "Upload your Punjab Police Signature",
    downloadFilename: "punjab-police-signature-140x80.jpg",
    pixelOptions: [
      { label: "140 × 80 px (Standard digialm)", widthPx: 140, heightPx: 80 },
      { label: "280 × 160 px (2× Ratio)", widthPx: 280, heightPx: 160 },
      { label: "140 × 60 px (Compact Box)", widthPx: 140, heightPx: 60 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "State Police", path: "/#state-police" },
  { name: "Punjab Police Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent portrait photo in Step 1",
    text: "Use a recent color passport photo (within 3 months) against a plain white or light off-white background, align your face inside 200×240 px, and keep Target Size at 35 KB inside 20–50 KB.",
  },
  {
    name: "Download your Punjab Police photo JPG (20–50 KB)",
    text: "Verify the output badge reads 200×240 px and strictly 20–50 KB, then click Download Punjab Police Photo JPG.",
  },
  {
    name: "Upload your running-hand signature in Step 2",
    text: "Sign clearly on plain white unruled paper with a black or blue ballpoint pen (no CAPITAL letters), crop tightly inside 140×80 px, tap Brighten White Paper if shadows appear, and verify 10–20 KB.",
  },
  {
    name: "Download your signature JPG and upload on punjabpolice.gov.in",
    text: "Confirm the tracker displays 2/2 Ready, download your 10–20 KB signature JPG, upload both files on the Punjab Police digialm portal, and complete live webcam verification if prompted.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai Punjab Police Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, white-paper brightening pass, and exact-KB compression runs strictly inside your own browser memory. Your files never leave your device.",
  },
  {
    question: "What are the official Punjab Police photo and signature sizes?",
    answer:
      "Punjab Police Constable (District & Armed Cadre) portals on punjabpolice.gov.in require JPG/JPEG files: Passport Photograph at 200 × 240 px (or 200 × 230 px; 4.5 × 3.5 cm) in 20–50 KB (up to 80–200 KB in select batches) on a plain white/light background, and Signature at 140 × 80 px in 10–20 KB signed in black or blue ink on white paper.",
  },
  {
    question: "Does Punjab Police require uploading a photo or live webcam capture?",
    answer:
      "Punjab Police Constable registration on the TCS/digialm portal requires uploading your scanned 20–50 KB passport photo JPG and 10–20 KB signature JPG, and some recruitment drives also integrate a Live Webcam Capture check inside the form session.",
  },
  {
    question: "Why might my Punjab Police photo or signature be rejected?",
    answer:
      "Common causes include photos older than 3 months or outside 20–50 KB, signatures outside 10–20 KB or written in ALL CAPITAL letters, dark or cluttered backgrounds, caps or dark sunglasses, and PNG/WebP/PDF uploads instead of binary JPGs.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "Punjab Police Constable (District & Armed Cadre) — punjabpolice.gov.in (TCS / digialm)",
  },
  {
    label: "Photo Mode",
    value: "20–50 KB JPG File Upload (+ Live Webcam Capture check if enabled in portal session)",
  },
  {
    label: "Photograph Format & Size",
    value: "JPG / JPEG · 20 KB to 50 KB standard (up to 80–200 KB in select cycles) · 200 × 240 / 230 px",
  },
  {
    label: "Photograph Background & Age",
    value: "Plain white or light off-white background; recent portrait within 3 months (60–80% face)",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG · Strictly 10 KB to 20 KB · 140 × 80 px",
  },
  {
    label: "Signature Ink & Paper",
    value: "Black or blue ballpoint pen on plain white unruled paper (running hand, no CAPITAL letters)",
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
    title: "Haryana Police Photo & Signature Resizer",
    href: "/haryana-police-photo-signature-resizer",
    description: "Format HSSC Haryana Police photo with Name & Date stamp and signature JPGs.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or scan cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function PunjabPolicePhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        Punjab Police Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your Punjab Police Constable passport photo (200×240 px, 20–50 KB) and
        signature (140×80 px, 10–20 KB) JPG files directly inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize Punjab Police Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your Punjab Police Constable photograph to 20–50 KB and signature to 10–20 KB JPG."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with Punjab Police. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="Punjab Police Constable Photo & Signature Rules, Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Candidates applying for{" "}
          <strong>
            Punjab Police Constable (District Police Cadre &amp; Armed Police Cadre)
          </strong>{" "}
          and Sub-Inspector vacancies through{" "}
          <a
            href="https://www.punjabpolice.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            punjabpolice.gov.in
          </a>{" "}
          complete their registration on the TCS-powered digital application engine
          (<code>digialm</code>). Before admit cards are generated, the portal validator enforces
          strict JPG/JPEG formatting, kilobyte ceilings, and clean background rules on both your
          passport photograph and handwritten signature.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official Punjab Police Photograph Rules (200 × 240 px, 20–50 KB)
        </h3>
        <p>
          Per Punjab Police Constable recruitment guidelines, your uploaded photograph must be a
          recent color passport-size portrait taken within the last <strong>three months</strong>,
          matching <strong>4.5 cm × 3.5 cm</strong> proportions (typically{" "}
          <strong>200 × 240 pixels</strong> or <strong>200 × 230 px</strong>) and saved as a
          true <strong>JPG/JPEG</strong> strictly inside <strong>20 KB to 50 KB</strong> (while
          select recruitment notices accept up to 80–200 KB, targeting <strong>35 KB</strong>{" "}
          inside 20–50 KB clears every Punjab Police batch). Stand against a{" "}
          <strong>plain white or light off-white background</strong> with balanced lighting so
          your face fills roughly 60–80% of the frame and both ears and eyes remain clearly
          visible.
        </p>
        <p>
          Keep a neutral straight-ahead gaze with zero caps, hats, dark/tinted glasses, or
          heavy digital filters. If your active Punjab Police application session also prompts a{" "}
          <strong>Live Webcam Photo Capture</strong> module, sit facing a bright plain wall so
          your live snapshot matches your uploaded 200 × 240 px portrait cleanly.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official Punjab Police Signature Rules (140 × 80 px, 10–20 KB)
        </h3>
        <p>
          Your candidate signature must be written by you personally on clean, unruled white
          paper using a <strong>black or blue ballpoint pen</strong>, scanned flat from above,
          and saved as a genuine <strong>JPG/JPEG</strong> sized around{" "}
          <strong>140 × 80 pixels</strong> strictly between <strong>10 KB and 20 KB</strong>.
          Always sign in your natural running handwriting—signatures written in{" "}
          <strong>ALL CAPITAL / BLOCK letters</strong> or left tiny inside huge blank paper
          margins fail automated script validation and risk disqualification during document
          scrutiny.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Resize Punjab Police Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare Portrait Photo (Step 1):</strong> Upload your recent portrait in Step
            1, align your face inside the locked <code>200 × 240 px</code> frame guide (or switch
            to <code>200 × 230 px</code> / <code>350 × 450 px</code> if your cycle specifies it),
            keep Target Size around <strong>35 KB</strong> inside 20–50 KB, and click{" "}
            <em>Download Punjab Police Photo JPG</em>.
          </li>
          <li>
            <strong>Prepare Signature (Step 2):</strong> Take a sharp top-down photo of your
            black or blue ballpoint signature on plain white paper, tap{" "}
            <em>Brighten White Paper</em> if indoor light dimmed the paper, crop tightly inside{" "}
            <code>140 × 80 px</code>, confirm <strong>10–20 KB</strong>, and click{" "}
            <em>Download Punjab Police Signature JPG</em>.
          </li>
          <li>
            <strong>Verify Tracker &amp; Upload:</strong> Ensure the top tracker reads{" "}
            <strong>2/2 Ready</strong> before uploading both JPG files onto the Punjab Police
            digialm portal.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons Punjab Police Forms Reject Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Files over 50 KB (photo) or 20 KB (signature):</strong> Uncompressed camera
            files trigger immediate <em>&ldquo;File size is too large&rdquo;</em> errors on the
            digialm upload page.
          </li>
          <li>
            <strong>Signature in ALL CAPITAL letters or wide blank margins:</strong> Block-letter
            signatures or uncropped empty paper shrink the ink strokes and fail verification.
          </li>
          <li>
            <strong>Photos older than 3 months or shadowed backgrounds:</strong> Heavy room
            shadows, filters, caps, or tinted spectacles lead to rejection during Physical
            Screening Test (PST) verification.
          </li>
          <li>
            <strong>Non-JPG formats (PNG, WebP, HEIC, PDF):</strong> Ensure both files are true
            binary <code>.jpg</code> / <code>.jpeg</code> images before uploading.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Final Check Before Submitting on punjabpolice.gov.in
        </h3>
        <p>
          Before final submission on <code>punjabpolice.gov.in</code>, open both downloaded
          files—<code>punjab-police-photo-200x240.jpg</code> (20–50 KB) and{" "}
          <code>punjab-police-signature-140x80.jpg</code> (10–20 KB)—to verify crisp contrast,
          upright orientation, and zero pixel blur. Double-check the portal preview window after
          uploading, save a backup copy of both files along with your application registration
          number for PST/PMT and document verification, and always cross-check your active
          District or Armed Cadre recruitment PDF for any cycle-specific changes. Every crop,
          brightness fix, and exact-KB compression executes 100% locally inside your browser
          memory with zero server uploads, keeping your personal files strictly private on your
          device.
        </p>
      </ExamToolSections>
    </div>
  );
}
