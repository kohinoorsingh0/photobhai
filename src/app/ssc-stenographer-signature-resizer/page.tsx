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
      Loading SSC Stenographer signature resizer tool…
    </div>
  ),
});

const PAGE_TITLE = "SSC Stenographer Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your SSC Stenographer signature online for free to the official size. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/ssc-stenographer-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const preset = EXAM_PRESETS["ssc-stenographer-signature"];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "SSC", path: "/#ssc" },
  { name: "SSC Stenographer Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Sign on plain white unruled paper",
    text: "Use a black or dark blue ballpoint or gel pen on blank white paper in running handwriting. Fill roughly 80% of a 6.0 × 2.0 cm box without writing in CAPITAL letters.",
  },
  {
    name: "Upload your signature photo",
    text: "Capture a straight, well-lit photo from directly above with no shadows and choose or drop the image into the SSC Stenographer resizer tool.",
  },
  {
    name: "Crop cleanly inside the horizontal frame",
    text: "Adjust crop and zoom inside the locked 480×160 px frame (6.0 × 2.0 cm ratio, or switch to 709×236 px / 140×60 px) so margins stay neat and balanced.",
  },
  {
    name: "Check 10–20 KB and download JPG",
    text: "Keep Target Size around 15 KB inside 10–20 KB, tap Brighten White Paper if indoor lighting dimmed the paper, and click Download SSC Stenographer Signature JPG.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai SSC Stenographer Signature Resizer is completely free to use with unlimited downloads, no account signup, and no watermarks.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. All image cropping, background brightening, and exact-KB JPEG encoding happen 100% locally inside your browser. Your signature file never leaves your phone or computer.",
  },
  {
    question: "What is the official SSC Stenographer signature size?",
    answer:
      "Official SSC Stenographer Grade C & D notifications on ssc.gov.in require a JPEG/JPG signature between 10 KB and 20 KB with dimensions of 6.0 cm × 2.0 cm (approx. 480×160 px, or 709×236 px at 300 DPI; a 140×60 px option is also provided for 4.0×2.0 cm guides).",
  },
  {
    question: "Do I need to upload a photograph for SSC Stenographer?",
    answer:
      "No. Under SSC's live-capture workflow on ssc.gov.in, your candidate photograph is captured live via your device webcam or mobile camera during form submission—only your signature JPG file needs to be prepared and uploaded.",
  },
  {
    question: "Why might my SSC Stenographer signature get rejected?",
    answer:
      "Common rejection reasons include file sizes outside 10–20 KB, miniature signatures with oversized white margins, blurred or dark phone photos, signatures written in ALL CAPITAL letters, or vertical/non-JPG files.",
  },
];

const specRows = [
  { label: "Exam / Portal", value: "SSC Stenographer Grade 'C' & Grade 'D' (ssc.gov.in)" },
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
    title: "SSC JE Signature Resizer",
    href: "/ssc-je-signature-resizer",
    description: "Crop and compress SSC Junior Engineer signatures to official 10–20 KB JPG.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or document cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function SscStenographerSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      {/* Mandatory Signature-Only Live Capture Warning */}
      <div
        role="note"
        data-testid="live-capture-warning"
        className="mb-4 rounded-xl border-2 border-[#0F1530] bg-[#C8F542] px-4 py-3 text-sm font-bold text-[#0F1530]"
      >
        SSC Stenographer form mein photo live capture hoti hai (ssc.gov.in webcam/camera se) —
        yahan sirf signature file banani hai.
      </div>

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        SSC Stenographer Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Crop and compress your SSC Stenographer Grade C &amp; D signature to official
        10–20 KB JPG directly inside your browser.
      </p>

      {/* Interactive Tool at Top */}
      <div className="mt-5">
        <ExamResizerTool
          preset={preset}
          uploadTitle="Upload your SSC Stenographer signature image"
          downloadFilename="ssc-stenographer-signature-10-20kb.jpg"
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
        howToName="How to Resize SSC Stenographer Signature to 10–20 KB JPG"
        howToDescription="Step-by-step instructions to crop and compress your handwritten signature for SSC Stenographer Grade C & D applications on ssc.gov.in."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with SSC. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="SSC Stenographer (Grade C & D) Signature Rules, Steps & Rejection Fixes"
      >
        <p>
          Candidates applying for the Staff Selection Commission&apos;s{" "}
          <strong>Stenographer Grade &lsquo;C&rsquo; &amp; Grade &lsquo;D&rsquo;</strong>{" "}
          examination through the official portal{" "}
          <a
            href="https://ssc.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            ssc.gov.in
          </a>{" "}
          complete both One-Time Registration (OTR) and the exam form under SSC&apos;s
          centralized image standards. Because the SSC portal captures your photograph{" "}
          <strong>live</strong> through your laptop webcam or smartphone camera during
          submission, you do not upload an old studio passport photo file. Your{" "}
          <strong>handwritten signature JPG</strong> is the single image file you need to
          crop cleanly and compress accurately before starting the application.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official SSC Stenographer Signature Rules (10–20 KB, 6.0 × 2.0 cm)
        </h3>
        <p>
          Official SSC Stenographer notifications on <code>ssc.gov.in</code> mandate a
          clean <strong>JPEG/JPG</strong> file sized strictly between{" "}
          <strong>10 KB and 20 KB</strong>. The prescribed physical signature frame
          measures <strong>6.0 cm (width) × 2.0 cm (height)</strong> (3:1 horizontal ratio),
          which PhotoBhai outputs at <strong>480 × 160 px</strong> by default—or{" "}
          <strong>709 × 236 px</strong> at 300 DPI, alongside a classic{" "}
          <strong>140 × 60 px</strong> option for older 4.0 × 2.0 cm checklists.
        </p>
        <p>
          Sign with a <strong>black or dark blue pen</strong> on plain white unruled A4
          paper in running handwriting. Make sure the signature is identical to how you
          will sign during Computer-Based Examination (CBE), the Stenography Skill Test,
          and final Document Verification.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Step-by-Step: Prepare Your SSC Stenographer Signature JPG
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Sign neatly on white paper:</strong> Write your signature horizontally
            in natural flow so it occupies roughly 80% of a 6 × 2 cm rectangle without
            touching any drawn border.
          </li>
          <li>
            <strong>Shoot a sharp, shadow-free photo:</strong> Hold your smartphone camera
            parallel above the sheet in bright daylight with flash turned off so the ink
            strokes look dark and clear.
          </li>
          <li>
            <strong>Crop tightly inside the horizontal box:</strong> Upload the file above
            and drag or zoom so the entire signature sits centered with slim, even white
            margins on all four sides.
          </li>
          <li>
            <strong>Clean background &amp; lock 10–20 KB:</strong> Click{" "}
            <em>Brighten White Paper</em> if warm indoor bulbs left a grey tint, leave
            Target Size near <strong>15 KB</strong>, and click{" "}
            <em>Download SSC Stenographer Signature JPG</em>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Why SSC Stenographer Forms Reject Signature Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Miniature or blurred signatures:</strong> SSC notices explicitly flag
            tiny signatures lost inside large blank white areas, as well as out-of-focus
            uploads. Always fill ~80% of the frame width with sharp ink contrast.
          </li>
          <li>
            <strong>Writing in CAPITAL / BLOCK letters:</strong> Signatures written as
            separate uppercase block letters violate SSC signature rules and can trigger
            rejection during application scrutiny.
          </li>
          <li>
            <strong>File size below 10 KB or above 20 KB:</strong> Over-compressed 5 KB
            files fail the minimum size check, while raw camera photos exceed 20 KB.
            PhotoBhai&apos;s exact-KB pass keeps every JPG inside 10–20 KB.
          </li>
          <li>
            <strong>Vertical orientation or non-JPG format:</strong> Never upload a PNG,
            WebP, or sideways photo; keep your signature strictly horizontal as a genuine
            JPG on plain white paper.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Live Photo Capture &amp; Final Check Before Submitting
        </h3>
        <p>
          When the SSC Stenographer portal prompts for live photograph capture on{" "}
          <code>ssc.gov.in</code>, sit facing even front light against a plain light-colored
          wall with your face centered and both ears visible. Remove caps, hats, masks,
          sunglasses, and spectacles before clicking capture, and never aim the camera at
          a printed photograph on paper or a phone screen.
        </p>
        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Pre-Submission Checklist for Grade C &amp; Grade D Candidates
        </h3>
        <p>
          Before clicking final submit for Stenographer Grade C or Grade D, walk through a
          fast four-point verification. First, confirm your signature stays clear and crisp
          even inside small dashboard thumbnails without broken strokes or faded blue ink.
          Second, make sure no notebook margin lines, shadows from folding paper, or stray
          pen dots sit near the corners. Third, check that your live-captured camera photo
          follows SSC Stenographer guidelines—good front illumination, plain background,
          and zero spectacles or headgear—since an unclear photo or blurry signature is the
          fastest reason for cancellation during scrutiny. Fourth, retain a backup copy of
          your downloaded <code>ssc-stenographer-signature-10-20kb.jpg</code> alongside your
          One-Time Registration credentials so you can reuse the exact compliant JPG if you
          apply for SSC CGL, CHSL, CPO, or MTS later in the year.
        </p>
        <p>
          Open your downloaded file in your gallery or file manager before uploading on{" "}
          <code>ssc.gov.in</code> to double-check that it sits horizontally, fills most
          of the rectangle, and stays strictly between 10 KB and 20 KB. Because PhotoBhai
          performs every crop, paper-whitening pass, and exact-KB JPEG compression 100%
          locally in browser memory with zero server uploads, your personal signature
          never leaves your own phone or computer.
        </p>
      </ExamToolSections>
    </div>
  );
}
