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
      Loading UPSC IFS photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "UPSC IFS Photo & Signature Resizer";
const PAGE_DESCRIPTION =
  "Resize your UPSC IFS photo and signature to the official size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/upsc-ifs-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["upsc-ifs-photo"];
const sigPreset = EXAM_PRESETS["upsc-ifs-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-upsc-ifs-photo",
    stepNumber: 1,
    title: "UPSC IFS Photograph",
    subtitle: "350×350 to 1000×1000 px (default 500×500) · 20–200 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your UPSC IFS Passport Photo",
    downloadFilename: "upsc-ifs-photo-500x500.jpg",
    pixelOptions: [
      { label: "500 × 500 px (Default)", widthPx: 500, heightPx: 500 },
      { label: "350 × 350 px (Minimum)", widthPx: 350, heightPx: 350 },
      { label: "700 × 700 px (High Res)", widthPx: 700, heightPx: 700 },
    ],
    showFaceGuide: true,
    showNameDateControls: true,
  },
  {
    slotId: "slot-upsc-ifs-signature",
    stepNumber: 2,
    title: "UPSC IFS Signature",
    subtitle: "350–500 px (default 400×400) · 20–100 KB JPG",
    preset: sigPreset,
    uploadTitle: "Upload your UPSC IFS Signature",
    downloadFilename: "upsc-ifs-signature-400x400.jpg",
    pixelOptions: [
      { label: "400 × 400 px (Default)", widthPx: 400, heightPx: 400 },
      { label: "350 × 350 px (Min IFS)", widthPx: 350, heightPx: 350 },
      { label: "500 × 500 px (Max IFS)", widthPx: 500, heightPx: 500 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "UPSC", path: "/#upsc" },
  { name: "UPSC IFS Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent IFS portrait photo in Step 1",
    text: "Use a sharp front-facing color photo against a plain white or light background (~75% face coverage, both ears visible), crop inside 500×500 px, and turn on the Name & Date strip if required.",
  },
  {
    name: "Download your UPSC IFS photo JPG (20–200 KB)",
    text: "Confirm the output falls between 20 KB and 200 KB and at least 350×350 px, then click Download UPSC IFS Photo JPG.",
  },
  {
    name: "Upload your black-ink IFS signature in Step 2",
    text: "Sign in running hand with black ink on plain white unruled paper (3 stacked vertical signatures if your active IFS CAF module requires triple signature), crop inside 400×400 px, and verify 20–100 KB.",
  },
  {
    name: "Download your IFS signature JPG and submit on upsconline.nic.in",
    text: "Verify the tracker displays 2/2 Ready, download your 20–100 KB signature JPG, and upload both files inside your UPSC IFS application.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai UPSC IFS Photo & Signature Resizer is 100% free with unlimited downloads, no signup wall, and no watermarks.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, white-paper brightening pass, optional Name & Date strip, and exact-KB compression runs strictly inside your browser memory. Your photo and signature never leave your device.",
  },
  {
    question: "What are the official UPSC IFS photo and signature sizes?",
    answer:
      "UPSC Indian Forest Service (IFS) guidelines on upsconline.nic.in require JPG/JPEG files: photograph in 20–200 KB (OTR allows up to 300 KB) with 350×350 to 1000×1000 px dimensions, and signature in 20–100 KB within 350–500 px bounds.",
  },
  {
    question: "Does UPSC IFS require live photo capture or file upload?",
    answer:
      "You must upload both your photograph JPG and signature JPG inside UPSC OTR / CAF registration, and updated UPSC application modules also capture a live webcam or QR mobile photo during form submission to match against your uploaded photo.",
  },
  {
    question: "Do I need three stacked signatures in one image for UPSC IFS?",
    answer:
      "Under updated UPSC Common Application Form (CAF) instructions used for IFS and CAPF, candidates are often prompted to sign three times vertically (one below another) in black ink on white paper inside one 350–500 px, 20–100 KB JPG file—check your active portal instruction box.",
  },
];

const specRows = [
  { label: "Exam / Portal", value: "UPSC Indian Forest Service (IFS — Prelims & Main CAF) — upsconline.nic.in" },
  { label: "Photo Mode", value: "File Upload required (+ live webcam/QR camera verification in portal)" },
  { label: "Photograph Format & Size", value: "JPG / JPEG · 20 KB to 200 KB (OTR upper cap 300 KB)" },
  { label: "Photograph Dimensions & BG", value: "350×350 px to 1000×1000 px (default 500×500 px) · White/light background, ~75% face" },
  { label: "Signature Format & Size", value: "JPG / JPEG · 20 KB to 100 KB (350×350 px to 500×500 px; default 400×400 px)" },
  { label: "Signature Ink & Layout", value: "Black ink running hand on white unruled paper (3 stacked signatures if prompted by CAF)" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "UPSC Photo & Signature Resizer",
    href: "/upsc-photo-signature-resizer",
    description: "Resize UPSC CSE, NDA, CDS & OTR photo and signature to 20–300 KB JPG.",
  },
  {
    title: "UPSC CAPF Photo & Signature Resizer",
    href: "/upsc-capf-photo-signature-resizer",
    description: "Format UPSC CAPF Assistant Commandant photo (20–200 KB) & signature (20–100 KB).",
  },
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Create 35×45 mm passport photos with white background or 8-photo 4×6 sheets.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or document cleanly to 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function UpscIfsPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        UPSC IFS Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your UPSC Indian Forest Service (IFS) photograph (20–200 KB) and
        signature (20–100 KB, 350–500 px) JPG files privately inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize UPSC IFS Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your UPSC Indian Forest Service (IFS) photograph to 20–200 KB and signature to 20–100 KB JPG."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with UPSC. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="UPSC IFS (Indian Forest Service) Photo & Signature Rules, Steps & Rejection Fixes"
      >
        <p>
          Science and engineering graduates applying for the{" "}
          <strong>UPSC Indian Forest Service (IFS) Examination</strong> through{" "}
          <a
            href="https://upsconline.nic.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            upsconline.nic.in
          </a>{" "}
          (whether appearing through the common Prelims screening alongside CSE or
          submitting IFS Main CAF modules) must upload both a compliant digital portrait
          and a clear scanned signature. Because updated UPSC Common Application Form
          (CAF) validators enforce narrower file-size and pixel ceilings than older OTR
          manuals, preparing your IFS files to the tighter bounds ensures zero upload
          errors at every stage.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official UPSC IFS Photograph Rules (20–200 KB, 350–1000 px)
        </h3>
        <p>
          Your uploaded IFS photograph must be a genuine <strong>JPG/JPEG</strong>{" "}
          between <strong>350 × 350 px and 1000 × 1000 px</strong>, with a safe file size
          between <strong>20 KB and 200 KB</strong> (staying under 200 KB satisfies both
          strict CAF checks and the 300 KB OTR ceiling). Use a recent color passport photo
          with a plain white or light background where your full face covers roughly{" "}
          <strong>75% of the frame</strong> and both ears remain clearly visible.
        </p>
        <p>
          Keep a neutral expression with zero caps, hats, sunglasses, or reflective
          spectacles. If your active UPSC IFS notice mandates printing the candidate&apos;s
          name and photo date at the bottom, turn on the Name &amp; Date strip controls
          in Step 1 above. During final form submission on <code>upsconline.nic.in</code>,
          the portal also performs live webcam or mobile QR photograph verification to
          match your uploaded portrait.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official UPSC IFS Signature Rules (20–100 KB, 350–500 px)
        </h3>
        <p>
          Updated UPSC IFS and CAF application modules specify a <strong>JPG/JPEG</strong>{" "}
          signature strictly between <strong>20 KB and 100 KB</strong> with pixel
          dimensions inside <strong>350 × 350 px to 500 × 500 px</strong> (PhotoBhai
          defaults to <strong>400 × 400 px at 50 KB</strong>). Write in running hand using{" "}
          <strong>black ink on plain white unruled paper</strong>—signatures written in
          ALL CAPITAL block letters risk rejection.
        </p>
        <p>
          Check your active IFS application dashboard carefully for the{" "}
          <strong>triple-signature requirement</strong>: UPSC CAF forms frequently instruct
          candidates to sign three times vertically (one below the other) on white paper
          and capture all three signatures in a single JPG image. Because a stacked column
          fits cleanly inside a square <code>400 × 400 px</code> canvas, leave clear
          white space between all three rows before cropping.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Format Both UPSC IFS Files with PhotoBhai
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare your Photograph (Step 1):</strong> Upload your recent portrait,
            center your face inside the square 500×500 px guide, enable Name &amp; Date
            strip if needed for your cycle, confirm 20–200 KB output, and download{" "}
            <code>upsc-ifs-photo-500x500.jpg</code>.
          </li>
          <li>
            <strong>Prepare your Signature (Step 2):</strong> Upload your white-paper
            signature scan, click <em>Brighten White Paper</em> if indoor bulbs left a
            grey cast, crop cleanly inside 400×400 px (350–500 px bounds), verify 20–100 KB,
            and download <code>upsc-ifs-signature-400x400.jpg</code>.
          </li>
          <li>
            <strong>Verify Tracker &amp; Upload:</strong> Ensure the top File Readiness
            Tracker reads <strong>2/2 Ready</strong> before signing in to{" "}
            <code>upsconline.nic.in</code>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common UPSC IFS Rejection Reasons &amp; Final Check
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Pixels below 350×350 px or above 500 px on signature:</strong> Standard
            140×60 px or 200×100 px strips fail UPSC dimension validation immediately.
          </li>
          <li>
            <strong>File size over 200 KB (photo) or 100 KB (signature):</strong> Passing
            stricter CAF caps protects you even if OTR permits larger sizes.
          </li>
          <li>
            <strong>Faint blue ink, notebook lines, or PNG screenshots:</strong> Only
            black ink on unruled white paper saved as a genuine <code>.jpg</code> passes
            smoothly without special characters in the filename.
          </li>
        </ul>
        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Final Pre-Submit Verification &amp; Combined CSE/IFS Applicants
        </h3>
        <p>
          Many science and engineering aspirants apply for both the Civil Services
          Examination (CSE) and Indian Forest Service (IFS) through the shared UPSC
          Preliminary window on <code>upsconline.nic.in</code>. Because your OTR profile
          and CAF image validator share strict visual checks, keeping your photograph inside{" "}
          <strong>20–200 KB (min 350×350 px)</strong> and your signature inside{" "}
          <strong>20–100 KB (350–500 px)</strong> guarantees smooth uploads across both
          streams as well as later IFS Main DAF submissions.
        </p>
        <p>
          Before pressing final submit, open both{" "}
          <code>upsc-ifs-photo-500x500.jpg</code> and{" "}
          <code>upsc-ifs-signature-400x400.jpg</code> on your device gallery to check that
          your portrait shows 75% face coverage on a clean light background with zero
          spectacles or glare, your signature ink reads sharp black with clean spacing
          across all lines (or triple stacked signatures when prompted), and both files carry
          clean names without spaces or symbols. Every crop, white-paper brightening pass,
          Name &amp; Date strip, and exact-KB compression runs 100% locally in your browser
          without server uploads, keeping your identity files completely private.
        </p>
      </ExamToolSections>
    </div>
  );
}
