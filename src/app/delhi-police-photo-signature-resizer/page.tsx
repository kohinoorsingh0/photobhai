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
      Loading Delhi Police signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "Delhi Police Photo & Signature Resizer";
const PAGE_DESCRIPTION =
  "Resize your Delhi Police photo and signature to the size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/delhi-police-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const preset = EXAM_PRESETS["delhi-police-signature"];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "State Police", path: "/#state-police" },
  { name: "Delhi Police Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Sign on plain white unruled paper",
    text: "Use a black or dark blue ballpoint pen on clean white unruled paper in natural running handwriting—never write your signature in ALL CAPITAL / BLOCK letters.",
  },
  {
    name: "Upload your signature photo",
    text: "Click a bright, shadow-free photo from straight above the paper and upload it into PhotoBhai inside your browser.",
  },
  {
    name: "Crop tightly inside the 6.0 × 2.0 cm box",
    text: "Frame your signature inside 480×160 px (6×2 cm default, or switch to 709×236 px / 140×60 px) so it fills around 80% of the box without clipping any strokes.",
  },
  {
    name: "Download your 10–20 KB JPG and capture your live photo on ssc.gov.in",
    text: "Keep Target Size around 15 KB inside 10–20 KB, click Brighten White Paper if indoor light left grey shadows, download your JPG, and complete live webcam/MySSC photo capture inside the portal.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai Delhi Police Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, white-paper brightness adjustment, and exact-KB compression executes strictly inside your own browser memory. Your signature file never leaves your device.",
  },
  {
    question: "What is the official Delhi Police Constable signature size?",
    answer:
      "Official Delhi Police Constable (Executive, Driver, HCM, AWO/TPO) notifications on ssc.gov.in specify a JPG/JPEG signature strictly between 10 KB and 20 KB measuring 6.0 cm × 2.0 cm (approx. 480×160 px or 709×236 px @ 300 DPI; 140×60 px is also selectable for 4.0×2.0 cm references).",
  },
  {
    question: "Do I need to upload a photo or is it live-captured in Delhi Police Constable forms?",
    answer:
      "Your photograph is captured LIVE inside the updated ssc.gov.in portal (via laptop webcam or the official MySSC mobile app)—you do not upload a pre-saved passport photo file. Only your scanned signature JPG (10–20 KB) needs to be prepared and uploaded manually.",
  },
  {
    question: "Why might my Delhi Police signature or live photo be rejected?",
    answer:
      "Signatures fail scrutiny when written in ALL CAPITAL letters, sized outside 10–20 KB, saved as PNG/WebP, or left tiny inside wide margins. Live photos are rejected if taken wearing caps, masks, or glasses (including regular spectacles), in dim/shadowed lighting, or by pointing the camera at a printed photo.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "Delhi Police Constable (Executive, Driver, HCM & AWO/TPO) — ssc.gov.in / delhipolice.gov.in",
  },
  {
    label: "Photograph Rule",
    value: "Live Photo Capture via laptop webcam or MySSC mobile app (NO photo file upload)",
  },
  {
    label: "Live Photo Guidelines",
    value: "Plain white/light wall, eye level, no caps/masks, NO spectacles/glasses (even regular)",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG · Strictly 10 KB to 20 KB",
  },
  {
    label: "Signature Dimensions",
    value: "6.0 cm × 2.0 cm (480×160 px default / 709×236 px @ 300 DPI / 140×60 px option)",
  },
  {
    label: "Signature Ink & Paper",
    value: "Black or dark blue ballpoint pen on plain white unruled paper (no CAPITAL letters)",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "SSC CPO Signature Resizer",
    href: "/ssc-cpo-signature-resizer",
    description: "Resize SSC CPO (SI in Delhi Police & CAPF) signature JPGs to 10–20 KB.",
  },
  {
    title: "DSSSB Photo & Signature Resizer",
    href: "/dsssb-photo-signature-resizer",
    description: "Format DSSSB OARS postcard photo (480×672 px) and signature (140×110 px).",
  },
  {
    title: "UP Police Signature Resizer",
    href: "/up-police-signature-resizer",
    description: "Prepare UP Police Constable & SI signatures (live webcam photo notice).",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or document cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function DelhiPolicePhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      {/* Mandatory Signature-Only Live Capture Notice */}
      <div
        role="note"
        data-testid="live-capture-warning"
        className="mb-4 rounded-xl border-2 border-[#0F1530] bg-[#C8F542] px-4 py-3 text-sm font-bold text-[#0F1530]"
      >
        Delhi Police Constable form (ssc.gov.in) mein photo live capture hoti hai (webcam /
        MySSC camera se) — yahan sirf signature JPG file banani hai.
      </div>

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        Delhi Police Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Crop and resize your Delhi Police Constable (Executive, Driver, HCM &amp; AWO/TPO)
        handwritten signature to 10–20 KB JPG right inside your browser (photograph is captured
        live inside the portal).
      </p>

      {/* Signature-First Interactive Tool at Top */}
      <div className="mt-5">
        <ExamResizerTool
          preset={preset}
          uploadTitle="Upload your Delhi Police Signature image"
          downloadFilename="delhi-police-signature-10-20kb.jpg"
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
        howToName="How to Resize Delhi Police Constable Signature Online"
        howToDescription="Step-by-step instructions to resize your Delhi Police Constable signature to 10–20 KB JPG and complete live webcam photo capture on ssc.gov.in."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with Delhi Police. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="Delhi Police Constable Live Photo & Signature Rules, Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Candidates applying for{" "}
          <strong>
            Delhi Police Constable (Executive), Constable (Driver), Head Constable (Ministerial),
            and Head Constable (AWO/TPO)
          </strong>{" "}
          vacancies through the updated Staff Selection Commission portal at{" "}
          <a
            href="https://ssc.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            ssc.gov.in
          </a>{" "}
          (referenced via{" "}
          <a
            href="https://delhipolice.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            delhipolice.gov.in
          </a>
          ) follow the unified SSC One-Time Registration (OTR) workflow. Under this updated
          system, you do <strong>not</strong> upload a pre-saved passport photo file—your
          photograph is captured live via webcam or mobile camera, while your{" "}
          <strong>scanned signature JPG</strong> must pass strict pixel, aspect-ratio, and
          10–20 KB size checks.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Why Delhi Police Forms Capture Your Photo Live (No Photo File Upload)
        </h3>
        <p>
          To prevent mismatched or digitally altered portraits, the Delhi Police Constable
          application module on <code>ssc.gov.in</code> and the official <strong>MySSC</strong>{" "}
          mobile app triggers your laptop webcam or smartphone camera directly during form entry.
          Sit in a well-lit room facing a <strong>plain white or light-colored wall</strong> with
          the lens at eye level and zero shadows behind your ears. Keep both eyes open looking
          straight ahead, and strictly remove <strong>caps, masks, and all glasses</strong>—even
          regular prescription spectacles must be removed during SSC live capture to avoid lens
          reflections. Never point the camera at a printed passport photograph, as that leads to
          automatic rejection.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official Delhi Police Signature Rules (10–20 KB JPG, 6.0 × 2.0 cm)
        </h3>
        <p>
          Unlike the live photograph, your candidate signature must be prepared ahead of time and
          uploaded as a genuine <strong>JPG/JPEG</strong> file strictly between{" "}
          <strong>10 KB and 20 KB</strong>. Current <code>ssc.gov.in</code> notices specify{" "}
          <strong>6.0 cm (width) × 2.0 cm (height)</strong> (mapped to{" "}
          <strong>480 × 160 px</strong> by default, or <strong>709 × 236 px</strong> at 300
          DPI, with <strong>140 × 60 px</strong> selectable if your annexure references
          4.0 × 2.0 cm). Sign with a <strong>black or dark blue ballpoint pen</strong> on clean,
          unruled white paper so your signature fills roughly 80% of the frame without touching
          the borders.
        </p>
        <p>
          Always write in your natural running handwriting—signatures written in{" "}
          <strong>ALL CAPITAL / BLOCK letters</strong> or drawn digitally on a phone screen are
          summarily rejected. Keep your uploaded specimen identical to the signature you will
          sign during the Computer Based Examination, PE&amp;MT ground test, and document
          verification.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Prepare Your Delhi Police Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Write &amp; Photograph Cleanly:</strong> Sign in running handwriting with black
            or dark blue ink on plain unruled white paper, and take a sharp straight-down photo in
            even daylight without phone shadows.
          </li>
          <li>
            <strong>Crop Inside the 6.0 × 2.0 cm Frame:</strong> Upload the photo into the
            signature resizer above, drag and zoom inside <code>480 × 160 px</code> (or switch
            to <code>709 × 236 px</code> / <code>140 × 60 px</code>), and click{" "}
            <em>Brighten White Paper</em> if indoor lighting gave the paper a grey tint.
          </li>
          <li>
            <strong>Verify 10–20 KB &amp; Download:</strong> Keep Target Size around{" "}
            <strong>15 KB</strong> so the badge turns green (<em>Ready to Upload</em>), download{" "}
            <code>delhi-police-signature-10-20kb.jpg</code>, and upload it on{" "}
            <code>ssc.gov.in</code> right before capturing your live photograph.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons Delhi Police Applications Reject Signatures or Photos
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Miniature or blurred signature inside huge margins:</strong> Leaving empty
            white paper around a tiny signature makes the ink unreadable when compressed to
            10–20 KB—always crop tightly around the signature box.
          </li>
          <li>
            <strong>Signature written in CAPITAL / BLOCK letters:</strong> All-caps block
            signatures violate SSC OTR rules and trigger disqualification during scrutiny.
          </li>
          <li>
            <strong>File outside 10–20 KB or wrong format:</strong> Raw camera photos sit in
            megabytes, while PNG/WebP screenshots or renamed files are blocked by{" "}
            <code>ssc.gov.in</code>.
          </li>
          <li>
            <strong>Wearing spectacles or poor lighting during live capture:</strong> Glare over
            glasses, dark shadows, or capturing a physical photo instead of a live face leads to
            rejection—always verify the final preview before locking your form.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Pre-Submission Checklist for Delhi Police Constable &amp; Driver Candidates
        </h3>
        <p>
          Before clicking final submit on <code>ssc.gov.in</code> for Delhi Police Constable
          (Executive), Driver, HCM, or AWO/TPO, open{" "}
          <code>delhi-police-signature-10-20kb.jpg</code> on your phone or laptop to verify
          crisp black or dark-blue ink strokes, zero ruled notebook lines, upright orientation,
          and a file size strictly between <strong>10 KB and 20 KB</strong>. Double-check the
          live webcam or MySSC photograph preview inside the portal so both eyes, both ears, and
          shoulders are centered cleanly against a plain white or light wall without spectacles
          or caps. Always review your active recruitment advertisement PDF on{" "}
          <code>ssc.gov.in</code> or <code>delhipolice.gov.in</code> for any cycle updates. All
          cropping, white-paper brightening, and compression inside PhotoBhai run 100% locally in
          your browser memory with zero server uploads.
        </p>
      </ExamToolSections>
    </div>
  );
}
