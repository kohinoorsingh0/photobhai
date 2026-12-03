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
      Loading UP Police signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "UP Police Signature Resizer 30-50 KB Online";
const PAGE_DESCRIPTION =
  "Resize your UP Police Constable and SI signature to 30–50 KB, 140x60 px, online for free. Photo is live-captured. No signup, files stay in your browser.";
const PAGE_SLUG = "/up-police-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const preset = EXAM_PRESETS["up-police-signature"];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "State Police", path: "/#state-police" },
  { name: "UP Police Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Sign on plain white unruled paper",
    text: "Use a dark black or blue ballpoint pen on blank white paper in natural running handwriting—never write your signature in ALL CAPITAL letters.",
  },
  {
    name: "Upload your signature photo",
    text: "Click a clear, shadow-free photo from straight above and upload it via Choose File or drag-and-drop. Everything processes locally inside your browser.",
  },
  {
    name: "Crop inside the 140x60 px horizontal box",
    text: "Drag and zoom your signature so it fills the horizontal 140×60 px frame cleanly with small white margins on all four sides.",
  },
  {
    name: "Verify KB limit (30–50 KB default or 5–20 KB if stated)",
    text: "Keep 40 KB selected for 30–50 KB portals, or enter 15 KB in the Target KB box if your UPPRPB notification screen asks for 5–20 KB, then download the JPG.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai UP Police Signature Resizer is 100% free with unlimited downloads, no signup, and no watermarks.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Cropping, white-paper brightening, and exact-KB compression run completely inside your own phone or computer browser. Your signature file never leaves your device.",
  },
  {
    question: "What is the official UP Police signature size?",
    answer:
      "UPPRPB Constable and SI guidelines specify a horizontal JPG/JPEG signature (140 × 60 px) on white paper in black or blue ink. Depending on the specific UP Police notification or OTR screen, portals enforce either 30–50 KB or 5–20 KB.",
  },
  {
    question: "Why do sites show 5–20 KB and 30–50 KB both?",
    answer:
      "UP Police has revised its OTR and recruitment portal validators across Constable, SI, and departmental cycles, so some official brochures list 5–20 KB (or up to 30 KB) while other upload modules ask for 30–50 KB. Always check your active uppbpb.gov.in notification and match that KB limit.",
  },
  {
    question: "Do I need to upload a photo?",
    answer:
      "In updated UP Police OTR and Constable/SI application workflows, your photograph is captured live via webcam or phone camera inside the portal—only your scanned signature JPG file needs to be prepared and uploaded manually.",
  },
];

const specRows = [
  { label: "Exam / Board", value: "UP Police Constable & SI (UPPRPB — uppbpb.gov.in)" },
  { label: "File Format", value: "JPG / JPEG" },
  {
    label: "Signature File Size",
    value: "30–50 KB (note: several UPPRPB notices/OTR modules ask 5–20 KB — check notice)",
  },
  { label: "Dimensions", value: "140 × 60 px (horizontal signature box)" },
  { label: "Paper & Ink", value: "Black or blue ballpoint pen on plain white unruled paper" },
  { label: "Photograph Rule", value: "Live webcam / camera capture inside UP Police portal" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "Bihar Police Photo & Signature Resizer",
    href: "/bihar-police-photo-signature-resizer",
    description: "Prepare CSBC Bihar Police photo plus English and Hindi signatures (15–25 KB each).",
  },
  {
    title: "SSC Signature Resizer",
    href: "/ssc-signature-resizer",
    description: "Resize SSC CGL, CHSL, MTS & GD signatures to 140×60 px and 10–20 KB JPG.",
  },
  {
    title: "RRB Signature Resizer",
    href: "/rrb-signature-resizer",
    description: "Format Railway NTPC, Group D & ALP signatures strictly inside 30–49 KB JPG.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Shrink any photo or signature to 20 KB, 50 KB, 100 KB, or 200 KB in one click.",
  },
];

export default function UpPoliceSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      {/* Mandatory Live-Capture Warning */}
      <div
        role="note"
        data-testid="live-capture-warning"
        className="mb-3 rounded-xl border-2 border-[#0F1530] bg-[#C8F542] px-4 py-3 text-sm font-bold text-[#0F1530]"
      >
        UP Police form mein photo live capture hoti hai (webcam se) — yahan sirf signature file banani hai.
      </div>

      {/* Mandatory KB Conflict Warning */}
      <div
        role="note"
        data-testid="kb-conflict-warning"
        className="mb-4 rounded-xl border border-amber-400 bg-amber-50 px-4 py-3 text-sm font-semibold text-[#0F1530]"
      >
        <p className="font-extrabold">
          UP Police Signature KB Conflict (5–20 KB vs 30–50 KB):
        </p>
        <p className="mt-1">
          Alag-alag sites aur UPPRPB circulars signature ke liye 5–20 KB ya 30–50 KB
          batate hain. Apne notification / portal par diya KB hi use karo (default
          30–50 KB set hai; agar aapke portal par 5–20 KB maanga hai to Target Size
          box mein 15 KB daal kar download karein).
        </p>
      </div>

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        UP Police Signature Resizer 30–50 KB Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Crop and resize your UP Police Constable &amp; SI handwritten signature to 140 ×
        60 px and 30–50 KB JPG right inside your browser.
      </p>

      {/* Interactive Tool at Top */}
      <div className="mt-5">
        <ExamResizerTool
          preset={preset}
          uploadTitle="Upload your UP Police signature image"
          downloadFilename="up-police-signature-140x60.jpg"
        />
      </div>

      <ExamToolSections
        preset={preset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize UP Police Signature to 30–50 KB (140×60 px)"
        howToDescription="Step-by-step instructions to prepare a clean 140×60 px JPG signature for UP Police Constable and SI online applications."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with UP Police. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="UP Police Constable & SI Signature Guide (30–50 KB vs 5–20 KB & Live Photo)"
      >
        <p>
          Uttar Pradesh Police Recruitment and Promotion Board (<strong>UPPRPB</strong>)
          applications on{" "}
          <a
            href="https://uppbpb.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            uppbpb.gov.in
          </a>{" "}
          for UP Police Constable, Sub-Inspector (SI), and One-Time Registration (OTR)
          enforce strict image validation before letting you lock your form. Because
          updated UP Police portals capture your photograph live through a webcam or
          phone camera, your <strong>scanned signature JPG</strong> is the single image
          file you must prepare accurately before starting the application.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. UP Police Constable &amp; SI Signature Rules
        </h3>
        <p>
          Your signature must be written cleanly on <strong>plain white unruled paper</strong>{" "}
          using a <strong>black or dark blue ballpoint pen</strong>. Sign in your normal
          running handwriting—the exact same signature you will write on the written
          exam attendance sheet and physical standard test forms. The portal expects a
          horizontal <strong>JPG/JPEG</strong> image sized cleanly at{" "}
          <strong>140 × 60 pixels</strong>.
        </p>
        <p>
          Regarding file size, check the upload prompt in your active recruitment
          notification carefully: some UPPRPB forms ask for <strong>30–50 KB</strong>,
          whereas OTR/Constable brochures in other cycles specify{" "}
          <strong>5–20 KB</strong> (or up to 30 KB). PhotoBhai defaults to{" "}
          <strong>40 KB</strong> inside 30–50 KB, and the numeric Target Size box lets
          you switch to <strong>15 KB</strong> in one second if your live portal
          requires 5–20 KB.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. What Live Photo Capture Means in UP Police Forms
        </h3>
        <p>
          Many applicants waste time resizing an old studio passport photo only to
          discover that the UP Police OTR or recruitment form activates their device
          camera to take a <strong>live photograph via webcam</strong>. Sit facing a
          bright natural light source or white bulb in front of a plain light-coloured
          wall. Look straight into the camera lens with both ears clearly visible and a
          neutral expression—do not wear caps, masks, dark glasses, or tinted
          spectacles. Never try to point your webcam at a printed photograph or another
          phone screen, as live capture verification checks for real-time presence.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: How to Create Your UP Police Signature JPG
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Sign on clean white paper:</strong> Avoid lined registers or rough
            notebooks. Write once horizontally with firm, unbroken ink strokes.
          </li>
          <li>
            <strong>Take a straight photo in bright light:</strong> Hold your camera
            directly above the signature without flash glare or hand shadows.
          </li>
          <li>
            <strong>Upload to PhotoBhai:</strong> Tap <em>Choose File</em> or drag your
            image into the box above. Everything runs locally in your browser without
            uploading to any server.
          </li>
          <li>
            <strong>Crop to 140 × 60 px:</strong> Drag and zoom so your full signature
            sits centered inside the horizontal box with balanced white space around all
            four edges.
          </li>
          <li>
            <strong>Set KB and clean up paper background:</strong> Leave Target Size at
            40 KB for 30–50 KB notices (or enter 15 KB for 5–20 KB notices), tap{" "}
            <em>Brighten White Paper</em> if the sheet looks grey, and click{" "}
            <em>Download UP Police Signature JPG</em>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons UP Police Forms Reject Signatures
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Mismatching the portal&apos;s KB bracket:</strong> Uploading a 12 KB
            file on a 30–50 KB validator—or a 38 KB file on a 5–20 KB validator—causes
            immediate rejection. Always read the live upload screen message.
          </li>
          <li>
            <strong>Signing in ALL CAPITAL / BLOCK letters:</strong> Writing your name in
            separate capital letters violates UPPRPB signature standards and risks
            form rejection.
          </li>
          <li>
            <strong>Blurry, miniature, or tilted scans:</strong> Cropping too loosely
            leaves tiny unreadable ink strokes at 140 × 60 px, while angled phone shots
            make the signature slanted.
          </li>
          <li>
            <strong>Wrong file format or OTR lock errors:</strong> Screenshots saved as
            PNG or renamed WebP files fail validation. Because UP Police OTR profiles
            reuse your uploaded signature across multiple posts, double-check the
            downloaded JPG preview in your phone gallery before locking your OTR.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. UP Police OTR Profile &amp; Mobile Scanning Tips
        </h3>
        <p>
          Once you upload your signature during UP Police One-Time Registration (OTR),
          that same signature file is carried forward into future Constable, Sub-Inspector
          (SI), Radio Operator, and Computer Operator applications on{" "}
          <strong>uppbpb.gov.in</strong>. Taking an extra thirty seconds to get a crisp,
          cleanly cropped image now prevents problems later during admit card printing
          and document verification.
        </p>
        <p>
          If you are preparing your signature on a smartphone without a scanner, place
          the white paper near an open window in daylight, disable your phone flash so
          glossy ballpoint ink does not reflect white spots, and hold the phone flat
          parallel to the table. Use PhotoBhai&apos;s pinch-to-zoom cropper to trim off
          all desk edges and keep a slim white border around your signature. Every crop,
          contrast enhancement, and exact-KB compression step runs 100% inside your own
          browser memory—your signature is never uploaded to any external server.
        </p>
      </ExamToolSections>
    </div>
  );
}
