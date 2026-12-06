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
      Loading RRB JE signature resizer tool…
    </div>
  ),
});

const PAGE_TITLE = "RRB JE Signature Resizer Online — Free";
const PAGE_DESCRIPTION =
  "Resize your RRB JE signature to the official size online for free. Check the exact KB and pixels in the guide. No signup, your file never leaves your browser.";
const PAGE_SLUG = "/rrb-je-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const preset = EXAM_PRESETS["rrb-je-signature"];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Railway", path: "/#railway" },
  { name: "RRB JE Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Sign in running handwriting with black ink",
    text: "Use a black ink ballpoint or gel pen on plain white unruled paper inside a clean 50 × 20 mm (or 35 × 20 mm) area. Never sign in separate CAPITAL or BLOCK letters.",
  },
  {
    name: "Upload your signature photo",
    text: "Take a bright, glare-free top-down photo without shadows and upload it via Choose File or drag-and-drop inside your browser.",
  },
  {
    name: "Crop cleanly inside the horizontal frame",
    text: "Drag and zoom inside the 280×120 px default frame (above the 140×60 px minimum; 140×60 px and 350×140 px options included) leaving slim white margins.",
  },
  {
    name: "Keep size strictly within 30–49 KB and download JPG",
    text: "Leave Target Size around 40 KB (strictly inside 30–49 KB), tap Brighten White Paper if indoor light dimmed the paper, and click Download RRB JE Signature JPG.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai RRB JE Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, paper-whitening pass, and exact-KB JPEG encoding runs strictly inside your browser memory. Your signature never leaves your device.",
  },
  {
    question: "What is the official RRB JE signature size?",
    answer:
      "Official RRB Junior Engineer (JE) CEN guidelines on rrbapply.gov.in specify a JPG/JPEG signature between 30 KB and 49 KB with minimum dimensions of 140 × 60 pixels (approx. 50 mm × 20 mm or 35 mm × 20 mm box, signed with black ink on white paper).",
  },
  {
    question: "Do I need to upload a photograph for RRB JE?",
    answer:
      "No. Under recent Railway Recruitment Board CEN forms on rrbapply.gov.in, your candidate photograph is captured live via your device webcam or mobile front camera—only your handwritten signature JPG is uploaded.",
  },
  {
    question: "Why do RRB JE forms reject signature uploads?",
    answer:
      "Common causes include file size below 30 KB or above 49 KB, signatures written in ALL CAPITAL / BLOCK letters instead of running handwriting, blue/faint ink on ruled paper, blurry crops under 140×60 px, or non-JPG files.",
  },
];

const specRows = [
  { label: "Exam / Portal", value: "RRB Junior Engineer (JE — DMS, CMA, JE Engineering) — rrbapply.gov.in" },
  { label: "Photo Rule", value: "Live capture via webcam / phone camera inside RRB portal (no photo file upload)" },
  { label: "Signature Format", value: "JPG / JPEG" },
  { label: "Signature File Size", value: "30 KB minimum to 49 KB maximum (older notices up to 70 KB; 30–49 KB clears all)" },
  { label: "Signature Dimensions", value: "Minimum 140 × 60 px (outputs crisp 280 × 120 px; 350 × 140 px 50×20 mm option)" },
  { label: "Ink, Paper & Style", value: "Black ink pen on plain unruled white paper, running cursive hand (no BLOCK letters)" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "RRB Signature Resizer",
    href: "/rrb-signature-resizer",
    description: "Resize RRB NTPC, Group D & ALP signatures strictly within 30–49 KB JPG.",
  },
  {
    title: "SSC JE Signature Resizer",
    href: "/ssc-je-signature-resizer",
    description: "Format SSC Junior Engineer signatures cleanly to official 10–20 KB JPG.",
  },
  {
    title: "RRB Technician Signature Resizer",
    href: "/rrb-technician-signature-resizer",
    description: "Prepare RRB Technician (Grade I & III) signatures in 30–49 KB JPG.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or document cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function RrbJeSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      {/* Mandatory Signature-Only Live Capture Warning */}
      <div
        role="note"
        data-testid="live-capture-warning"
        className="mb-4 rounded-xl border-2 border-[#0F1530] bg-[#C8F542] px-4 py-3 text-sm font-bold text-[#0F1530]"
      >
        RRB JE form mein photo live capture hoti hai (rrbapply.gov.in webcam/camera se) —
        yahan sirf signature file banani hai.
      </div>

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        RRB JE Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Crop and resize your RRB Junior Engineer (JE) signature strictly inside official
        30–49 KB (min 140 × 60 px) JPG directly in your browser.
      </p>

      {/* Interactive Tool at Top */}
      <div className="mt-5">
        <ExamResizerTool
          preset={preset}
          uploadTitle="Upload your RRB JE signature image"
          downloadFilename="rrb-je-signature-30-49kb.jpg"
          pixelOptions={[
            { label: "280 × 120 px (Crisp 2×)", widthPx: 280, heightPx: 120 },
            { label: "350 × 140 px (50×20 mm)", widthPx: 350, heightPx: 140 },
            { label: "140 × 60 px (Min RRB)", widthPx: 140, heightPx: 60 },
          ]}
        />
      </div>

      <ExamToolSections
        preset={preset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize RRB JE Signature to 30–49 KB JPG"
        howToDescription="Step-by-step instructions to crop and compress your handwritten signature for Railway Recruitment Board Junior Engineer (RRB JE) forms."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with RRB / Indian Railways. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="RRB JE (Junior Engineer) Signature Rules, Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Engineering degree and diploma applicants filling out the Railway Recruitment
          Board&apos;s{" "}
          <strong>Junior Engineer (RRB JE — CEN)</strong> form via{" "}
          <a
            href="https://www.rrbapply.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            rrbapply.gov.in
          </a>{" "}
          must follow strict RRB signature file rules. Just like recent RRB NTPC, ALP,
          and Group D applications, the RRB JE portal captures your candidate photograph{" "}
          <strong>live</strong> using your laptop webcam or phone front camera during
          registration instead of taking a studio portrait upload. Your{" "}
          <strong>handwritten black-ink signature JPG</strong> is therefore the key personal
          image file you must resize accurately before starting the form.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official RRB JE Signature Rules (30–49 KB, Min 140 × 60 px)
        </h3>
        <p>
          Unlike SSC forms (which cap signatures at 10–20 KB), Railway Recruitment Board
          JE notifications enforce a mandatory minimum size floor: your genuine{" "}
          <strong>JPG/JPEG</strong> signature must fall strictly between{" "}
          <strong>30 KB and 49 KB</strong>. Dropping even slightly under 30 KB triggers an
          immediate portal validation rejection, and crossing 49 KB also fails the upload
          check (though select older CEN notices listed up to 70 KB, keeping inside 30–49 KB
          clears every RRB validator).
        </p>
        <p>
          For dimensions, RRB specifies a box of roughly <strong>50 mm × 20 mm</strong>{" "}
          (or 35 mm × 20 mm depending on the CEN annexure) with minimum{" "}
          <strong>140 × 60 px</strong> resolution. PhotoBhai exports a crisp{" "}
          <strong>280 × 120 px</strong> default file at <strong>40 KB</strong>—or lets you
          select <code>350 × 140 px</code> or exact <code>140 × 60 px</code>—while keeping
          file bytes safely inside 30–49 KB.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Step-by-Step: Format Your RRB JE Signature JPG
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Sign in black ink on plain white paper:</strong> Write smoothly in
            running handwriting on unruled white paper inside a 50 × 20 mm rectangle. Keep
            every letter joined naturally—do not write in separate block capitals.
          </li>
          <li>
            <strong>Photograph evenly without shadows:</strong> Hold your camera directly
            above the sheet in bright daylight with flash turned off so strokes stay solid
            black against clean white paper.
          </li>
          <li>
            <strong>Upload and frame horizontally:</strong> Open your image above and drag
            or zoom until the full signature sits neatly centered inside the horizontal
            rectangle with balanced margins.
          </li>
          <li>
            <strong>Brighten background &amp; lock 30–49 KB:</strong> Tap{" "}
            <em>Brighten White Paper</em> if indoor bulbs left a grey background cast, keep
            Target Size near <strong>40 KB</strong>, and click{" "}
            <em>Download RRB JE Signature JPG</em>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Top Reasons RRB JE Rejects Signature Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Signing in ALL CAPITAL / BLOCK letters:</strong> RRB CEN circulars
            explicitly warn that signatures written in capital or disjointed block letters
            risk immediate disqualification during scrutiny and Document Verification (DV).
          </li>
          <li>
            <strong>Using an SSC 10–20 KB compressor by mistake:</strong> Candidates
            applying for both SSC JE and RRB JE often reuse their 15 KB SSC signature on{" "}
            <code>rrbapply.gov.in</code> and get blocked by the 30 KB minimum threshold.
          </li>
          <li>
            <strong>Blue ink, ruled notebook lines, or heavy shadows:</strong> Railway
            verification software and invigilator biometric checks require crisp black ink on
            blank unruled white paper.
          </li>
          <li>
            <strong>Signature mismatch across CBT 1, CBT 2, and DV:</strong> Sign naturally
            in the exact style you will reproduce on attendance sheets at every stage of the
            selection process.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Live Photo Rules &amp; Final Check Before Submission
        </h3>
        <p>
          When the RRB JE form activates live photograph capture on{" "}
          <code>rrbapply.gov.in</code>, sit in bright front light in front of a plain light
          wall, keep both ears visible with eyes straight at the camera, and remove caps,
          masks, sunglasses, or reflective glasses. Never hold a printed passport photo in
          front of the camera during live capture.
        </p>
        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Pre-Submission Checklist for Railway JE Candidates
        </h3>
        <p>
          Before pressing final submit on your RRB JE (Junior Engineer, DMS, or CMA)
          application, walk through a quick four-point verification. First, open your
          downloaded <code>rrb-je-signature-30-49kb.jpg</code> once in your phone gallery
          or file manager to double-check that it sits horizontally, fills most of the box
          cleanly without cut-off loops, and stays readable even in small form thumbnails.
          Second, verify solid black strokes without notebook grid lines or corner shadows.
          Third, confirm pixel resolution is at least 140 × 60 pixels and byte size stays
          strictly between 30 KB and 49 KB (never under 30 KB or over 49 KB). Fourth,
          check that your live-captured camera photo has clear front lighting and save a
          backup signature copy alongside your Railway credentials for RRB NTPC or
          Technician forms. Every crop, paper-whitening pass, and exact-KB compression runs
          100% locally in your browser without uploading files to any server.
        </p>
      </ExamToolSections>
    </div>
  );
}
