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
      Loading SSC CPO signature resizer tool…
    </div>
  ),
});

const PAGE_TITLE = "SSC CPO Signature Resizer Online — Free";
const PAGE_DESCRIPTION =
  "Resize your SSC CPO signature to the official size online for free. Check the exact KB and pixels in the guide. No signup, your file never leaves your browser.";
const PAGE_SLUG = "/ssc-cpo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const preset = EXAM_PRESETS["ssc-cpo-signature"];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "SSC", path: "/#ssc" },
  { name: "SSC CPO Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Sign on plain white unruled paper",
    text: "Use a black or dark blue ballpoint or gel pen on clean white A4 paper in running handwriting. Do not write your signature in CAPITAL block letters.",
  },
  {
    name: "Upload your signature photo",
    text: "Click a straight, bright, shadow-free photo from directly above the sheet and select or drag-and-drop it into PhotoBhai inside your browser.",
  },
  {
    name: "Crop tightly inside the horizontal box",
    text: "Drag and zoom inside the locked horizontal frame (480×160 px for 6×2 cm, or switch to 140×60 px / 709×236 px) so your signature fills around 80% of the box.",
  },
  {
    name: "Keep file size between 10 KB and 20 KB",
    text: "Leave the target slider around 15 KB inside the 10–20 KB limit, use Brighten White Paper if indoor light made the paper grey, and download your JPG.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai SSC CPO Signature Resizer is 100% free with unlimited downloads, no watermarks, and no signup required.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, contrast enhancement, and binary-search JPG compression runs completely inside your browser memory. Your signature never leaves your device.",
  },
  {
    question: "What is the official SSC CPO signature size?",
    answer:
      "Official SSC CPO (SI in Delhi Police & CAPF) notices on ssc.gov.in require a JPEG/JPG signature strictly between 10 KB and 20 KB with dimensions of 6.0 cm × 2.0 cm (approx. 480×160 px, or 709×236 px at 300 DPI; 140×60 px is also selectable for 4.0×2.0 cm references).",
  },
  {
    question: "Do I need to upload a photo for SSC CPO?",
    answer:
      "No. Like SSC CGL and CHSL on the updated ssc.gov.in portal, SSC CPO captures your photograph live using your laptop webcam or mobile camera during form submission—only your signature JPG file is uploaded.",
  },
  {
    question: "My SSC CPO signature was rejected — what do I check?",
    answer:
      "Check whether the file is outside 10–20 KB, saved as PNG/WebP instead of true JPG, too small/blurry inside huge white margins, or written in ALL CAPITAL letters. Re-crop tightly on plain white paper and download a fresh JPG.",
  },
];

const specRows = [
  { label: "Exam / Portal", value: "SSC CPO — Sub-Inspector in Delhi Police & CAPFs (ssc.gov.in)" },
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
    title: "RRB Signature Resizer",
    href: "/rrb-signature-resizer",
    description: "Format Railway NTPC, Group D & ALP signatures strictly inside 30–49 KB JPG.",
  },
  {
    title: "UP Police Signature Resizer",
    href: "/up-police-signature-resizer",
    description: "Prepare UP Police Constable & SI signature JPGs cleanly inside portal limits.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or document cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function SscCpoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      {/* Mandatory Signature-Only Live Capture Warning */}
      <div
        role="note"
        data-testid="live-capture-warning"
        className="mb-4 rounded-xl border-2 border-[#0F1530] bg-[#C8F542] px-4 py-3 text-sm font-bold text-[#0F1530]"
      >
        SSC CPO form mein photo live capture hoti hai (ssc.gov.in webcam/camera se) —
        yahan sirf signature file banani hai.
      </div>

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        SSC CPO Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Crop and compress your SSC CPO (SI in Delhi Police &amp; CAPF) handwritten
        signature to official 10–20 KB JPG right inside your browser.
      </p>

      {/* Interactive Tool at Top */}
      <div className="mt-5">
        <ExamResizerTool
          preset={preset}
          uploadTitle="Upload your SSC CPO signature image"
          downloadFilename="ssc-cpo-signature-10-20kb.jpg"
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
        howToName="How to Resize SSC CPO Signature to 10–20 KB JPG"
        howToDescription="Step-by-step instructions to crop and compress your handwritten signature for SSC CPO (SI in Delhi Police & CAPFs) on ssc.gov.in."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with SSC. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="SSC CPO (SI in Delhi Police & CAPF) Signature Rules & Rejection Fixes"
      >
        <p>
          Candidates applying for the Staff Selection Commission&apos;s{" "}
          <strong>Sub-Inspector in Delhi Police and Central Armed Police Forces (SSC
          CPO)</strong> examination through{" "}
          <a
            href="https://ssc.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            ssc.gov.in
          </a>{" "}
          follow SSC&apos;s updated live-capture workflow. Just like SSC CGL, CHSL, MTS,
          and GD, the SSC CPO form captures your passport photograph{" "}
          <strong>live</strong> using your device&apos;s webcam or smartphone camera—you
          do not upload a saved photo file. Your <strong>scanned signature JPG</strong>{" "}
          is therefore the primary image file you must prepare accurately beforehand.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official SSC CPO Signature Specifications
        </h3>
        <p>
          According to official SSC CPO instructions on <code>ssc.gov.in</code>, your
          signature upload must be a true <strong>JPEG/JPG</strong> file strictly
          between <strong>10 KB and 20 KB</strong>. Newer SSC CPO notifications specify
          a horizontal box of approximately <strong>6.0 cm wide × 2.0 cm high</strong>{" "}
          (3:1 ratio, rendered cleanly here at <strong>480 × 160 px</strong> by default
          or <strong>709 × 236 px</strong> at 300 DPI, with a classic{" "}
          <strong>140 × 60 px</strong> toggle if needed). Write your signature on{" "}
          <strong>plain white unruled paper</strong> using a black or dark blue ink pen
          in horizontal running handwriting.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Step-by-Step: How to Prepare Your SSC CPO Signature
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Sign firmly on white paper:</strong> Place an unruled white sheet on
            a flat table in daylight and sign once horizontally in your normal running
            hand—matching the signature you will use during Paper I, PET/PST, and
            document verification.
          </li>
          <li>
            <strong>Click a straight smartphone photo:</strong> Hold your phone parallel
            above the signature with flash turned off so there is no glare or dark
            shadow over the ink.
          </li>
          <li>
            <strong>Upload and crop tightly:</strong> Select your image above, drag and
            zoom inside the locked horizontal box so your signature fills roughly 80% of
            the width with a neat white margin around every edge.
          </li>
          <li>
            <strong>Brighten paper &amp; verify 10–20 KB:</strong> Tap{" "}
            <em>Brighten White Paper</em> if indoor lighting made the sheet look grey,
            keep Target Size around <strong>15 KB</strong>, and click{" "}
            <em>Download SSC CPO Signature JPG</em>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Why SSC CPO Rejects Signature Uploads (Common Mistakes)
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Miniature or tiny signature inside empty paper:</strong> SSC
            explicitly warns against tiny, unreadable signatures surrounded by wide blank
            margins. Crop snugly so the signature strokes remain sharp and clearly
            visible in the preview box.
          </li>
          <li>
            <strong>Writing in CAPITAL / BLOCK letters:</strong> Signing your name in
            separate uppercase block letters is treated as invalid across SSC
            recruitment notices and can lead to application rejection.
          </li>
          <li>
            <strong>File size below 10 KB or above 20 KB:</strong> Many phone apps
            compress a horizontal strip down to 4–7 KB (failing the 10 KB minimum check),
            while raw camera photos exceed 20 KB. PhotoBhai keeps the final JPG cleanly
            inside 10–20 KB.
          </li>
          <li>
            <strong>Blurry, tilted, or non-JPG images:</strong> Renamed PNG
            screenshots, vertical/rotated signatures, or ruled notebook pages fail
            portal scrutiny. Always export a genuine horizontal JPG on white background.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Live Photo Capture Rules for SSC CPO Applicants
        </h3>
        <p>
          When you reach the photograph step inside the SSC CPO application on{" "}
          <code>ssc.gov.in</code>, sit in front of a plain light-coloured wall with
          bright front lighting on your face. Keep your camera at eye level, look
          straight ahead with a neutral expression, and remove caps, masks, dark
          glasses, and reflective spectacles—and never point the camera at an existing
          printed photo.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Delhi Police SI &amp; CAPF Verification Tips (Admit Card to PET/PST)
        </h3>
        <p>
          Keep a saved backup of the exact 10–20 KB signature JPG you upload on{" "}
          <code>ssc.gov.in</code>. Your SSC CPO signature is printed directly onto your
          Tier-I and Tier-II admit cards and cross-checked by invigilators at the exam
          hall, Physical Endurance/Standard Test (PET/PST) ground, and detailed medical
          examination. Always sign in the exact same style and script every time—never
          switch between English and Hindi or change your stroke pattern after
          submitting your form.
        </p>
        <p>
          If you only have a smartphone while filling out the form, shoot your paper
          signature near a window in natural daylight without camera flash, adjust the
          pixel preset between <code>480 × 160 px</code> (6 × 2 cm) and{" "}
          <code>140 × 60 px</code> if your portal annexure specifies either ratio, and
          inspect the Final Output Preview before downloading. Because PhotoBhai
          processes every crop and exact-KB compression step 100% locally inside your
          browser with zero server uploads, your signature stays completely private on
          your own device. Always preview the downloaded JPG once in your phone gallery
          before locking your SSC CPO application form so you catch any accidental blur
          or cropping mistake early.
        </p>
      </ExamToolSections>
    </div>
  );
}
