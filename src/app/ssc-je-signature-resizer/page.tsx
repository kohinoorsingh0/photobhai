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
      Loading SSC JE signature resizer tool…
    </div>
  ),
});

const PAGE_TITLE = "SSC JE Signature Resizer Online — Free";
const PAGE_DESCRIPTION =
  "Resize your SSC JE signature to the official size online for free. Check the exact KB and pixels in the guide. No signup, your file never leaves your browser.";
const PAGE_SLUG = "/ssc-je-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const preset = EXAM_PRESETS["ssc-je-signature"];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "SSC", path: "/#ssc" },
  { name: "SSC JE Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Draw a clean box or sign on plain white paper",
    text: "Use a black or dark blue ink pen on plain white unruled paper in running handwriting. Make sure your signature covers about 80% of the box width without capital block letters.",
  },
  {
    name: "Upload your signature photo",
    text: "Click a straight, bright, shadow-free photo from directly above and upload it via Choose File or drag-and-drop inside your browser.",
  },
  {
    name: "Crop cleanly inside the horizontal frame",
    text: "Drag and zoom inside the locked 480×160 px frame (6.0 × 2.0 cm ratio, or switch to 709×236 px / 140×60 px) leaving a balanced white border.",
  },
  {
    name: "Verify 10–20 KB and download JPG",
    text: "Keep Target Size around 15 KB inside 10–20 KB, tap Brighten White Paper if indoor lighting made the background greyish, and click Download SSC JE Signature JPG.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai SSC JE Signature Resizer is 100% free with unlimited downloads, no watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, paper-brightening step, and binary-search JPG compression executes strictly inside your own browser memory. Your signature file never leaves your device.",
  },
  {
    question: "What is the official SSC JE signature size?",
    answer:
      "Official SSC Junior Engineer (JE) notices on ssc.gov.in require a JPEG/JPG signature between 10 KB and 20 KB with dimensions of 6.0 cm × 2.0 cm (approx. 480×160 px, or 709×236 px at 300 DPI; 140×60 px is also selectable for 4.0×2.0 cm references).",
  },
  {
    question: "Do I need to upload a photo for SSC JE?",
    answer:
      "No. On the updated ssc.gov.in portal, SSC JE captures your photograph live using your computer webcam or mobile phone camera during application submission—only your signature JPG file needs to be uploaded.",
  },
  {
    question: "My SSC JE signature was rejected — what do I check?",
    answer:
      "Check four common causes: file size outside 10–20 KB, PNG/WebP format instead of real JPG, a miniature signature surrounded by large empty margins, or signing in ALL CAPITAL letters. Re-crop tightly on plain white paper and download a fresh JPG.",
  },
];

const specRows = [
  { label: "Exam / Portal", value: "SSC Junior Engineer (JE) — Civil, Mechanical & Electrical (ssc.gov.in)" },
  { label: "Photo Rule", value: "Live capture via webcam / mobile camera in SSC portal (no photo file upload)" },
  { label: "Signature Format", value: "JPG / JPEG" },
  { label: "Signature File Size", value: "10 KB to 20 KB" },
  { label: "Signature Dimensions", value: "6.0 cm × 2.0 cm (480×160 px default / 709×236 px @ 300 DPI / 140×60 px option)" },
  { label: "Background & Ink", value: "Plain white unruled paper, black or dark blue pen (no CAPITAL letters)" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "SSC Signature Resizer",
    href: "/ssc-signature-resizer",
    description: "Resize SSC CGL, CHSL, MTS & GD signatures to 10–20 KB and 140×60 px JPG.",
  },
  {
    title: "SSC CPO Signature Resizer",
    href: "/ssc-cpo-signature-resizer",
    description: "Format SSC CPO (SI in Delhi Police & CAPF) signatures cleanly in 10–20 KB.",
  },
  {
    title: "RRB JE Signature Resizer",
    href: "/rrb-je-signature-resizer",
    description: "Resize Railway Junior Engineer (RRB JE) signatures to official RRB limits.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or document cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function SscJeSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      {/* Mandatory Signature-Only Live Capture Warning */}
      <div
        role="note"
        data-testid="live-capture-warning"
        className="mb-4 rounded-xl border-2 border-[#0F1530] bg-[#C8F542] px-4 py-3 text-sm font-bold text-[#0F1530]"
      >
        SSC JE form mein photo live capture hoti hai (ssc.gov.in webcam/camera se) —
        yahan sirf signature file banani hai.
      </div>

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        SSC JE Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Crop and compress your SSC Junior Engineer (Civil, Mechanical, Electrical)
        signature to official 10–20 KB JPG directly inside your browser.
      </p>

      {/* Interactive Tool at Top */}
      <div className="mt-5">
        <ExamResizerTool
          preset={preset}
          uploadTitle="Upload your SSC JE signature image"
          downloadFilename="ssc-je-signature-10-20kb.jpg"
          pixelOptions={[
            { label: "480 × 160 px (6×2 cm)", widthPx: 480, heightPx: 160 },
            { label: "709 × 236 px (300 DPI)", widthPx: 709, heightPx: 236 },
            { label: "140 × 60 px (Classic)", widthPx: 140, heightPx: 60 },
          ]}
        />
      </div>

      <ExamToolSections
        preset={preset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize SSC JE Signature to 10–20 KB JPG"
        howToDescription="Step-by-step instructions to crop and compress your handwritten signature for SSC Junior Engineer (JE) online forms on ssc.gov.in."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with SSC. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="SSC JE (Junior Engineer) Signature Rules, Steps & Rejection Fixes"
      >
        <p>
          Engineering graduates and diploma holders applying for the Staff Selection
          Commission&apos;s{" "}
          <strong>Junior Engineer (SSC JE — Civil, Mechanical, and Electrical)</strong>{" "}
          examination through{" "}
          <a
            href="https://ssc.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            ssc.gov.in
          </a>{" "}
          must follow SSC&apos;s updated One-Time Registration (OTR) and application
          upload workflow. Just like SSC CGL, CHSL, and CPO, the SSC JE portal captures
          your passport photograph <strong>live</strong> via your webcam or smartphone
          camera rather than accepting a saved studio photo upload. That leaves your{" "}
          <strong>scanned signature JPG</strong> as the sole image file you need to
          crop and compress accurately before filling out the form.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official SSC JE Signature Rules (10–20 KB, 6.0 × 2.0 cm)
        </h3>
        <p>
          In recent SSC Junior Engineer notifications on <code>ssc.gov.in</code>, the
          Commission requires a genuine <strong>JPEG/JPG</strong> signature file
          strictly between <strong>10 KB and 20 KB</strong>. The official instruction
          box measures <strong>6.0 cm wide × 2.0 cm high</strong> (3:1 horizontal
          aspect ratio), which PhotoBhai prepares cleanly at{" "}
          <strong>480 × 160 px</strong> by default—or <strong>709 × 236 px</strong> at
          300 DPI, plus a classic <strong>140 × 60 px</strong> button for 4.0 × 2.0 cm
          templates.
        </p>
        <p>
          Always sign using a <strong>black or dark blue ballpoint or gel pen</strong>{" "}
          on plain white, unruled A4 paper. Keep your strokes horizontal, dark, and
          natural—your digital signature must match what you will sign on Paper I,
          Paper II, and document verification attendance sheets.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Step-by-Step: How to Create Your SSC JE Signature JPG
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Sign neatly inside a 6 × 2 cm area:</strong> On plain white paper
            in daylight, write your signature so it fills roughly 80% of the width
            without touching any drawn border line.
          </li>
          <li>
            <strong>Take a flat, glare-free phone photo:</strong> Hold your camera
            directly above the paper with flash off so there are no shadows across the
            ink.
          </li>
          <li>
            <strong>Upload and frame inside the cropper:</strong> Select your photo
            above, drag and zoom so your full signature is centered cleanly inside the
            horizontal frame with balanced white margins.
          </li>
          <li>
            <strong>Brighten background &amp; verify 10–20 KB:</strong> Tap{" "}
            <em>Brighten White Paper</em> if indoor bulbs made the white sheet look
            greyish, leave Target Size around <strong>15 KB</strong>, and click{" "}
            <em>Download SSC JE Signature JPG</em>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Why SSC JE Applications Reject Signatures
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Miniature or blurry signature:</strong> SSC notices explicitly warn
            against uploading tiny scribbles lost inside huge white margins, or blurry
            low-contrast camera photos. Fill roughly 80% of the horizontal box cleanly.
          </li>
          <li>
            <strong>Signature written in CAPITAL / BLOCK letters:</strong> Writing your
            name in separate uppercase block letters violates SSC signature rules and
            risks application rejection during scrutiny.
          </li>
          <li>
            <strong>File size under 10 KB or over 20 KB:</strong> Generic mobile tools
            often shrink small signature strips down to 4–7 KB (failing the 10 KB floor),
            while raw camera photos exceed 20 KB. PhotoBhai keeps your JPG strictly
            inside 10–20 KB.
          </li>
          <li>
            <strong>Non-JPG screenshots or rotated orientation:</strong> Never upload a
            renamed PNG/WebP screenshot or a vertical signature; always export a true
            horizontal JPG on a white background.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Live Photo Capture &amp; Final Pre-Submit Check for SSC JE
        </h3>
        <p>
          When you reach the live photograph step inside the SSC JE form on{" "}
          <code>ssc.gov.in</code>, sit facing bright front lighting against a plain
          white or light-coloured wall. Look directly at your webcam or phone camera at
          eye level with a neutral expression, and remove caps, hats, masks, dark
          glasses, and reflective spectacles. Never hold your camera up to a printed
          passport photo during live capture.
        </p>
        <h3>Final Pre-Submission Checklist for SSC JE Candidates</h3>
        <p>
          Before clicking final submit on your SSC JE (Civil, Mechanical, or Electrical)
          application form, do a quick four-point check. First, verify that your uploaded
          signature is horizontal, crisp, and legible even when viewed at small preview scale
          inside the One-Time Registration dashboard. Second, confirm that no notebook lines,
          gray paper shadows, or stray ink marks sit around the edges. Third, make sure your
          live-captured candidate photo follows SSC JE rules on lighting, plain background,
          and no spectacles or caps, since photo mismatches and blurry signatures remain the
          two quickest triggers for application rejection. Fourth, keep a backup copy of your
          resized signature saved safely alongside your OTR credentials in case you also apply
          for other SSC examinations during the same recruitment cycle.
        </p>
        <p>
          Open your downloaded <code>ssc-je-signature-10-20kb.jpg</code> once in your phone
          gallery or file manager to confirm it reads cleanly, sits horizontally, and falls
          strictly between 10 KB and 20 KB. Because every crop and exact-KB pass runs 100%
          locally inside your browser without server uploads, your signature stays completely
          private on your own device.
        </p>
      </ExamToolSections>
    </div>
  );
}
