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
      Loading RBI Assistant photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "RBI Assistant Photo & Signature Resizer";
const PAGE_DESCRIPTION =
  "Resize your RBI Assistant photo and signature to the size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/rbi-assistant-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["rbi-assistant-photo"];
const sigPreset = EXAM_PRESETS["rbi-assistant-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-rbi-assistant-photo",
    stepNumber: 1,
    title: "RBI Assistant Photograph",
    subtitle: "200 × 230 px (4.5×3.5 cm) · 20–50 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your RBI Assistant Passport Photo",
    downloadFilename: "rbi-assistant-photo-200x230.jpg",
    pixelOptions: [
      { label: "200 × 230 px (Official)", widthPx: 200, heightPx: 230 },
      { label: "400 × 460 px (High Res)", widthPx: 400, heightPx: 460 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-rbi-assistant-signature",
    stepNumber: 2,
    title: "RBI Assistant Signature",
    subtitle: "140 × 60 px · 10–20 KB JPG (black ink)",
    preset: sigPreset,
    uploadTitle: "Upload your RBI Assistant Signature",
    downloadFilename: "rbi-assistant-signature-140x60.jpg",
    pixelOptions: [
      { label: "140 × 60 px (Official)", widthPx: 140, heightPx: 60 },
      { label: "280 × 120 px (2× Ratio)", widthPx: 280, heightPx: 120 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Banking", path: "/#banking" },
  { name: "RBI Assistant Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent portrait photo in Step 1",
    text: "Use a recent front-facing color photograph against a white or light background, frame cleanly inside the 200×230 px (4.5×3.5 cm) ratio, and keep Target Size between 20 KB and 50 KB.",
  },
  {
    name: "Download your RBI Assistant photo JPG (20–50 KB)",
    text: "Confirm the dimensions show 200×230 px and byte size sits inside 20–50 KB, then click Download RBI Assistant Photo JPG.",
  },
  {
    name: "Upload your black-ink signature in Step 2",
    text: "Sign naturally in running handwriting with black ink on plain white paper (no CAPITAL letters), crop tightly inside 140×60 px, and tap Brighten White Paper if needed.",
  },
  {
    name: "Download your signature JPG (10–20 KB) and complete portal upload",
    text: "Verify the readiness tracker shows 2/2 Ready, download your 10–20 KB signature JPG, and upload both files inside your RBI Assistant form.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai RBI Assistant Photo & Signature Resizer is 100% free with unlimited downloads, no signup wall, and no watermarks.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, white-paper brightness fix, and exact-KB JPEG compression runs strictly inside your own browser memory. Your photo and signature never leave your device.",
  },
  {
    question: "What are the official RBI Assistant photo and signature sizes?",
    answer:
      "Official RBI Assistant recruitment guidelines (rbi.org.in) require JPG/JPEG files: Passport Photograph at 200 × 230 px (4.5 × 3.5 cm) in 20–50 KB on a white/light background, and Candidate Signature at 140 × 60 px in 10–20 KB written in black ink on white paper.",
  },
  {
    question: "Does RBI Assistant require photo upload or live capture?",
    answer:
      "RBI Assistant requires uploading your 200×230 px (20–50 KB) scanned passport photograph alongside your signature, and recent registration flows may also prompt a live webcam or mobile photo capture check during submission.",
  },
  {
    question: "Why might my RBI Assistant photo or signature get rejected?",
    answer:
      "Common rejection causes include signatures written in ALL CAPITAL letters, photos exceeding 50 KB or under 20 KB, dark or shadowy backgrounds, wearing sunglasses/caps, and uploading PNG or WebP screenshots instead of genuine JPG files.",
  },
];

const specRows = [
  { label: "Exam / Portal", value: "RBI Assistant Recruitment (rbi.org.in / IBPS portal)" },
  { label: "Photo Mode", value: "File Upload required (+ live webcam/QR capture check in updated portal flows)" },
  { label: "Photograph Dimensions & Size", value: "200 × 230 px preferred (4.5 × 3.5 cm) · 20 KB to 50 KB · JPG/JPEG" },
  { label: "Photograph Background", value: "Light-colored, preferably plain white background; recent color frontal portrait" },
  { label: "Signature Dimensions & Size", value: "140 × 60 px preferred · 10 KB to 20 KB · JPG/JPEG" },
  { label: "Signature Ink & Additional Docs", value: "Black ink on white paper (no CAPITAL letters); LTI 240×240 (20–50 KB) & Declaration 800×400 (50–100 KB)" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "RBI Grade B Photo & Signature Resizer",
    href: "/rbi-grade-b-photo-signature-resizer",
    description: "Prepare RBI Grade B Officer photo & signature files to official RBI dimensions.",
  },
  {
    title: "IBPS & SBI Signature Resizer",
    href: "/ibps-sbi-signature-resizer",
    description: "Also need Left Thumb (20–50 KB) & Handwritten Declaration (50–100 KB)? Use all 3 slots.",
  },
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Make crisp white-background passport photos and 8-photo 4×6 print sheets.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or scan cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function RbiAssistantPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        RBI Assistant Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Crop and resize your RBI Assistant passport photo (200×230 px, 20–50 KB) and
        signature (140×60 px, 10–20 KB) JPG files completely inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize RBI Assistant Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your RBI Assistant passport photo to 200×230 px (20–50 KB) and handwritten signature to 140×60 px (10–20 KB) JPG."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with RBI. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="RBI Assistant Photo & Signature Rules, Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Candidates applying for the{" "}
          <strong>Reserve Bank of India (RBI) Assistant</strong> recruitment through{" "}
          <a
            href="https://www.rbi.org.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            rbi.org.in
          </a>{" "}
          submit their online application on the RBI/IBPS centralized form engine, which
          enforces narrow pixel dimensions and tight kilobyte ceilings on every upload.
          Unlike exams that accept up to 200 KB or 300 KB photos, RBI Assistant caps your{" "}
          <strong>passport photograph at 20–50 KB (200 × 230 px)</strong> and your{" "}
          <strong>handwritten signature at 10–20 KB (140 × 60 px)</strong>—alongside
          optional live camera verification plus Left Thumb Impression and Handwritten
          Declaration slots when listed in the cycle&apos;s annexure.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official RBI Assistant Photograph Rules (200 × 230 px, 20–50 KB)
        </h3>
        <p>
          Official RBI scanning guidelines specify a recent color passport-style picture
          sized to <strong>200 × 230 pixels</strong> (matching roughly{" "}
          <strong>4.5 cm height × 3.5 cm width</strong>) in <strong>JPG/JPEG</strong>{" "}
          format with a file size strictly between <strong>20 KB and 50 KB</strong>. Stand
          or sit in front of a light-colored, preferably plain white background with even
          front lighting so there are zero harsh shadows across your face or behind your
          shoulders. Look straight into the camera with a relaxed expression, keep both eyes
          open, and avoid red-eye, caps, hats, or dark sunglasses. If you wear prescription
          spectacles, angle lighting slightly to eliminate lens glare.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official RBI Assistant Signature Rules (140 × 60 px, 10–20 KB)
        </h3>
        <p>
          Your candidate signature must be executed on plain white unruled paper using a{" "}
          <strong>black ink pen</strong> and exported as a true <strong>JPG/JPEG</strong>{" "}
          measuring <strong>140 × 60 pixels</strong> and sized strictly inside{" "}
          <strong>10 KB to 20 KB</strong>. Always sign in running or natural handwriting—do
          not write your name in separate CAPITAL / BLOCK letters, because RBI circulars
          explicitly state that block-letter signatures are rejected during scrutiny. Make
          sure your uploaded signature matches what you will sign on Prelims, Mains, and
          Language Proficiency Test (LPT) call letters and biometric sheets.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Prepare Your RBI Assistant Files in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Crop &amp; Compress Photograph (Step 1):</strong> Upload your portrait,
            align your eyes and shoulders inside the <code>200 × 230 px</code> passport
            guide, leave Target Size around <strong>35 KB</strong> inside 20–50 KB, and
            click <em>Download RBI Assistant Photo JPG</em>.
          </li>
          <li>
            <strong>Crop &amp; Brighten Signature (Step 2):</strong> Upload a top-down photo
            of your black-ink white-paper signature, tap <em>Brighten White Paper</em> if
            warm indoor bulbs tinted the background grey, frame neatly inside{" "}
            <code>140 × 60 px</code>, confirm <strong>10–20 KB</strong>, and click{" "}
            <em>Download RBI Assistant Signature JPG</em>.
          </li>
          <li>
            <strong>Thumb Impression &amp; Handwritten Declaration:</strong> If your RBI
            Assistant form also asks for your Left Thumb Impression (<code>240 × 240 px</code>,
            20–50 KB) and Handwritten Declaration (<code>800 × 400 px</code>, 50–100 KB),
            use our dedicated 3-file IBPS/SBI resizer linked below.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons RBI Assistant Uploads Get Rejected
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Signature written in CAPITAL / BLOCK letters:</strong> Even crisp
            high-contrast scans are rejected when written completely in uppercase block
            letters rather than running handwriting.
          </li>
          <li>
            <strong>Uploading over 50 KB photos or over 20 KB signatures:</strong>{" "}
            Smartphone camera images frequently exceed 1–3 MB; even cropped screenshots can
            exceed 50 KB and fail RBI validation immediately.
          </li>
          <li>
            <strong>Low resolution or distorted aspect ratio:</strong> Stretching a wide
            landscape selfie into 200 × 230 px makes facial features blurry during
            biometric verification—always crop properly with locked aspect ratio.
          </li>
          <li>
            <strong>Using PNG/WebP screenshots or lined paper:</strong> Convert cleanly to
            true JPEG on unruled white paper before starting your application.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Final Check Before Submitting on rbi.org.in
        </h3>
        <p>
          Before pressing final submit on your RBI Assistant application form, walk through
          a fast final audit. Confirm the top readiness tracker reads{" "}
          <strong>2/2 Ready</strong>, and open both{" "}
          <code>rbi-assistant-photo-200x230.jpg</code> (20–50 KB at 200 × 230 px) and{" "}
          <code>rbi-assistant-signature-140x60.jpg</code> (10–20 KB at 140 × 60 px) in your
          device gallery or desktop folder to verify crisp edges, clean white background
          contrast, zero caps lock lettering, and natural lighting without harsh flash glare.
          If your form asks for live camera capture as well as your uploaded passport photo,
          sit in bright front light without spectacles glare, hats, or masks. Save a clean
          backup folder alongside your registration password so you stay ready for Prelims,
          Mains, and LPT stages. Every crop, brightness fix, and exact-KB compression pass
          executes 100% locally inside your browser with zero server uploads, keeping your
          files completely private on your device.
        </p>
      </ExamToolSections>
    </div>
  );
}
