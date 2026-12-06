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
      Loading RRB Technician signature resizer tool…
    </div>
  ),
});

const PAGE_TITLE = "RRB Technician Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your RRB Technician signature online for free to the official size. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/rrb-technician-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const preset = EXAM_PRESETS["rrb-technician-signature"];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Railway", path: "/#railway" },
  { name: "RRB Technician Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Sign inside a clean box with black ink",
    text: "Draw a 50 × 20 mm (or 35 × 20 mm) box on plain white unruled paper and sign inside in running handwriting with a black ink ballpoint pen. Never use separate CAPITAL block letters.",
  },
  {
    name: "Upload your signature photo",
    text: "Click a straight, sharp, shadow-free top-down photo in daylight and upload it via Choose File or drag-and-drop inside your browser.",
  },
  {
    name: "Crop cleanly inside the horizontal frame",
    text: "Drag and zoom inside the default 280×120 px frame (above the 140×60 px minimum; 140×60 px and 350×140 px options included) with clean margins.",
  },
  {
    name: "Verify 30–49 KB JPG and download",
    text: "Keep Target Size around 40 KB inside 30–49 KB, tap Brighten White Paper if indoor lighting dimmed the background, and click Download RRB Technician Signature JPG.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai RRB Technician Signature Resizer is 100% free with unlimited downloads, no watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, paper-brightening pass, and exact-KB JPEG compression runs strictly inside your own browser memory. Your signature file never leaves your device.",
  },
  {
    question: "What is the official RRB Technician signature size?",
    answer:
      "Official RRB Technician CEN guidelines and rrbapply.gov.in validators require a JPG/JPEG signature between 30 KB and 49 KB with minimum dimensions of 140 × 60 pixels (from a 50 mm × 20 mm or 35 mm × 20 mm box on white paper at minimum 100 DPI).",
  },
  {
    question: "Do I need to upload a photograph for RRB Technician?",
    answer:
      "No. Under recent Railway Recruitment Board CEN applications on rrbapply.gov.in, your candidate photograph is captured live using your webcam or phone front camera during form filling—only your signature JPG needs to be prepared and uploaded manually.",
  },
  {
    question: "Why do RRB Technician applications reject signature uploads?",
    answer:
      "Most rejections happen because of file sizes below 30 KB or above 49 KB, signatures written in ALL CAPITAL / BLOCK letters instead of running handwriting, faint blue ink on ruled notebook paper, dimensions smaller than 140×60 px, or PNG screenshots.",
  },
];

const specRows = [
  { label: "Exam / Portal", value: "RRB Technician (Grade I Signal & Grade III Categories) — rrbapply.gov.in" },
  { label: "Photo Rule", value: "Live capture via webcam / mobile camera inside RRB portal (no photo file upload)" },
  { label: "Signature Format", value: "JPG / JPEG" },
  { label: "Signature File Size", value: "30 KB minimum to 49 KB maximum (some initial CEN text noted 70 KB; 30–49 KB clears all)" },
  { label: "Signature Dimensions", value: "Minimum 140 × 60 px, min 100 DPI (outputs crisp 280 × 120 px; 350 × 140 px option)" },
  { label: "Ink, Paper & Style", value: "Black ink ballpoint pen on plain white paper, running cursive hand (no BLOCK letters)" },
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
    title: "RPF Constable & SI Signature Resizer",
    href: "/rpf-constable-si-signature-resizer",
    description: "Crop and compress Railway Protection Force signatures to 30–49 KB JPG.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or document cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function RrbTechnicianSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      {/* Mandatory Signature-Only Live Capture Warning */}
      <div
        role="note"
        data-testid="live-capture-warning"
        className="mb-4 rounded-xl border-2 border-[#0F1530] bg-[#C8F542] px-4 py-3 text-sm font-bold text-[#0F1530]"
      >
        RRB Technician form mein photo live capture hoti hai (rrbapply.gov.in webcam/camera se) —
        yahan sirf signature file banani hai.
      </div>

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        RRB Technician Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize and compress your RRB Technician (Grade I Signal &amp; Grade III) signature
        strictly inside official 30–49 KB (min 140 × 60 px) JPG inside your browser.
      </p>

      {/* Interactive Tool at Top */}
      <div className="mt-5">
        <ExamResizerTool
          preset={preset}
          uploadTitle="Upload your RRB Technician signature image"
          downloadFilename="rrb-technician-signature-30-49kb.jpg"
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
        howToName="How to Resize RRB Technician Signature to 30–49 KB JPG"
        howToDescription="Step-by-step instructions to crop and compress your handwritten signature for Railway Recruitment Board Technician (Grade I & III) online forms."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with RRB / Indian Railways. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="RRB Technician (Grade I & III) Signature Rules, Steps & Rejection Fixes"
      >
        <p>
          ITI certificate holders, diploma technicians, and B.Sc. electronics candidates
          applying for the Railway Recruitment Board&apos;s{" "}
          <strong>Technician Grade I Signal &amp; Technician Grade III</strong> posts via{" "}
          <a
            href="https://www.rrbapply.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            rrbapply.gov.in
          </a>{" "}
          must follow strict CEN signature specifications. Under updated Railway board
          portal flows, candidate photographs are captured <strong>live</strong> through your
          computer webcam or mobile front camera during application filling rather than
          uploaded from saved gallery portraits. That leaves your{" "}
          <strong>handwritten black-ink signature JPG</strong> as the sole manual image
          upload you need to prepare accurately before submitting the form.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official RRB Technician Signature Rules (30–49 KB, Min 140 × 60 px)
        </h3>
        <p>
          Active portal validators on <code>rrbapply.gov.in</code> require a genuine{" "}
          <strong>JPG/JPEG</strong> signature strictly between{" "}
          <strong>30 KB and 49 KB</strong>. Even though broad CEN text occasionally
          referenced up to 70 KB, files dropping below 30 KB or climbing past 49 KB get
          blocked automatically during online submission. Keeping your output near{" "}
          <strong>40 KB</strong> guarantees smooth acceptance across both strict portal
          checks and notice upper limits.
        </p>
        <p>
          Dimension guidelines instruct candidates to draw a horizontal rectangle measuring{" "}
          <strong>50 mm × 20 mm</strong> (or 35 mm × 20 mm in regional checklists) and scan
          at minimum <strong>100 DPI</strong> with pixel bounds of at least{" "}
          <strong>140 × 60 px</strong>. PhotoBhai generates a clean, razor-sharp{" "}
          <strong>280 × 120 px</strong> default output—well above the 140 × 60 px floor—and
          also offers <code>350 × 140 px</code> and exact <code>140 × 60 px</code> presets.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Step-by-Step Guide to Format Your RRB Technician Signature
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Sign in running handwriting with black ink:</strong> Draw or mark a clean
            50 × 20 mm rectangle on plain unruled white paper and sign inside using a black
            ink ballpoint pen. Keep your letters connected in normal cursive script—never
            write in separate CAPITAL or BLOCK letters.
          </li>
          <li>
            <strong>Take a straight, shadow-free phone photo:</strong> Hold your camera flat
            above the sheet in bright daylight with flash turned off so the strokes stay deep
            black without glare.
          </li>
          <li>
            <strong>Crop inside the horizontal frame:</strong> Load the file above, drag and
            zoom so your complete signature fits comfortably inside the box with slim, balanced
            white margins on all edges.
          </li>
          <li>
            <strong>Brighten white paper &amp; verify 30–49 KB:</strong> Tap{" "}
            <em>Brighten White Paper</em> if indoor bulbs made the page look grey, leave Target
            Size around <strong>40 KB</strong>, and click{" "}
            <em>Download RRB Technician Signature JPG</em>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Why RRB Technician Applications Reject Signatures
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Writing your signature in CAPITAL / BLOCK letters:</strong> Railway
            Recruitment Board CEN circulars strictly prohibit disconnected block capital
            signatures and flag them as grounds for scrutiny rejection or DV issues.
          </li>
          <li>
            <strong>File size under 30 KB or over 49 KB:</strong> Standard generic resizers
            often shrink small white-paper strips to 8–15 KB (triggering an instant error
            on <code>rrbapply.gov.in</code>), while raw camera captures exceed 49 KB.
          </li>
          <li>
            <strong>Faint blue ink, ruled notebook lines, or heavy shadows:</strong> Always
            sign with solid black ink on blank A4 or unruled paper for clean biometric legibility.
          </li>
          <li>
            <strong>Signature mismatch on CBT &amp; Document Verification days:</strong> Sign
            the exact way you will sign attendance sheets during CBT and DV to avoid
            debarment risk.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Live Photo Capture Rules &amp; Final Verification Checklist
        </h3>
        <p>
          When prompted for live photo capture on <code>rrbapply.gov.in</code>, wear dark
          or colored clothing (avoid white tops blending into a white wall), stand facing
          even front illumination against a plain light background, keep eyes wide open
          straight at the camera with zero caps, dark glasses, or masks, and never point your
          camera at a printed passport photo.
        </p>
        <p>
          Before clicking final submit for RRB Technician Grade I or Grade III, walk through
          a fast four-step final check. First, open your downloaded{" "}
          <code>rrb-technician-signature-30-49kb.jpg</code> in your phone gallery to confirm
          it stays horizontal, fills most of the frame without touching borders, and reads
          crisply even at thumbnail size. Second, confirm zero notebook grid lines, grey corner
          shadows, folded creases, or ink smudges appear on the edges. Third, verify pixel
          dimensions sit at least at 140 × 60 px (min 100 DPI sharpness) and file size stays
          strictly inside 30–49 KB so <code>rrbapply.gov.in</code> accepts it immediately.
          Fourth, double-check that your live-captured camera photo matches portal lighting
          rules and save a backup signature copy alongside your Railway credentials in case
          you also apply for RRB NTPC, JE, or RPF vacancies. Every crop, paper-whitening pass,
          and exact-KB compression executes 100% locally inside your browser without uploading
          files to any server.
        </p>
      </ExamToolSections>
    </div>
  );
}
