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
      Loading UPTET photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "UPTET Photo & Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your UPTET photo and signature to the official size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/uptet-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["uptet-photo"];
const sigPreset = EXAM_PRESETS["uptet-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-uptet-photo",
    stepNumber: 1,
    title: "UPTET Passport Photo",
    subtitle: "3.5 × 4.5 cm (270×350 px) · 5–20 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your UPTET Passport Photo",
    downloadFilename: "uptet-photo-270x350.jpg",
    pixelOptions: [
      { label: "270 × 350 px (Under 20 KB)", widthPx: 270, heightPx: 350 },
      { label: "350 × 450 px (Standard)", widthPx: 350, heightPx: 450 },
      { label: "200 × 260 px (Compact)", widthPx: 200, heightPx: 260 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-uptet-signature",
    stepNumber: 2,
    title: "UPTET Signature",
    subtitle: "3.5 × 1.5 cm (210×90 px) · 2–10 KB JPG",
    preset: sigPreset,
    uploadTitle: "Upload your UPTET Signature",
    downloadFilename: "uptet-signature-210x90.jpg",
    pixelOptions: [
      { label: "210 × 90 px (Under 10 KB)", widthPx: 210, heightPx: 90 },
      { label: "140 × 60 px (Compact)", widthPx: 140, heightPx: 60 },
      { label: "350 × 150 px (Crisp)", widthPx: 350, heightPx: 150 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Teaching", path: "/#teaching" },
  { name: "UPTET Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent color photo in Step 1",
    text: "Use a sharp front-facing passport photo against a plain white or light background, center your face inside the locked 3.5 × 4.5 cm frame (270×350 px default), and keep Target Size under 20 KB.",
  },
  {
    name: "Download your UPTET photo JPG (5–20 KB)",
    text: "Verify the file size sits strictly inside 5–20 KB (satisfies up to 50 KB portals too), then click Download UPTET Passport Photo JPG.",
  },
  {
    name: "Upload your black-ink signature in Step 2",
    text: "Sign on plain white unruled paper with a black ink pen in running handwriting (no block letters), crop tightly inside 210×90 px (3.5 × 1.5 cm), and tap Brighten White Paper if shadows appear.",
  },
  {
    name: "Download your signature JPG (2–10 KB) and apply on updeled.gov.in",
    text: "Confirm the tracker displays 2/2 Ready, download your 2–10 KB signature JPG, and upload both files cleanly inside the UPTET registration portal.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai UPTET Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, white-paper brightness fix, and exact-KB compression pass executes inside your own browser memory. Your files never leave your phone or laptop.",
  },
  {
    question: "What are the official UPTET photo and signature sizes?",
    answer:
      "Strict updeled.gov.in UPTET guidelines require JPG/JPEG files: Passport Photo in 3.5 cm × 4.5 cm under 20 KB (5–20 KB, though select cycles permit up to 50 KB) on a plain white/light background, and Signature in 3.5 cm × 1.5 cm inside 2–10 KB (black ink on white paper).",
  },
  {
    question: "Does UPTET use file upload or live webcam capture for photos?",
    answer:
      "UPTET registration on updeled.gov.in uses file upload for both your scanned passport photograph (5–20 KB JPG) and your scanned signature (2–10 KB JPG)—always check your active advertisement for any updated verification step.",
  },
  {
    question: "Why does the UPTET portal reject photo or signature uploads?",
    answer:
      "The most frequent errors are files exceeding 20 KB (photo) or 10 KB (signature), distorted 3.5 × 4.5 cm dimensions, shadowed or colored walls behind your face, signatures written in ALL CAPITAL letters, or PNG/WebP screenshots.",
  },
];

const specRows = [
  { label: "Exam / Portal", value: "UPTET (UP Basic Education Board / PNP) — updeled.gov.in" },
  { label: "Photo Mode", value: "File Upload required (recent passport-size colour photograph)" },
  { label: "Photograph Format & Size", value: "JPG / JPEG · Max 20 KB strict (5–20 KB; some cycles accept up to 50 KB)" },
  { label: "Photograph Dimensions & BG", value: "3.5 cm × 4.5 cm (270×350 px default / 350×450 px / 200×260 px) · White / light wall" },
  { label: "Signature Format & Size", value: "JPG / JPEG · 2 KB to 10 KB strict (up to 20 KB in select notices)" },
  { label: "Signature Dimensions & Ink", value: "3.5 cm × 1.5 cm (210×90 px default / 140×60 px / 350×150 px) · Black ink on white paper" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "CTET Photo & Signature Resizer",
    href: "/ctet-photo-signature-resizer",
    description: "Resize CBSE CTET Paper I & II photo (10–100 KB) & signature (3–30 KB) JPG.",
  },
  {
    title: "REET Photo & Signature Resizer",
    href: "/reet-photo-signature-resizer",
    description: "Format Rajasthan REET Level 1 & Level 2 photo and signature cleanly online.",
  },
  {
    title: "UP Police Signature Resizer",
    href: "/up-police-signature-resizer",
    description: "Prepare UP Police Constable & SI signatures to official UPPRPB KB limits.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or scan cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function UptetPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        UPTET Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your UPTET passport photograph (under 20 KB, 3.5×4.5 cm) and signature
        (2–10 KB, 3.5×1.5 cm) JPG files strictly inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize UPTET Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your UPTET passport photo under 20 KB and signature within 2–10 KB JPG for updeled.gov.in."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with UP Basic Education Board / UPTET. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="UPTET Photo & Signature Rules, Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Teaching candidates applying for the{" "}
          <strong>Uttar Pradesh Teacher Eligibility Test (UPTET — Primary Paper I &amp; Upper Primary Paper II)</strong>{" "}
          via{" "}
          <a
            href="https://updeled.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            updeled.gov.in
          </a>{" "}
          face much tighter file-size restrictions than national tests such as CTET. While
          CTET permits up to 100 KB for photographs and 30 KB for signatures, official UP
          Examination Regulatory Authority (PNP / UP Basic Education Board) portals
          enforce a strict <strong>20 KB maximum</strong> on your portrait and an even
          tighter <strong>2–10 KB window</strong> on your handwritten signature. Trying to
          reuse a 60 KB CTET photo or 20 KB signature on UPTET triggers an instant upload
          error.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official UPTET Photograph Rules (Under 20 KB, 3.5 × 4.5 cm)
        </h3>
        <p>
          Strict <code>updeled.gov.in</code> guidelines require a recent color passport-size
          photograph saved as <strong>JPG/JPEG</strong> measuring{" "}
          <strong>3.5 cm width × 4.5 cm height</strong> with a file size strictly between{" "}
          <strong>5 KB and 20 KB</strong> (staying under 20 KB satisfies both strict
          registration validators and any extended 10–50 KB state notice). PhotoBhai outputs
          a clean <strong>270 × 350 px</strong> default at <strong>15 KB</strong> (or lets
          you switch to <code>350 × 450 px</code> or <code>200 × 260 px</code>), keeping
          facial features recognizable even under tight compression.
        </p>
        <p>
          Stand or sit against a <strong>plain white or light-colored wall</strong> with
          bright, even lighting across your face and no harsh shadows behind your shoulders
          or ears. Look directly into the camera lens with a neutral facial expression—caps,
          hats, sunglasses, and tinted goggles are strictly forbidden (religious headwear is
          only allowed when it does not obscure facial features).
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official UPTET Signature Rules (2–10 KB, 3.5 × 1.5 cm)
        </h3>
        <p>
          Your UPTET handwritten signature scan must be exported in <strong>JPG/JPEG</strong>{" "}
          format matching roughly <strong>3.5 cm width × 1.5 cm height</strong> (PhotoBhai
          defaults to <strong>210 × 90 px at 7 KB</strong>, with <code>140 × 60 px</code>{" "}
          and <code>350 × 150 px</code> buttons) and sitting strictly inside{" "}
          <strong>2 KB to 10 KB</strong>. Sign cleanly using a <strong>black ink pen</strong>{" "}
          on plain, unruled white paper in running handwriting. Do not write your name in
          separate CAPITAL / BLOCK letters, and make sure the candidate signs personally—never
          ask someone else to sign or copy an older faded signature.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Resize Your UPTET Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Format Passport Photo (Step 1):</strong> Upload your portrait, align
            your head and shoulders inside the locked 3.5 × 4.5 cm guide (
            <code>270 × 350 px</code>), leave Target Size around <strong>15 KB</strong>{" "}
            strictly inside 5–20 KB, and click <em>Download UPTET Passport Photo JPG</em>.
          </li>
          <li>
            <strong>Format Signature (Step 2):</strong> Take a top-down daylight photo of
            your black-ink white-paper signature without shadows, tap{" "}
            <em>Brighten White Paper</em> if indoor bulbs made the page look grey, crop
            snugly inside <code>210 × 90 px</code>, confirm <strong>2–10 KB</strong>, and
            click <em>Download UPTET Signature JPG</em>.
          </li>
          <li>
            <strong>Verify Tracker &amp; Upload:</strong> Ensure the top File Readiness
            Tracker reads <strong>2/2 Ready</strong> before opening{" "}
            <code>updeled.gov.in</code>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons UPTET Rejects Photo &amp; Signature Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>&ldquo;File Size Too Large&rdquo; over 20 KB or 10 KB:</strong> Even
            small WhatsApp-forwarded portraits sit around 45–90 KB and immediately trip
            strict <code>updeled.gov.in</code> size validators.
          </li>
          <li>
            <strong>&ldquo;Invalid Dimensions&rdquo; from freeform cropping:</strong>{" "}
            Cropping without an aspect-ratio lock distorts your 3.5 × 4.5 cm portrait or
            3.5 × 1.5 cm signature ratios.
          </li>
          <li>
            <strong>Dark walls, ear shadows, or block-letter signatures:</strong> Keep
            background paper pure white and sign naturally in black ink running hand.
          </li>
          <li>
            <strong>Uploading PNG or renamed screenshot files:</strong> Always export a
            genuine binary <code>.jpg</code> file before submission.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Final Pre-Submit Audit for UPTET Candidates
        </h3>
        <p>
          Whether you are applying for Paper I (Classes I–V), Paper II (Classes VI–VIII),
          or both papers on <code>updeled.gov.in</code>, double-check every requirement on
          a small checklist before clicking final submit. Confirm the readiness tracker
          shows <strong>2/2 Ready</strong>, and open both{" "}
          <code>uptet-photo-270x350.jpg</code> (5–20 KB at 3.5 × 4.5 cm ratio) and{" "}
          <code>uptet-signature-210x90.jpg</code> (2–10 KB at 3.5 × 1.5 cm ratio) inside
          your phone gallery or laptop folder to verify sharp facial features, clean white
          paper, solid black ink contrast without notebook lines or folded shadows, and
          zero pixelation. Save a backup copy alongside your registration number and printed
          fee receipt for Admit Card download and exam-hall verification. Always confirm
          the latest notification bulletin for any cycle-specific changes. Because every
          crop, white-paper brightening pass, and exact-KB compression runs 100% locally
          in your browser without server uploads, your personal images remain completely
          private on your own device.
        </p>
      </ExamToolSections>
    </div>
  );
}
