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
      Loading SSC Selection Post signature resizer tool…
    </div>
  ),
});

const PAGE_TITLE = "SSC Selection Post Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your SSC Selection Post signature online for free to the official size. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/ssc-selection-post-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const preset = EXAM_PRESETS["ssc-selection-post-signature"];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "SSC", path: "/#ssc" },
  { name: "SSC Selection Post Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Sign inside a 6 × 2 cm area on white paper",
    text: "Use a black or dark blue ink pen on plain white unruled paper in running handwriting. Make your signature cover about 80% of the box width without using ALL CAPITAL letters.",
  },
  {
    name: "Take a bright top-down photo and upload",
    text: "Photograph the paper straight from above without shadows or flash glare, then load it into the SSC Selection Post signature resizer above.",
  },
  {
    name: "Frame cleanly inside the horizontal cropper",
    text: "Drag and zoom within the locked 480×160 px frame (6.0 × 2.0 cm ratio, or choose 709×236 px / 140×60 px) so margins stay neat around your signature.",
  },
  {
    name: "Confirm 10–20 KB JPG and download",
    text: "Keep Target Size around 15 KB inside 10–20 KB, tap Brighten White Paper if indoor lighting dimmed the paper, and click Download SSC Selection Post Signature JPG.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai SSC Selection Post Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Cropping, white-paper brightening, and exact-KB JPEG compression all run locally in your own browser. Your signature file never leaves your device.",
  },
  {
    question: "What is the official SSC Selection Post signature size?",
    answer:
      "Official SSC Selection Post notifications on ssc.gov.in specify a JPEG/JPG signature between 10 KB and 20 KB with dimensions of 6.0 cm × 2.0 cm (approx. 480×160 px default, or 709×236 px at 300 DPI; a 140×60 px preset is also included for 4.0×2.0 cm annexures).",
  },
  {
    question: "Do I need to upload a photograph for SSC Selection Post?",
    answer:
      "No. During SSC Selection Post form submission on ssc.gov.in, your candidate photograph is captured live via your device webcam or smartphone camera—only your handwritten signature JPG needs to be uploaded.",
  },
  {
    question: "Why do SSC Selection Post forms reject signature files?",
    answer:
      "Most rejections come from miniature signatures with excessive empty margins, blurry phone captures, ALL CAPITAL block signatures, files smaller than 10 KB or larger than 20 KB, or non-JPG/rotated files.",
  },
];

const specRows = [
  { label: "Exam / Portal", value: "SSC Selection Post — Matriculation, 10+2 & Graduate Levels (ssc.gov.in)" },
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
    title: "SSC JE Signature Resizer",
    href: "/ssc-je-signature-resizer",
    description: "Crop and compress SSC Junior Engineer signatures to official 10–20 KB JPG.",
  },
  {
    title: "SSC Stenographer Signature Resizer",
    href: "/ssc-stenographer-signature-resizer",
    description: "Format SSC Stenographer Grade C & D signatures cleanly in 10–20 KB JPG.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or document cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function SscSelectionPostSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      {/* Mandatory Signature-Only Live Capture Warning */}
      <div
        role="note"
        data-testid="live-capture-warning"
        className="mb-4 rounded-xl border-2 border-[#0F1530] bg-[#C8F542] px-4 py-3 text-sm font-bold text-[#0F1530]"
      >
        SSC Selection Post form mein photo live capture hoti hai (ssc.gov.in webcam/camera se) —
        yahan sirf signature file banani hai.
      </div>

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        SSC Selection Post Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Crop and compress your SSC Selection Post signature to official 10–20 KB JPG
        directly inside your browser.
      </p>

      {/* Interactive Tool at Top */}
      <div className="mt-5">
        <ExamResizerTool
          preset={preset}
          uploadTitle="Upload your SSC Selection Post signature image"
          downloadFilename="ssc-selection-post-signature-10-20kb.jpg"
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
        howToName="How to Resize SSC Selection Post Signature to 10–20 KB JPG"
        howToDescription="Step-by-step instructions to crop and compress your handwritten signature for SSC Selection Post online applications on ssc.gov.in."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with SSC. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="SSC Selection Post Signature Rules, Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Applicants filling forms for the Staff Selection Commission&apos;s{" "}
          <strong>SSC Selection Post</strong> examinations (Matriculation Level, Higher
          Secondary 10+2 Level, and Graduation &amp; Above Level) through{" "}
          <a
            href="https://ssc.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            ssc.gov.in
          </a>{" "}
          must follow SSC&apos;s One-Time Registration (OTR) and centralized application
          upload rules. Because SSC captures your candidate photograph{" "}
          <strong>live</strong> through your computer webcam or mobile phone camera during
          the form-filling process, you do not need to upload a saved passport photo file.
          Instead, your <strong>scanned handwritten signature JPG</strong> is the single
          image asset you prepare and upload across one or multiple post categories.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official SSC Selection Post Signature Rules (10–20 KB, 6.0 × 2.0 cm)
        </h3>
        <p>
          In current SSC Selection Post notifications on <code>ssc.gov.in</code>, the
          Commission requires a clean <strong>JPEG/JPG</strong> signature file strictly
          between <strong>10 KB and 20 KB</strong>. The prescribed horizontal signature
          rectangle measures <strong>6.0 cm wide × 2.0 cm high</strong> (3:1 aspect
          ratio). PhotoBhai defaults to <strong>480 × 160 px</strong>—or lets you pick{" "}
          <strong>709 × 236 px</strong> at 300 DPI or the classic{" "}
          <strong>140 × 60 px</strong> option cited in older 4.0 × 2.0 cm annexures.
        </p>
        <p>
          Always write your signature in running handwriting using a{" "}
          <strong>black or dark blue ballpoint or gel pen</strong> on plain white, unruled
          A4 paper. Keep your signature consistent whether you apply for Matriculation,
          10+2, or Graduate-level posts, because the exact same uploaded specimen is matched
          during Computer-Based Examination, Trade/Skill Tests, and Document Scrutiny.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Step-by-Step: How to Format Your SSC Selection Post Signature
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Sign cleanly inside a 6 × 2 cm space:</strong> Write horizontally on
            blank white paper so your signature spans roughly 80% of the width without
            touching any drawn outline.
          </li>
          <li>
            <strong>Capture in bright daylight without shadows:</strong> Hold your phone
            camera steady directly above the sheet with flash off so strokes remain dark
            and crisp.
          </li>
          <li>
            <strong>Crop neatly inside the horizontal frame:</strong> Load the file above
            and drag or zoom so the full signature sits centered with slim, even white
            margins around all four edges.
          </li>
          <li>
            <strong>Whiten the background &amp; confirm 10–20 KB:</strong> Use{" "}
            <em>Brighten White Paper</em> if indoor lighting tinted the sheet grey, leave
            Target Size near <strong>15 KB</strong>, and click{" "}
            <em>Download SSC Selection Post Signature JPG</em>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Why SSC Selection Post Forms Reject Signature Files
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Miniature or out-of-focus signatures:</strong> SSC Selection Post
            notices expressly warn against tiny signatures swallowed by oversized white
            space or low-contrast blurred photos. Fill roughly 80% of the horizontal box
            cleanly with sharp ink strokes.
          </li>
          <li>
            <strong>Signing in ALL CAPITAL / BLOCK letters:</strong> Writing your name in
            disconnected uppercase block letters violates SSC instructions and risks summary
            rejection during scrutiny.
          </li>
          <li>
            <strong>File size outside 10–20 KB:</strong> Aggressive shrinkers often crush
            thin black-on-white strips down to 4–7 KB (failing the 10 KB floor), whereas
            unresized smartphone images exceed 20 KB. PhotoBhai keeps your JPG inside
            10–20 KB automatically.
          </li>
          <li>
            <strong>Wrong file format or vertical rotation:</strong> Never upload a PNG,
            WebP, PDF screenshot, or rotated vertical image; export a true horizontal JPG
            on white paper.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Live Photo Rules &amp; Final Checklist Before Submission
        </h3>
        <p>
          When the Selection Post portal activates live photograph capture on{" "}
          <code>ssc.gov.in</code>, sit facing even front illumination against a plain
          white or light-colored background, keep your head straight with both eyes open,
          and remove hats, caps, face masks, sunglasses, and spectacles. Never point your
          webcam or mobile camera at a printed passport photograph or another phone screen.
        </p>
        <p>
          Before clicking final submit for any Selection Post category, run through a
          four-point verification. First, preview your downloaded{" "}
          <code>ssc-selection-post-signature-10-20kb.jpg</code> in your gallery to check
          that every stroke reads crisply even at thumbnail size, fills around 80% of the
          horizontal box, and has zero faded ink breaks. Second, verify that no notebook
          lines, folded-paper creases, flash shadows, or stray pen dots remain near the
          border. Third, confirm your live-captured photo is clear, evenly lit from the
          front, and completely free of spectacles, caps, or background glare, because
          unclear photos and blurry signatures remain the fastest reasons for application
          cancellation during scrutiny. Fourth, save a backup copy of your resized JPG
          alongside your OTR login credentials and double-check the exact file-size table
          if you apply across multiple Selection Post post codes, SSC JE, or SSC CGL in
          the same year. Every crop, white-paper brightness adjustment, and exact-KB
          compression pass runs 100% locally in your browser without server uploads, so your
          signature never leaves your device.
        </p>
      </ExamToolSections>
    </div>
  );
}
