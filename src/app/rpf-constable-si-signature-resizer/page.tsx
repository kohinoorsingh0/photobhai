import dynamic from "next/dynamic";
import type { Metadata } from "next";
import ExamToolSections, {
  ExamBreadcrumb,
  type RelatedToolLink,
} from "@/components/ExamToolSections";
import { EXAM_PRESETS } from "@/lib/presets";
import { toolMetadata, type BreadcrumbItem, type FaqItem, type HowToStep } from "@/lib/seo";

const ExamResizerTool = dynamic(() => import("@/components/ExamResizerTool"), {
  loading: () => (
    <div className="rounded-2xl border border-[#0F1530]/15 bg-white p-8 text-center text-sm text-[#1F2937]">
      Loading RPF Constable &amp; SI signature resizer tool…
    </div>
  ),
});

const PAGE_TITLE = "RPF Constable & SI Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your RPF Constable and SI signature online for free to the official size. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/rpf-constable-si-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const preset = EXAM_PRESETS["rpf-constable-si-signature"];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Railway", path: "/#railway" },
  { name: "RPF Constable & SI Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Sign in running handwriting with black or dark blue ink",
    text: "Sign cleanly on plain unruled white paper inside a ~50 × 20 mm box using a black or dark blue ballpoint pen. Never sign in CAPITAL or BLOCK letters.",
  },
  {
    name: "Upload your signature photo",
    text: "Capture a bright, glare-free top-down photo without shadows and choose or drop it into the RPF signature resizer tool above.",
  },
  {
    name: "Crop neatly inside the horizontal frame",
    text: "Drag and zoom inside the default 280×120 px frame (above the 140×60 px minimum; 140×60 px and 350×140 px options included) leaving clean margins.",
  },
  {
    name: "Verify 30–49 KB JPG and download",
    text: "Keep Target Size around 40 KB inside 30–49 KB, tap Brighten White Paper if indoor lighting dimmed the paper, and click Download RPF Signature JPG.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai RPF Constable & SI Signature Resizer is 100% free with unlimited downloads, no watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Cropping, white-paper brightening, and exact-KB JPEG compression all run locally in your own browser memory. Your signature never leaves your device.",
  },
  {
    question: "What is the official RPF Constable and SI signature size?",
    answer:
      "Both RPF Constable (Executive) and RPF Sub-Inspector (SI) applications on rrbapply.gov.in follow standardized RRB limits: JPG/JPEG format, 30 KB to 49 KB (with some bulletins listing up to 70 KB), and minimum 140 × 60 pixels on white unruled paper.",
  },
  {
    question: "Do RPF Constable and RPF SI have different photo or signature rules?",
    answer:
      "No—on the unified rrbapply.gov.in portal, both RPF Constable and RPF SI use the exact same rules: live camera capture for your candidate photograph and a 30–49 KB (min 140×60 px) JPG upload for your running-hand signature.",
  },
  {
    question: "Why do RPF forms reject signature uploads?",
    answer:
      "Common rejections come from signatures written in ALL CAPITAL / BLOCK letters, file sizes below 30 KB or over 49 KB, blurry crops smaller than 140×60 px, ruled paper lines behind ink, or uploading a PNG screenshot instead of JPG.",
  },
];

const specRows = [
  { label: "RPF Constable Rule (CEN)", value: "30–49 KB JPG (max 70 KB in select notices) · Min 140×60 px · White paper · Live Photo" },
  { label: "RPF Sub-Inspector (SI) Rule (CEN)", value: "30–49 KB JPG (max 70 KB in select notices) · Min 140×60 px · White paper · Live Photo" },
  { label: "Portal & Live Photo Rule", value: "rrbapply.gov.in — Live camera / QR capture in portal (no separate photo upload)" },
  { label: "Signature Format & Ink", value: "JPG / JPEG · Black or dark blue ballpoint pen (black ink recommended)" },
  { label: "Dimensions Prepared", value: "280 × 120 px crisp default (selectable 140 × 60 px min / 350 × 140 px 50×20 mm)" },
  { label: "Handwriting Requirement", value: "Running cursive handwriting only — CAPITAL / BLOCK letters are strictly prohibited" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "RRB Signature Resizer",
    href: "/rrb-signature-resizer",
    description: "Resize RRB NTPC, Group D & ALP signatures strictly within 30–49 KB JPG.",
  },
  {
    title: "RRB JE Signature Resizer",
    href: "/rrb-je-signature-resizer",
    description: "Format Railway Junior Engineer signatures to official 30–49 KB JPG.",
  },
  {
    title: "UP Police Signature Resizer",
    href: "/up-police-signature-resizer",
    description: "Format UP Police Constable & SI signatures to official UPPBPB JPG specs.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or document cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function RpfConstableSiSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      {/* Mandatory Signature-Only Live Capture Warning */}
      <div
        role="note"
        data-testid="live-capture-warning"
        className="mb-4 rounded-xl border-2 border-[#0F1530] bg-[#C8F542] px-4 py-3 text-sm font-bold text-[#0F1530]"
      >
        RPF Constable &amp; SI form mein photo live capture hoti hai (rrbapply.gov.in webcam/QR se) —
        yahan sirf signature file banani hai.
      </div>

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        RPF Constable &amp; SI Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Crop and resize your RPF Constable (Executive) and Sub-Inspector (SI) signature
        to official 30–49 KB (min 140 × 60 px) JPG privately in your browser.
      </p>

      {/* Interactive Tool at Top */}
      <div className="mt-5">
        <ExamResizerTool
          preset={preset}
          uploadTitle="Upload your RPF Constable / SI signature image"
          downloadFilename="rpf-constable-si-signature-30-49kb.jpg"
          pixelOptions={[
            { label: "280 × 120 px (Crisp 2×)", widthPx: 280, heightPx: 120 },
            { label: "350 × 140 px (50×20 mm)", widthPx: 350, heightPx: 140 },
            { label: "140 × 60 px (Min RPF)", widthPx: 140, heightPx: 60 },
          ]}
        />
      </div>

      <ExamToolSections
        preset={preset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize RPF Constable & SI Signature to 30–49 KB JPG"
        howToDescription="Step-by-step guide to crop and compress your handwritten signature for RPF Constable and Sub-Inspector (SI) recruitment on rrbapply.gov.in."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with RRB / RPF / Indian Railways. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="RPF Constable & SI Signature Rules, Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Candidates applying for{" "}
          <strong>Railway Protection Force (RPF) Constable (Executive)</strong> or{" "}
          <strong>RPF Sub-Inspector (SI)</strong> recruitment through the unified Railway
          Recruitment Boards portal{" "}
          <a
            href="https://www.rrbapply.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            rrbapply.gov.in
          </a>{" "}
          follow a shared, standardized digital upload workflow. Under updated RPF CEN
          rules, candidate photographs are captured <strong>live</strong> through your laptop
          webcam, mobile camera, or QR phone link during application submission rather than
          taken from an old studio portrait upload. That makes your{" "}
          <strong>handwritten signature JPG</strong> the primary image file you must size
          accurately before filling out your Constable or SI form.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official RPF Constable &amp; SI Signature Specs (30–49 KB, Min 140 × 60 px)
        </h3>
        <p>
          Both RPF Constable and RPF Sub-Inspector share identical portal validation rules on{" "}
          <code>rrbapply.gov.in</code>: save a clean <strong>JPG/JPEG</strong> file sized
          strictly between <strong>30 KB and 49 KB</strong> (some individual notices list a
          broader 30–70 KB window, while live portal validation enforces 30–49 KB, so keeping
          near <strong>40 KB</strong> guarantees acceptance across both). Minimum resolution
          must be at least <strong>140 × 60 pixels</strong>—PhotoBhai exports crisp{" "}
          <strong>280 × 120 px</strong> by default, or lets you pick{" "}
          <code>350 × 140 px</code> (50 × 20 mm) or exact <code>140 × 60 px</code>.
        </p>
        <p>
          Write your signature on plain, unruled white paper using a{" "}
          <strong>black or dark blue ballpoint pen</strong> (solid black ink gives cleanest
          contrast during scanning and biometric verification). Always write in natural
          running handwriting—exactly how you will sign during the Computer-Based Test
          (CBT), Physical Efficiency Test (PET), Physical Measurement Test (PMT), and
          Document Verification (DV).
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Step-by-Step: Format Your RPF Constable / SI Signature JPG
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Sign neatly inside a horizontal area:</strong> Write smoothly in running
            cursive script on blank white paper inside a ~50 × 20 mm rectangle without
            breaking letters into block capitals.
          </li>
          <li>
            <strong>Shoot a sharp, shadow-free photo:</strong> Hold your smartphone camera
            directly overhead in bright daylight with flash turned off so the strokes appear
            crisp and dark against plain white paper.
          </li>
          <li>
            <strong>Upload and crop tightly:</strong> Pick your image above, drag and zoom so
            your complete signature sits centered inside the horizontal frame with narrow,
            balanced white borders.
          </li>
          <li>
            <strong>Whiten paper &amp; verify 30–49 KB:</strong> Tap{" "}
            <em>Brighten White Paper</em> if indoor lighting gave the sheet a greyish tint,
            keep Target Size around <strong>40 KB</strong>, and click{" "}
            <em>Download RPF Signature JPG</em>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Why RPF Applications Reject Signature Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Signature written in ALL CAPITAL / BLOCK letters:</strong> RPF Constable
            and SI notifications strictly ban disconnected capital or block-letter signatures,
            which can trigger automatic rejection during scrutiny or PET/DV identity checks.
          </li>
          <li>
            <strong>File size below 30 KB or over 49 KB:</strong> Using a generic 10–20 KB
            SSC resizer causes immediate upload errors on <code>rrbapply.gov.in</code>, while
            raw camera snapshots exceed the upper KB ceiling.
          </li>
          <li>
            <strong>Ruled notebook lines, shadows, or faint ink:</strong> Background stripes,
            finger shadows, or light ink lower legibility and fail verification audits.
          </li>
          <li>
            <strong>Wrong file format or vertical orientation:</strong> Never upload a PNG,
            WebP, or sideways photo; export a clean horizontal JPG.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Live Photo Rules &amp; Final Check for Constable and SI Candidates
        </h3>
        <p>
          During live photograph capture inside <code>rrbapply.gov.in</code>, stand in front
          of a plain light wall wearing dark or contrasting clothing, face even front lighting,
          look straight into the lens with a neutral expression, and remove caps, dark glasses,
          and masks (never point your camera at a printed photo or phone screen).
        </p>
        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Constable vs SI Check &amp; Pre-Submit Verification
        </h3>
        <p>
          Whether you apply for <strong>RPF Constable (CEN 02/2024 or later)</strong>,{" "}
          <strong>RPF Sub-Inspector (CEN 01/2024 or later)</strong>, or both exams on the
          same Railway account, the portal enforces the exact same signature box rules.
          Wait until your live webcam or smartphone QR photograph previews cleanly inside the
          dashboard before submitting.
        </p>
        <p>
          Before clicking final submit for RPF Constable or RPF SI, open your downloaded{" "}
          <code>rpf-constable-si-signature-30-49kb.jpg</code> once in your phone gallery to
          confirm four checks: horizontal alignment without clipped letters or faded strokes,
          zero notebook grid lines or corner shadows, pixel size at least 140 × 60 px, and
          file size strictly between 30 KB and 49 KB (never below 30 KB, since low-KB files
          auto-reject). Keep a clean backup copy alongside your registration credentials if
          you also apply for RRB NTPC, JE, or Technician drives, and always verify your
          exact CEN bulletin on <code>rrbapply.gov.in</code>. Every crop, background
          brightening step, and exact-KB compression executes 100% locally in your browser
          with zero server uploads.
        </p>
      </ExamToolSections>
    </div>
  );
}
