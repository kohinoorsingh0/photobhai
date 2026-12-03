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
      Loading SSC signature resizer tool…
    </div>
  ),
});

const PAGE_TITLE = "SSC Signature Resizer 10-20 KB — Free Online";
const PAGE_DESCRIPTION =
  "Resize your SSC CGL, CHSL, MTS and GD signature to 10–20 KB, 140x60 px online for free. No signup, your file never leaves your browser. Download in seconds.";
const PAGE_SLUG = "/ssc-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const preset = EXAM_PRESETS["ssc-signature"];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "SSC", path: "/#ssc" },
  { name: "SSC Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Sign on plain white unruled paper",
    text: "Use a black or dark blue ballpoint or gel pen on clean white A4 paper without lines. Sign naturally in running hand rather than capital block letters.",
  },
  {
    name: "Click a clear photo or scan",
    text: "Hold your phone camera straight above the signature in bright daylight so there are no shadows or skew, then upload the image using Choose File or drag-and-drop.",
  },
  {
    name: "Crop inside the 140x60 aspect frame",
    text: "Drag the signature into the horizontal crop box and use pinch or the zoom slider so your full signature fits cleanly with a small white margin.",
  },
  {
    name: "Adjust target KB between 10 and 20 KB",
    text: "Keep the target size around 15 KB inside the 10–20 KB limit and optionally use Brighten White Paper if your phone photo looks greyish.",
  },
  {
    name: "Download and verify before uploading",
    text: "Tap Download SSC Signature JPG, confirm the output reads 140x60 px and 10–20 KB, and upload it directly on the ssc.gov.in application form.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes, PhotoBhai SSC Signature Resizer is 100% free with unlimited downloads and no watermark. You do not need to register, log in, or pay anything to resize your SSC CGL, CHSL, MTS, or GD signature.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, white-paper contrast adjustment, and KB compression runs completely inside your own browser using HTML5 Canvas. Your signature image never leaves your phone or computer.",
  },
  {
    question: "What is the official SSC signature size?",
    answer:
      "The official ssc.gov.in portal requires a scanned signature in JPEG/JPG format between 10 KB and 20 KB. Most SSC notices specify 4.0 cm × 2.0 cm (commonly 140 × 60 px), while a few recent notices mention 6.0 cm × 2.0 cm — always confirm in your exam notice.",
  },
  {
    question: "My signature was rejected — what do I check?",
    answer:
      "Check four common causes: file size outside 10–20 KB, non-JPG format (like PNG renamed manually), blurry or miniature signature text, or signing entirely in CAPITAL letters. Re-crop cleanly on plain white paper and download a fresh JPG.",
  },
  {
    question: "Can I use this on my phone?",
    answer:
      "Yes. The cropper works smoothly on mobile screens down to 360px width. You can drag your signature with one finger, pinch with two fingers or slide the zoom bar, and download the finished JPG straight to your phone gallery.",
  },
];

const specRows = [
  { label: "Exam / Portal", value: "SSC CGL, CHSL, MTS, GD, CPO, JE (ssc.gov.in)" },
  { label: "File Format", value: "JPG / JPEG" },
  { label: "File Size Limit", value: "10 KB to 20 KB" },
  { label: "Digital Dimensions", value: "140 × 60 px (horizontal aspect ratio)" },
  {
    label: "Physical Box Size",
    value: "4.0 cm × 2.0 cm (6.0 cm × 2.0 cm in select notices)",
  },
  { label: "Paper & Ink", value: "Black or dark blue pen on plain white unruled paper" },
  { label: "Photo Upload Rule", value: "Live capture via webcam/mobile camera in SSC form" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "RRB Signature Resizer",
    href: "/rrb-signature-resizer",
    description: "Resize Railway NTPC, Group D and ALP signatures to official RRB KB & pixel limits.",
  },
  {
    title: "UP Police Signature Resizer",
    href: "/up-police-signature-resizer",
    description: "Prepare UP Police Constable & SI signature files cleanly within portal limits.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Hit exact 20 KB, 50 KB, 100 KB, or 200 KB targets for general exam uploads.",
  },
  {
    title: "Add Name & Date on Photo",
    href: "/add-name-date-on-photo",
    description: "Stamp candidate name and date of photo on a white strip for exams that require it.",
  },
];

export default function SscSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      {/* Mandatory top live-capture warning */}
      <div
        role="note"
        className="mb-4 rounded-xl border-2 border-[#0F1530] bg-[#C8F542] px-4 py-3 text-sm font-bold text-[#0F1530]"
      >
        SSC form mein photo live capture hoti hai — yahan sirf signature file banani hai.
      </div>

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        SSC Signature Resizer 10–20 KB Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Crop and compress your SSC CGL, CHSL, MTS, and GD signature to exact 140 × 60 px
        and 10–20 KB JPG right inside your browser.
      </p>

      {/* Interactive Tool at Top */}
      <div className="mt-5">
        <ExamResizerTool
          preset={preset}
          uploadTitle="Upload your SSC signature image"
          downloadFilename="ssc-signature-140x60.jpg"
        />
      </div>

      <ExamToolSections
        preset={preset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize SSC Signature to 10–20 KB and 140×60 px"
        howToDescription="Step-by-step instructions to crop and compress your handwritten signature for SSC CGL, CHSL, MTS, and GD online forms."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with SSC. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="SSC CGL, CHSL, MTS & GD Signature Guide (Official Rules & Fix Tips)"
      >
        <p>
          Every Staff Selection Commission application on the updated{" "}
          <strong>ssc.gov.in</strong> One-Time Registration (OTR) and exam portal checks
          your uploaded signature strictly before allowing form submission. Unlike older
          cycles where candidates uploaded both a passport photograph file and a signature
          file, current SSC forms capture your photograph live through a webcam or phone
          camera. That makes your <strong>scanned signature JPG</strong> the main image
          file you need to prepare carefully in advance.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. SSC CGL, CHSL, MTS &amp; GD Signature Rules
        </h3>
        <p>
          Across SSC CGL, SSC CHSL, SSC MTS, and SSC GD Constable notifications, the
          Commission follows a consistent format for signature uploads. Your file must
          be a genuine <strong>JPEG/JPG</strong> image whose file size stays strictly
          between <strong>10 KB and 20 KB</strong>. If the file is 9.8 KB or 20.3 KB, the
          upload validator blocks it immediately. For digital dimensions, a{" "}
          <strong>140 × 60 px</strong> horizontal frame (matching the classic 4.0 cm × 2.0
          cm proportion) keeps the signature sharp and legible inside the portal preview
          box. Note that a few recent SSC notices print a 6.0 cm × 2.0 cm guideline box;
          however, the 10–20 KB JPEG rule remains mandatory in all cases, so always check
          the annexure of the specific notification you are filling out.
        </p>
        <p>
          Sign on <strong>plain white, unruled paper</strong> using a dark black or dark
          blue ink pen. Do not use pencil, red ink, green ink, or ruled notebook pages.
          Keep your signature horizontal and natural—exactly as you will sign on the
          attendance sheet at the exam centre.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Step-by-Step: How to Create Your SSC Signature File
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Write cleanly on white paper:</strong> Put a plain white sheet on a
            flat table in bright daylight and sign once with firm strokes so the ink is
            dark and continuous.
          </li>
          <li>
            <strong>Take a straight photo:</strong> Hold your smartphone camera directly
            above the signature (not at an angle) and avoid casting your hand or phone
            shadow across the paper.
          </li>
          <li>
            <strong>Upload to PhotoBhai:</strong> Tap <em>Choose File</em> or drag your
            image into the box above. Your file stays on your own device and is processed
            locally with HTML5 Canvas.
          </li>
          <li>
            <strong>Crop to 140 × 60 px:</strong> Drag the signature into the locked
            horizontal rectangle and pinch or slide the zoom control so the signature
            fills around 75–85% of the box with clean white margin around all edges.
          </li>
          <li>
            <strong>Set KB and paper contrast:</strong> Leave the target slider near 15 KB
            (safely in the middle of 10–20 KB). If indoor lighting made the background
            look dull or grey, tap <em>Brighten White Paper</em> or raise ink contrast
            slightly.
          </li>
          <li>
            <strong>Download and verify:</strong> Click{" "}
            <em>Download SSC Signature JPG</em>, confirm the preview says 140×60 and
            between 10–20 KB, and upload it on ssc.gov.in.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Common Reasons SSC Rejects Signatures
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Signature written in CAPITAL / BLOCK letters:</strong> SSC
            notifications explicitly warn that signatures written entirely in capital
            letters (for example, &ldquo;RAHUL KUMAR&rdquo; in separate uppercase blocks)
            are treated as invalid and can lead to rejection during scrutiny.
          </li>
          <li>
            <strong>File size too small or too large:</strong> Many generic mobile
            compressors shrink a 140 × 60 px image down to 3–6 KB, which fails the 10 KB
            minimum check, while raw camera photos exceed 20 KB. PhotoBhai keeps the final
            JPEG cleanly inside 10–20 KB.
          </li>
          <li>
            <strong>Miniature or blurry signature:</strong> Leaving huge empty margins
            around a tiny scribble makes the signature unreadable after resizing. Crop
            tightly around the signature while preserving a neat border.
          </li>
          <li>
            <strong>Wrong file format or renamed extension:</strong> Simply renaming a
            <code>.png</code> or <code>.webp</code> file to <code>.jpg</code> in a file
            manager often triggers portal upload errors. PhotoBhai encodes a real JPEG
            file directly from canvas.
          </li>
          <li>
            <strong>Ruled lines, dark shadows, or rotated scan:</strong> Vertical or
            upside-down signatures and dark grey backgrounds cause verification issues.
            Always keep the signature horizontal and legible.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. About Live Photo Capture in SSC Forms
        </h3>
        <p>
          In the current SSC application workflow, candidates do not upload a pre-saved
          passport photograph file during form submission. Instead, the portal opens your
          laptop webcam or mobile camera (or the official SSC capture flow) to take a live
          photograph in real time. To avoid photo rejection during live capture, sit in
          front of a plain white or light-coloured wall with even front lighting on your
          face—never sit with a bright window behind you. Keep your head straight, look
          directly into the camera with both ears visible, keep a neutral expression, and
          remove caps, sunglasses, masks, or reflective spectacles. Once your live photo
          is captured inside the form, simply upload the 140 × 60 px, 10–20 KB signature
          JPG you prepared here to finish your application cleanly.
        </p>
      </ExamToolSections>
    </div>
  );
}
