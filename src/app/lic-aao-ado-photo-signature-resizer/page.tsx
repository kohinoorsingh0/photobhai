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
      Loading LIC AAO &amp; ADO photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "LIC AAO & ADO Photo & Signature Resizer";
const PAGE_DESCRIPTION =
  "Resize your LIC AAO and ADO photo and signature to the size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/lic-aao-ado-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["lic-aao-ado-photo"];
const sigPreset = EXAM_PRESETS["lic-aao-ado-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-lic-aao-ado-photo",
    stepNumber: 1,
    title: "LIC AAO / ADO Photograph",
    subtitle: "200 × 230 px (4.5×3.5 cm) · 20–50 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your LIC AAO / ADO Passport Photo",
    downloadFilename: "lic-aao-ado-photo-200x230.jpg",
    pixelOptions: [
      { label: "200 × 230 px (Official)", widthPx: 200, heightPx: 230 },
      { label: "400 × 460 px (High Res)", widthPx: 400, heightPx: 460 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-lic-aao-ado-signature",
    stepNumber: 2,
    title: "LIC AAO / ADO Signature",
    subtitle: "140 × 60 px · 10–20 KB JPG (black ink)",
    preset: sigPreset,
    uploadTitle: "Upload your LIC AAO / ADO Signature",
    downloadFilename: "lic-aao-ado-signature-140x60.jpg",
    pixelOptions: [
      { label: "140 × 60 px (Official)", widthPx: 140, heightPx: 60 },
      { label: "280 × 120 px (2× Ratio)", widthPx: 280, heightPx: 120 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Banking", path: "/#banking" },
  { name: "LIC AAO & ADO Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent portrait photo in Step 1",
    text: "Pick a recent front-facing color photograph taken against a light or plain white background, align inside the 200×230 px (4.5×3.5 cm) ratio, and keep Target Size inside 20–50 KB.",
  },
  {
    name: "Download your LIC AAO / ADO photo JPG (20–50 KB)",
    text: "Check that output shows 200×230 px and 20–50 KB, then click Download LIC AAO & ADO Photo JPG.",
  },
  {
    name: "Upload your black-ink signature in Step 2",
    text: "Write in running hand using black ink on unruled white paper (never CAPITAL letters), frame neatly inside 140×60 px, and click Brighten White Paper if shadows appear.",
  },
  {
    name: "Download your signature JPG (10–20 KB) and submit on licindia.in",
    text: "Confirm the readiness tracker reads 2/2 Ready, download your 10–20 KB signature JPG, and upload both files cleanly inside your LIC AAO or ADO application.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai LIC AAO & ADO Photo & Signature Resizer is 100% free with unlimited downloads, no account signup, and zero watermarks.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, paper-whitening pass, and exact-KB JPEG compression executes strictly inside your browser memory. Your photo and signature never leave your device.",
  },
  {
    question: "What are the official LIC AAO and LIC ADO photo and signature sizes?",
    answer:
      "Official LIC recruitment circulars (licindia.in) require JPG/JPEG files for both AAO and ADO: Passport Photograph at 200 × 230 px (4.5 × 3.5 cm) in 20–50 KB on a light/white background, and Signature at 140 × 60 px in 10–20 KB signed in black ink on white paper.",
  },
  {
    question: "Are LIC AAO and LIC ADO photo and signature specifications different?",
    answer:
      "No. Both LIC AAO (Assistant Administrative Officer) and LIC ADO (Apprentice Development Officer) run on the same IBPS-powered LIC portal workflow with identical photo (200×230 px, 20–50 KB) and signature (140×60 px, 10–20 KB) specifications.",
  },
  {
    question: "Does LIC AAO or ADO require live photo capture or scanned photo upload?",
    answer:
      "Both LIC AAO and ADO require uploading your 200×230 px (20–50 KB) scanned passport photograph and signature JPG, and active portal cycles may also request live webcam or phone camera verification alongside Left Thumb Impression and Handwritten Declaration uploads.",
  },
];

const specRows = [
  { label: "LIC AAO (Officer) Rule", value: "Photo 200×230 px (20–50 KB) · Signature 140×60 px (10–20 KB) · JPG/JPEG" },
  { label: "LIC ADO (Development Officer) Rule", value: "Photo 200×230 px (20–50 KB) · Signature 140×60 px (10–20 KB) · JPG/JPEG" },
  { label: "Photo Mode & Background", value: "File Upload required (+ live capture if enabled) · Light/white background, 4.5×3.5 cm" },
  { label: "Signature Ink & Style", value: "Black ink pen on plain white paper · Running handwriting (NO CAPITAL / BLOCK letters)" },
  { label: "Additional LIC Portal Uploads", value: "Left Thumb 240×240 px (20–50 KB @ 200 DPI) · Declaration 800×400 px (50–100 KB @ 200 DPI)" },
  { label: "Official Portal Reference", value: "licindia.in — Always confirm active cycle annexure before final submission" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "RBI Assistant Photo & Signature Resizer",
    href: "/rbi-assistant-photo-signature-resizer",
    description: "Resize RBI Assistant photo (200×230 px, 20–50 KB) & signature (140×60 px, 10–20 KB).",
  },
  {
    title: "IBPS & SBI Signature Resizer",
    href: "/ibps-sbi-signature-resizer",
    description: "Also preparing Left Thumb (20–50 KB) & Handwritten Declaration (50–100 KB)? Open 3-slot tool.",
  },
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Create white-background passport photos and 8-photo 4×6 print sheets.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or document cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function LicAaoAdoPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        LIC AAO &amp; ADO Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your LIC AAO and LIC ADO passport photograph (200×230 px, 20–50 KB) and
        signature (140×60 px, 10–20 KB) JPG files privately inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize LIC AAO & ADO Photo and Signature Online"
        howToDescription="Step-by-step instructions to prepare compliant 200×230 px (20–50 KB) passport photographs and 140×60 px (10–20 KB) handwritten signatures for LIC AAO and ADO exams."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with LIC. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="LIC AAO & ADO Photo & Signature Rules, Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Candidates applying for Life Insurance Corporation of India&apos;s flagship{" "}
          <strong>Assistant Administrative Officer (LIC AAO)</strong> or{" "}
          <strong>Apprentice Development Officer (LIC ADO)</strong> recruitments through{" "}
          <a
            href="https://licindia.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            licindia.in
          </a>{" "}
          submit their application on LIC&apos;s IBPS-powered online portal, which
          validates strict pixel dimensions and tight kilobyte ceilings on every image.
          Both AAO and ADO follow the same official scanning annexure: your{" "}
          <strong>passport photograph must stay within 20–50 KB at 200 × 230 px</strong>{" "}
          and your <strong>signature within 10–20 KB at 140 × 60 px</strong>—alongside
          Left Thumb Impression and Handwritten Declaration uploads (plus live camera
          capture when active in your cycle).
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official LIC AAO &amp; ADO Photograph Rules (200 × 230 px, 20–50 KB)
        </h3>
        <p>
          Under official LIC recruitment instructions, prepare a recent color passport-style
          photograph measuring <strong>200 × 230 pixels</strong> (matching{" "}
          <strong>4.5 cm height × 3.5 cm width</strong>) in <strong>JPG/JPEG</strong>{" "}
          format strictly between <strong>20 KB and 50 KB</strong>. Use a light-colored,
          preferably plain white background with even lighting across your face and zero
          shadows behind your head or shoulders. Look directly into the camera with a
          relaxed expression and both eyes open—caps, hats, and dark glasses are strictly
          prohibited, and prescription eyewear must be free from flash reflection.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official LIC AAO &amp; ADO Signature Rules (140 × 60 px, 10–20 KB)
        </h3>
        <p>
          Sign cleanly on plain white unruled paper using a <strong>black ink pen</strong>{" "}
          and save a genuine <strong>JPG/JPEG</strong> sized to{" "}
          <strong>140 × 60 pixels</strong> strictly between <strong>10 KB and 20 KB</strong>.
          Write naturally in running handwriting—LIC circulars explicitly reject signatures
          written in <strong>CAPITAL / BLOCK letters</strong>. Keep your signature consistent
          so it matches what you sign on Prelims, Mains, and Interview/Document Verification
          attendance sheets.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step Guide Using PhotoBhai
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Crop &amp; Optimize Passport Photo (Step 1):</strong> Upload your
            portrait, align eyes and shoulders inside the <code>200 × 230 px</code> guide,
            keep Target Size near <strong>35 KB</strong> inside 20–50 KB, and download{" "}
            <code>lic-aao-ado-photo-200x230.jpg</code>.
          </li>
          <li>
            <strong>Crop &amp; Brighten Signature (Step 2):</strong> Upload a bright
            top-down photo of your black-ink white-paper signature, tap{" "}
            <em>Brighten White Paper</em> if indoor bulbs made the paper look grey, frame
            neatly inside <code>140 × 60 px</code>, confirm <strong>10–20 KB</strong>,
            and download <code>lic-aao-ado-signature-140x60.jpg</code>.
          </li>
          <li>
            <strong>Left Thumb &amp; Handwritten Declaration:</strong> Whenever your LIC AAO
            or ADO cycle also requires Left Thumb Impression (<code>240 × 240 px</code>,
            20–50 KB at 200 DPI) and Handwritten Declaration (<code>800 × 400 px</code>,
            50–100 KB at 200 DPI written in English without all-caps), prepare those two
            files with our IBPS/SBI 3-slot resizer linked below.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common LIC AAO &amp; ADO Rejection Triggers
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Writing signatures in CAPITAL / BLOCK letters:</strong> All-caps
            signatures violate LIC instructions and trigger instant rejection during scrutiny.
          </li>
          <li>
            <strong>Exceeding 50 KB (photo) or 20 KB (signature):</strong> Uncompressed
            smartphone captures fail the portal KB validator immediately.
          </li>
          <li>
            <strong>Stretched wide photos or low-resolution crops:</strong> Cropping with
            locked 200 × 230 ratio prevents squished facial proportions during biometric checks.
          </li>
          <li>
            <strong>PNG screenshots, ruled paper lines, or shadows:</strong> Always export
            clean <code>.jpg</code> files on plain unruled white paper.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. AAO vs ADO Check &amp; Final Pre-Submit Audit
        </h3>
        <p>
          Whether you are applying for <strong>LIC AAO</strong> (Generalist, IT, CA,
          Actuarial, Legal, or Rajbhasha) or <strong>LIC ADO</strong> (Open Market, LIC
          Employee, or LIC Agent streams), both notifications verify your scanned portrait
          and signature under the exact same pixel and kilobyte rules on{" "}
          <code>licindia.in</code>. Keep your scanner set cleanly to at least 200 DPI True
          Colour if scanning from a printer flatbed, or capture straight top-down phone
          photos in bright natural daylight with camera flash switched off to avoid glare
          across your ink strokes or photo paper.
        </p>
        <p>
          Before pressing final submit on either LIC AAO or LIC ADO form, confirm the top
          File Readiness Tracker shows <strong>2/2 Ready</strong> and open both{" "}
          <code>lic-aao-ado-photo-200x230.jpg</code> (20–50 KB at 200 × 230 px) and{" "}
          <code>lic-aao-ado-signature-140x60.jpg</code> (10–20 KB at 140 × 60 px) inside
          your phone gallery or desktop folder to verify crisp edges, clean white background
          contrast, zero ruled notebook lines, zero ink smudges, and zero blur. Always
          match your uploaded signature against how you plan to sign call letters at the
          exam hall. Save a backup copy alongside your registration password so you stay
          ready for Prelims, Mains, and Interview verification. If your portal window also
          triggers live webcam or mobile camera capture, sit in bright front light without
          spectacles glare, caps, or masks. Every crop, brightness adjustment, and exact-KB
          compression runs 100% locally in your browser with zero server uploads, keeping
          your personal files strictly on your device.
        </p>
      </ExamToolSections>
    </div>
  );
}
