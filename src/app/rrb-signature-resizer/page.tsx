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
      Loading RRB signature resizer tool…
    </div>
  ),
});

const PAGE_TITLE = "RRB Signature Resizer 30-49 KB — Free Online";
const PAGE_DESCRIPTION =
  "Resize your RRB NTPC, Group D and ALP signature to 30–49 KB, min 140x60 px, online for free. No signup, your file never leaves your browser. Download now.";
const PAGE_SLUG = "/rrb-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const preset = EXAM_PRESETS["rrb-signature"];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Railway", path: "/#railway" },
  { name: "RRB Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Sign with black ink on plain white paper",
    text: "Use a black ink ballpoint or gel pen on clean unruled white paper in running handwriting. Avoid writing your name in separate capital block letters.",
  },
  {
    name: "Upload your signature photo",
    text: "Take a straight, shadow-free photo in good lighting and upload it via Choose File or drag-and-drop. Everything processes locally in your browser.",
  },
  {
    name: "Crop cleanly inside the horizontal frame",
    text: "Drag and zoom so your full signature fills the horizontal box cleanly with an even white border around all edges.",
  },
  {
    name: "Keep file size between 30 KB and 49 KB",
    text: "Leave the target slider around 40 KB—never below 30 KB and never above 49 KB—and check the warning indicator if you adjust manually.",
  },
  {
    name: "Download JPG for rrbapply.gov.in",
    text: "Click Download RRB Signature JPG, confirm the output shows 280×120 px (above the 140×60 px minimum) and 30–49 KB, and upload it on the RRB form.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai RRB Signature Resizer is completely free to use with no signup, no daily limit, and no watermark on your downloaded signature JPG.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. All image cropping, contrast tuning, and KB compression run strictly inside your browser on your own phone or computer. Your signature file is never transmitted to any server.",
  },
  {
    question: "What is the official RRB signature size?",
    answer:
      "Recent Railway Recruitment Board notifications (CEN 06/2026 and 07/2026 on rrbapply.gov.in) require a JPEG/JPG signature between 30 KB and 49 KB with minimum dimensions of 140 × 60 pixels.",
  },
  {
    question: "Why does RRB need a minimum 30 KB?",
    answer:
      "RRB enforces a 30 KB floor so candidates do not upload tiny, heavily compressed, or unreadable thumbnails that fail biometric and attendance verification. Files under 30 KB are rejected automatically by the upload validator.",
  },
  {
    question: "Can I use this on my phone?",
    answer:
      "Yes. The tool is mobile-first for 360px+ screens. You can drag with one finger, pinch or use the zoom slider, verify the 30–49 KB output badge, and download straight to your phone.",
  },
];

const specRows = [
  { label: "Exam / Portal", value: "RRB NTPC, Group D, ALP, Technician, JE (CEN 06/2026, 07/2026)" },
  { label: "File Format", value: "JPG / JPEG" },
  { label: "File Size Limit", value: "30 KB minimum to 49 KB maximum" },
  { label: "Dimensions", value: "Minimum 140 × 60 px (Tool outputs crisp 280 × 120 px)" },
  { label: "Paper & Ink", value: "Black ink pen on plain white paper, running handwriting" },
  { label: "Photo Upload Rule", value: "Live capture inside rrbapply.gov.in portal (no photo file upload)" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "SSC Signature Resizer",
    href: "/ssc-signature-resizer",
    description: "Resize SSC CGL, CHSL, MTS & GD signatures to 10–20 KB and 140×60 px JPG.",
  },
  {
    title: "UP Police Signature Resizer",
    href: "/up-police-signature-resizer",
    description: "Format UP Police Constable & SI signature files for UPPBPB application portals.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or document image to exact 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
  {
    title: "Image to PDF",
    href: "/image-to-pdf",
    description: "Combine admit cards, marksheets, or certificates into a single client-side PDF.",
  },
];

export default function RrbSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      {/* Mandatory top live-capture warning */}
      <div
        role="note"
        className="mb-4 rounded-xl border-2 border-[#0F1530] bg-[#C8F542] px-4 py-3 text-sm font-bold text-[#0F1530]"
      >
        RRB form (CEN 06/2026, 07/2026) mein photo live capture hoti hai — yahan sirf signature file banani hai.
      </div>

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        RRB Signature Resizer 30–49 KB Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your RRB NTPC, Group D, and ALP scanned signature strictly inside
        30–49 KB (min 140 × 60 px) JPG directly in your browser.
      </p>

      {/* Interactive Tool at Top */}
      <div className="mt-5">
        <ExamResizerTool
          preset={preset}
          uploadTitle="Upload your RRB signature image"
          downloadFilename="rrb-signature-30-49kb.jpg"
        />
      </div>

      <ExamToolSections
        preset={preset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize RRB Signature to 30–49 KB (Min 140×60 px)"
        howToDescription="Step-by-step instructions to prepare a valid 30–49 KB JPG signature for RRB NTPC, Group D, and ALP online forms."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with RRB / Indian Railways. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="RRB NTPC, Group D & ALP Signature Rules (30–49 KB Guide)"
      >
        <p>
          Railway Recruitment Board applications on{" "}
          <strong>rrbapply.gov.in</strong> (including CEN 06/2026 and CEN 07/2026 cycles
          for RRB NTPC, Group D, ALP, and Technician) follow a strict two-part upload
          process. First, your passport photograph is captured <strong>live</strong>{" "}
          through your computer webcam or mobile camera flow inside the portal. Second,
          your <strong>scanned signature</strong> must be uploaded as a separate JPEG/JPG
          image file that passes strict minimum and maximum size checks.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official RRB NTPC, Group D &amp; ALP Signature Rules
        </h3>
        <p>
          Unlike portals that only enforce an upper limit, RRB checks both ends of the
          file size range. Your signature image must be in <strong>JPG/JPEG</strong>{" "}
          format, strictly between <strong>30 KB and 49 KB</strong>, and at least{" "}
          <strong>140 × 60 pixels</strong> in resolution. To keep signature strokes
          crisp without exceeding the 49 KB cap, PhotoBhai outputs{" "}
          <strong>280 × 120 px</strong> by default—double the 140 × 60 minimum while
          preserving the exact horizontal 7:3 proportion.
        </p>
        <p>
          Sign with a <strong>black ink pen</strong> on clean, unruled white paper in
          your natural running handwriting. Do not use blue glitter pens, pencils, or
          lined notebook pages, and never write your signature in separate capital block
          letters.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Why the 30 KB Minimum Matters (Too-Small Files Get Rejected Too)
        </h3>
        <p>
          Many candidates assume &ldquo;smaller is always better&rdquo; and shrink
          their signature to 12 KB or 18 KB using a generic compressor. On the RRB
          portal, any file under <strong>30 KB</strong> fails validation immediately.
          The reason is legibility: over-compressed or tiny images create jagged edges
          that become unreadable on printed admit cards and biometric verification
          sheets. At the same time, going even 1 KB above <strong>49 KB</strong>{" "}
          (for example, 50.2 KB) triggers an instant upload error. PhotoBhai shows both
          limits clearly and targets <strong>40 KB</strong> right in the safe middle,
          raising an immediate warning if you adjust below 30 KB or above 49 KB.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: How to Prepare Your RRB Signature File
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Sign neatly on white paper:</strong> Place an unruled white sheet on
            a flat surface in good daylight and sign once horizontally using black ink.
          </li>
          <li>
            <strong>Capture straight from above:</strong> Keep your phone camera parallel
            to the paper so the signature is not tilted or covered by shadow.
          </li>
          <li>
            <strong>Upload to PhotoBhai:</strong> Tap <em>Choose File</em> or drag your
            image into the box above. Processing happens locally in your browser—nothing
            is uploaded.
          </li>
          <li>
            <strong>Frame the signature:</strong> Drag and zoom so your full signature
            sits comfortably inside the horizontal crop frame without touching the edges.
          </li>
          <li>
            <strong>Check size and clarity:</strong> Keep the target slider around 40 KB
            (within 30–49 KB). If your paper looks greyish, tap{" "}
            <em>Brighten White Paper</em> or nudge ink contrast up slightly.
          </li>
          <li>
            <strong>Download JPG:</strong> Tap <em>Download RRB Signature JPG</em>,
            confirm the preview displays 30–49 KB and 280×120 px, and upload it on
            rrbapply.gov.in.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons RRB Rejects Signatures (and How to Avoid Them)
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>File under 30 KB or over 49 KB:</strong> Even 29.5 KB or 49.6 KB can
            fail the portal validator. Keep your output comfortably inside 32–46 KB.
          </li>
          <li>
            <strong>Signature in CAPITAL letters:</strong> Writing your full name in
            separate uppercase letters violates Railway Recruitment Board signature
            guidelines and risks candidature cancellation.
          </li>
          <li>
            <strong>Blurry, smudged, or miniature strokes:</strong> Leaving huge blank
            margins makes the actual signature tiny inside the box. Crop snugly around
            your signature with a balanced white border.
          </li>
          <li>
            <strong>Wrong image format:</strong> Screenshots saved as PNG or WhatsApp
            WebP files renamed to <code>.jpg</code> fail format checks. Always export a
            genuine JPEG file.
          </li>
          <li>
            <strong>Uploading an old photo file instead of live capture:</strong>{" "}
            Remember that RRB portals require live camera capture with a plain light
            background and clear visibility of your face—never hold your phone up to a
            printed photo during live capture.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Live Photo Capture Tips for RRB CEN 06/2026 &amp; 07/2026 Forms
        </h3>
        <p>
          Even though you do not upload a separate passport photo file on the updated
          RRB application portal, your live photograph still determines whether your
          application passes automated liveness and Aadhaar matching checks. Sit in a
          well-lit room facing a window or bright white light so there are no harsh
          shadows under your eyes or chin. Stand or sit in front of a plain white or
          off-white wall, and wear a dark or coloured shirt or kurta so your shoulders
          contrast clearly against the background. Remove caps, hats, mufflers, masks,
          and tinted or reflective spectacles before starting the live camera step.
        </p>
        <p>
          For best results when capturing your handwritten signature on a smartphone
          before coming to this page, avoid turning on the phone flash directly over
          glossy paper, because flash glare creates a bright white hotspot right over
          the ink. Instead, shoot near natural window light from two to three feet
          above the sheet, crop out the table edge using the interactive frame above,
          and check the live preview box before downloading. Because PhotoBhai runs
          100% locally inside your browser without uploading files to any server, you
          can re-crop and adjust the target KB as many times as you like in seconds.
        </p>
      </ExamToolSections>
    </div>
  );
}
