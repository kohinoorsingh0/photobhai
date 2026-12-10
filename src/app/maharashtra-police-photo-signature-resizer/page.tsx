import dynamic from "next/dynamic";
import type { Metadata } from "next";
import ExamToolSections, {
  ExamBreadcrumb,
  type RelatedToolLink,
} from "@/components/ExamToolSections";
import type { MultiPresetSlot } from "@/components/MultiPresetResizer";
import { EXAM_PRESETS } from "@/lib/presets";
import { toolMetadata, type BreadcrumbItem, type FaqItem, type HowToStep } from "@/lib/seo";

const MultiPresetResizer = dynamic(() => import("@/components/MultiPresetResizer"), {
  loading: () => (
    <div className="rounded-2xl border border-[#0F1530]/15 bg-white p-8 text-center text-sm text-[#1F2937]">
      Loading Maharashtra Police photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "Maharashtra Police Photo & Signature Resizer";
const PAGE_DESCRIPTION =
  "Resize your Maharashtra Police photo and signature to the size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/maharashtra-police-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["maharashtra-police-photo"];
const sigPreset = EXAM_PRESETS["maharashtra-police-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-maharashtra-police-photo",
    stepNumber: 1,
    title: "Maharashtra Police Photo",
    subtitle: "160 × 200 px (4:5) · 5–20 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your Maharashtra Police Passport Photo",
    downloadFilename: "maharashtra-police-photo-160x200.jpg",
    pixelOptions: [
      { label: "160 × 200 px (Official mahait.org)", widthPx: 160, heightPx: 200 },
      { label: "320 × 400 px (2× Ratio)", widthPx: 320, heightPx: 400 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-maharashtra-police-signature",
    stepNumber: 2,
    title: "Maharashtra Police Signature",
    subtitle: "256 × 64 px (4:1) · 5–20 KB JPG",
    preset: sigPreset,
    uploadTitle: "Upload your Maharashtra Police Signature",
    downloadFilename: "maharashtra-police-signature-256x64.jpg",
    pixelOptions: [
      { label: "256 × 64 px (Official mahait.org)", widthPx: 256, heightPx: 64 },
      { label: "512 × 128 px (2× Ratio)", widthPx: 512, heightPx: 128 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "State Police", path: "/#state-police" },
  { name: "Maharashtra Police Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent portrait photo in Step 1",
    text: "Choose a recent color passport photo against a plain white or light background, align your face inside the locked 160×200 px frame, and keep Target Size at 15 KB inside 5–20 KB.",
  },
  {
    name: "Download your Maharashtra Police photo JPG (5–20 KB)",
    text: "Confirm the output badge reads 160×200 px and strictly 5–20 KB, then click Download Maharashtra Police Photo JPG.",
  },
  {
    name: "Upload your running-hand signature in Step 2",
    text: "Sign clearly on plain white unruled paper with a black or blue ballpoint pen (no CAPITAL letters), crop tightly inside 256×64 px, tap Brighten White Paper if shadows appear, and verify 5–20 KB.",
  },
  {
    name: "Download your signature JPG and apply on the Police Bharti portal",
    text: "Confirm the readiness tracker displays 2/2 Ready, download your 5–20 KB signature JPG, and upload both files cleanly on mahait.org / mahapolice.gov.in.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai Maharashtra Police Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, brightness fix, and exact-KB JPEG compression runs strictly inside your own browser memory. Your files never leave your device.",
  },
  {
    question: "What are the official Maharashtra Police photo and signature sizes?",
    answer:
      "Maharashtra Police Bharti (Constable, Driver, SRPF) guidelines on mahapolice.gov.in / mahait.org specify JPG/JPEG files: Passport Photograph at 160 × 200 px in 5–20 KB (up to 50 KB in select units) on a plain white or light background, and Signature at 256 × 64 px in 5–20 KB written on white paper in black or blue ink.",
  },
  {
    question: "Does Maharashtra Police Bharti require uploading a photo or live webcam capture?",
    answer:
      "Maharashtra Police Bharti portals require uploading your scanned 160 × 200 px (5–20 KB) passport photo JPG and 256 × 64 px (5–20 KB) signature JPG. If your specific district or unit module also prompts an optional live webcam capture, sit in bright daylight against a plain white wall.",
  },
  {
    question: "Why might my Maharashtra Police photo or signature be rejected?",
    answer:
      "Common causes include files exceeding 20 KB or below 5 KB, wrong pixel dimensions (not 160×200 px photo or 256×64 px signature), signatures written in ALL CAPITAL letters, dark backgrounds or caps/sunglasses on the portrait, and PNG/WebP screenshots.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "Maharashtra Police Bharti (Constable, Driver, SRPF) — mahapolice.gov.in / mahait.org",
  },
  {
    label: "Photo Mode",
    value: "160×200 px (5–20 KB) File Upload (optional Live Capture if enabled in active unit portal)",
  },
  {
    label: "Photograph Format & Size",
    value: "JPG / JPEG · 5 KB to 20 KB (up to 50 KB in select units) · 160 × 200 px",
  },
  {
    label: "Photograph Background",
    value: "Plain white or light-colored background; recent front-facing color portrait",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG · 5 KB to 20 KB · 256 × 64 px (approx. 3.5 × 1.06 cm)",
  },
  {
    label: "Signature Ink & Rules",
    value: "Black or blue ballpoint pen on plain unruled white paper (no CAPITAL letters)",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "UP Police Signature Resizer",
    href: "/up-police-signature-resizer",
    description: "Resize UP Police Constable & SI signatures to 30–50 KB (140×60 px) JPG.",
  },
  {
    title: "Bihar Police Photo & Signature Resizer",
    href: "/bihar-police-photo-signature-resizer",
    description: "Prepare CSBC Bihar Police photo plus English & Hindi signatures (15–25 KB).",
  },
  {
    title: "MP Police Photo & Signature Resizer",
    href: "/mp-police-photo-signature-resizer",
    description: "Format MPESB MP Police photo with Name & Date stamp and signature JPGs.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or scan cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function MaharashtraPolicePhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        Maharashtra Police Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your Maharashtra Police Bharti passport photo (160×200 px, 5–20 KB) and
        signature (256×64 px, 5–20 KB) JPG files directly inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize Maharashtra Police Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your Maharashtra Police Bharti photograph to 160×200 px (5–20 KB) and signature to 256×64 px (5–20 KB) JPG."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with Maharashtra Police. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="Maharashtra Police Bharti Photo & Signature Rules, Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Candidates applying for{" "}
          <strong>
            Maharashtra Police Bharti (Police Constable, Police Constable Driver, Armed Police
            Constable SRPF, and Bandsman)
          </strong>{" "}
          recruitment via{" "}
          <a
            href="https://mahapolice.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            mahapolice.gov.in
          </a>{" "}
          and the MahaIT application engine (<code>mahait.org</code>) encounter much tighter
          pixel dimensions and kilobyte ceilings than most central or state exams. Specifically,
          the Maharashtra Police portal enforces a compact <strong>160 × 200 pixel</strong>{" "}
          photograph and a wide <strong>256 × 64 pixel</strong> signature strip, both capped
          strictly under <strong>20 KB</strong>.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official Maharashtra Police Photograph Rules (160 × 200 px, 5–20 KB)
        </h3>
        <p>
          Per Maharashtra Police Bharti instructions, your uploaded photograph must be a recent
          color passport-size portrait measuring <strong>160 pixels (width) × 200 pixels
          (height)</strong> (a clean 4:5 ratio matching 35 × 45 mm proportions) saved as a true{" "}
          <strong>JPG/JPEG</strong> file strictly between <strong>5 KB and 20 KB</strong> (while
          certain district or unit windows allow up to 50 KB, keeping your portrait inside{" "}
          <strong>10–20 KB</strong> passes every portal check). Use a{" "}
          <strong>plain white or light-colored background</strong> with even front lighting so
          both ears and eyes are clearly visible.
        </p>
        <p>
          Look directly at the camera with a neutral expression—caps, hats, dark or tinted
          glasses, and social-media filters are strictly disallowed. If your active district
          recruitment portal also displays an optional live webcam capture module, sit in bright
          daylight against a plain white wall so your live snapshot matches your uploaded
          160 × 200 px portrait.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official Maharashtra Police Signature Rules (256 × 64 px, 5–20 KB)
        </h3>
        <p>
          Your candidate signature must be written by you personally on clean, unruled white
          paper using a <strong>black or blue ballpoint pen</strong>, photographed straight from
          above, and saved as a genuine <strong>JPG/JPEG</strong> sized to{" "}
          <strong>256 × 64 pixels</strong> (4:1 wide strip, approx. 3.5 × 1.06 cm) strictly
          between <strong>5 KB and 20 KB</strong>. Always sign in your normal running
          handwriting—signatures written in <strong>ALL CAPITAL / BLOCK letters</strong> or
          cropped with huge blank borders are liable to rejection during document scrutiny and
          ground testing.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Resize Maharashtra Police Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare Portrait Photo (Step 1):</strong> Upload your recent passport photo,
            align your face inside the locked <code>160 × 200 px</code> guide, keep Target Size
            around <strong>15 KB</strong> inside 5–20 KB, and click{" "}
            <em>Download Maharashtra Police Photo JPG</em>.
          </li>
          <li>
            <strong>Prepare Signature (Step 2):</strong> Take a sharp, glare-free top-down photo
            of your black or blue pen signature on plain white paper, tap{" "}
            <em>Brighten White Paper</em> if indoor shadows turned the paper grey, crop tightly
            inside <code>256 × 64 px</code>, confirm <strong>5–20 KB</strong>, and click{" "}
            <em>Download Maharashtra Police Signature JPG</em>.
          </li>
          <li>
            <strong>Verify Tracker &amp; Upload:</strong> Ensure the readiness bar reads{" "}
            <strong>2/2 Ready</strong> before uploading both JPG files onto your Maharashtra
            Police Bharti form.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons Maharashtra Police Forms Reject Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Files over 20 KB or below 5 KB:</strong> Raw phone photos sit in megabytes,
            while over-compressed scans drop under 5 KB and trigger immediate server errors on{" "}
            <code>mahait.org</code>.
          </li>
          <li>
            <strong>Wrong pixel dimensions (not 160×200 / 256×64):</strong> Standard 140×60 px
            or 350×450 px crops from other exams fail exact dimension checks or appear squashed on
            your Police Bharti admit card.
          </li>
          <li>
            <strong>Signature in ALL CAPITAL letters or ruled paper:</strong> Block script or
            notebook lines across the signature strip fail scrutiny during physical ground tests.
          </li>
          <li>
            <strong>Non-JPG formats (PNG, WebP, HEIC):</strong> Both photo and signature fields
            reject screenshots and non-JPEG files even if renamed manually.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Pre-Submission Check Before Locking Your Police Bharti Application
        </h3>
        <p>
          Before paying your examination fee on <code>mahapolice.gov.in</code>, open both
          downloaded files—<code>maharashtra-police-photo-160x200.jpg</code> (5–20 KB) and{" "}
          <code>maharashtra-police-signature-256x64.jpg</code> (5–20 KB)—to inspect clear
          facial edges, upright orientation, and crisp white background contrast. Always review
          the portal preview screen and your active district/SRPF advertisement PDF for any
          cycle-specific rules. Everything inside PhotoBhai runs 100% locally in your browser
          memory with zero server uploads, keeping your personal files strictly on your own
          device.
        </p>
      </ExamToolSections>
    </div>
  );
}
