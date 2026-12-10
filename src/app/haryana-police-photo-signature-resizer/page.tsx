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
      Loading Haryana Police photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "Haryana Police Photo & Signature Resizer";
const PAGE_DESCRIPTION =
  "Resize your Haryana Police photo and signature to the size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/haryana-police-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["haryana-police-photo"];
const sigPreset = EXAM_PRESETS["haryana-police-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-haryana-police-photo",
    stepNumber: 1,
    title: "Haryana Police Photo (+ Name & Date Stamp)",
    subtitle: "350 × 450 px (3.5×4.5 cm) · 20–40 / 50 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your Haryana Police Passport Photo",
    downloadFilename: "haryana-police-photo-350x450.jpg",
    pixelOptions: [
      { label: "350 × 450 px (3.5×4.5 cm Standard)", widthPx: 350, heightPx: 450 },
      { label: "200 × 230 px (Compact HSSC)", widthPx: 200, heightPx: 230 },
      { label: "138 × 177 px (Legacy Notice)", widthPx: 138, heightPx: 177 },
    ],
    showFaceGuide: true,
    showNameDateControls: true,
  },
  {
    slotId: "slot-haryana-police-signature",
    stepNumber: 2,
    title: "Haryana Police Signature",
    subtitle: "280 × 120 px · 10–20 KB JPG (up to 30 KB)",
    preset: sigPreset,
    uploadTitle: "Upload your Haryana Police Signature",
    downloadFilename: "haryana-police-signature-280x120.jpg",
    pixelOptions: [
      { label: "280 × 120 px (3.5×1.5 cm Standard)", widthPx: 280, heightPx: 120 },
      { label: "140 × 60 px (Compact Box)", widthPx: 140, heightPx: 60 },
      { label: "138 × 59 px (Legacy Notice)", widthPx: 138, heightPx: 59 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "State Police", path: "/#state-police" },
  { name: "Haryana Police Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent portrait and optionally stamp Name & Date in Step 1",
    text: "Use a recent passport photo against a white or light background, align your face inside the locked 350×450 px frame, enable Name & Date Stamp if your HSSC advertisement requests it, and keep Target Size at 35 KB (inside 20–40 / 50 KB).",
  },
  {
    name: "Download your Haryana Police photo JPG",
    text: "Verify the output badge reads 350×450 px and strictly sits within 20–50 KB (20–40 KB safe), then click Download Haryana Police Photo JPG.",
  },
  {
    name: "Upload your running-hand signature in Step 2",
    text: "Sign cleanly on plain white unruled paper with a black or dark blue ballpoint pen (no CAPITAL letters), crop inside 280×120 px, tap Brighten White Paper if shadows appear, and keep size inside 10–20 KB.",
  },
  {
    name: "Download your signature JPG and upload on hssc.gov.in",
    text: "Confirm the readiness tracker displays 2/2 Ready, download your signature JPG, upload both files on the HSSC portal, and complete live webcam verification if prompted.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai Haryana Police Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, Name & Date stamp, brightness fix, and exact-KB JPEG compression runs strictly inside your own browser memory. Your files never leave your device.",
  },
  {
    question: "What are the official Haryana Police photo and signature sizes?",
    answer:
      "HSSC Haryana Police Constable guidelines on hssc.gov.in specify JPG/JPEG files: Passport Photograph in 20–40 KB / 20–50 KB (up to 100 KB on select cycles; 3.5 × 4.5 cm or 350×450 / 200×230 / 138×177 px) on a plain white or light background, and Signature in 10–20 KB (10–30 KB on select notices; 280×120 / 140×60 / 138×59 px) written on white paper in black or dark blue ink.",
  },
  {
    question: "Does Haryana Police require uploading a photo, a Name & Date stamp, or live webcam capture?",
    answer:
      "Haryana Police Constable applications on HSSC require uploading your scanned 20–50 KB passport photo JPG AND may also prompt a live webcam photo capture step during portal submission. Include a Name & Date of Photo stamp using Step 1's built-in toggle only if explicitly requested in your active HSSC advertisement, or switch Stamp Off for a clean portrait.",
  },
  {
    question: "Why might my Haryana Police photo or signature be rejected?",
    answer:
      "Common causes include photos outside 20–40 / 50 KB or signatures exceeding 20 KB, signatures written in ALL CAPITAL letters, blurry selfies or dark backgrounds behind the head, missing Name/DOP when mandated by the cycle notice, and PNG/WebP screenshots.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "Haryana Police Constable & SI (Male / Female) — hssc.gov.in (HSSC)",
  },
  {
    label: "Photo Mode",
    value: "20–50 KB JPG File Upload (+ Live Webcam Photo Capture check in recent HSSC portals)",
  },
  {
    label: "Photograph Format & Size",
    value: "JPG / JPEG · 20–40 KB / 20–50 KB (up to 100 KB in select cycles) · 350×450 / 200×230 / 138×177 px",
  },
  {
    label: "Name & Date Stamp / BG",
    value: "Plain white/light background (70–80% face); add Name & Date strip if active HSSC notice requires it",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG · 10–20 KB standard (up to 30 KB in select notices) · 280×120 / 140×60 / 138×59 px",
  },
  {
    label: "Signature Ink & Rules",
    value: "Black or dark blue ballpoint pen on plain white unruled paper (no CAPITAL letters)",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "HSSC CET Photo & Signature Resizer",
    href: "/hssc-cet-photo-signature-resizer",
    description: "Resize HSSC CET Group C & D photo with Name & Date stamp and signature JPG.",
  },
  {
    title: "UP Police Signature Resizer",
    href: "/up-police-signature-resizer",
    description: "Format UP Police Constable & SI signatures to official UPPRPB KB limits.",
  },
  {
    title: "Add Name & Date on Photo",
    href: "/add-name-date-on-photo",
    description: "Add a clean white Name & DOP strip to any exam passport photograph in browser.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or scan cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function HaryanaPolicePhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        Haryana Police Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your HSSC Haryana Police Constable photo with optional Name &amp; Date stamp
        (20–50 KB, 350×450 px) and signature (10–20 KB, 280×120 px) JPG files in your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize Haryana Police Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your HSSC Haryana Police Constable photograph (with optional Name & Date stamp) and signature JPG to official specifications."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with Haryana Police / HSSC. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="Haryana Police (HSSC) Photo & Signature Rules, Name-Date Stamp & Rejection Fixes"
      >
        <p>
          Aspirants applying for{" "}
          <strong>Haryana Police Constable (Male, Female, IRB) and Sub-Inspector</strong>{" "}
          vacancies conducted by the{" "}
          <strong>Haryana Staff Selection Commission (HSSC)</strong> via{" "}
          <a
            href="https://hssc.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            hssc.gov.in
          </a>{" "}
          must follow strict kilobyte ceilings and portrait framing guidelines before form
          submission. Unlike UP Police (which relies exclusively on webcam capture with no
          photo upload), Haryana Police HSSC registration modules require uploading a scanned
          passport photograph alongside your signature—and recent HSSC cycles often pair that
          file upload with an additional live webcam verification step inside the portal.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official Haryana Police Photograph Rules (20–40 / 50 KB + Optional Name-Date Stamp)
        </h3>
        <p>
          Per HSSC Haryana Police Constable instructions, your uploaded portrait must be a
          recent color passport photograph taken against a{" "}
          <strong>plain white or light-colored background</strong>, saved in{" "}
          <strong>JPG/JPEG</strong> format strictly inside <strong>20 KB to 40 KB</strong> or{" "}
          <strong>20 KB to 50 KB</strong> (while select portal windows accept up to 100 KB,
          keeping around <strong>35 KB</strong> satisfies every HSSC cycle cleanly). Depending
          on your advertisement template, dimensions correspond to{" "}
          <strong>3.5 × 4.5 cm</strong> (default <strong>350 × 450 px</strong>, with{" "}
          <code>200 × 230 px</code> and legacy <code>138 × 177 px</code> choices built right
          into Step 1).
        </p>
        <p>
          Look straight at the lens with <strong>70–80% face coverage</strong>, both ears
          visible, and zero caps, hats, or dark/tinted glasses. Several HSSC Haryana cycles
          specifically ask for the candidate&rsquo;s <strong>Name and Date of Photo (DOP)</strong>{" "}
          printed cleanly on the photograph, whereas other cycles accept a plain portrait—use
          the built-in <em>Name &amp; Date Stamp</em> toggle in Step 1 to turn the white Name
          + DOP bar on or off according to your active advertisement. If your portal also opens a
          live webcam photo capture screen, sit in front of a bright plain white wall so your
          live snapshot matches your uploaded file.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official Haryana Police Signature Rules (10–20 KB JPG)
        </h3>
        <p>
          Your Haryana Police signature must be written by you personally on clean, unruled white
          paper using a <strong>black or dark blue ballpoint pen</strong>, photographed flat from
          above, and saved as a genuine <strong>JPG/JPEG</strong> strictly inside{" "}
          <strong>10 KB to 20 KB</strong> (select HSSC notices allow up to 30 KB, so targeting{" "}
          <strong>15 KB</strong> passes all HSSC checks). Always sign in your natural running
          handwriting—HSSC rejects signatures written in <strong>ALL CAPITAL / BLOCK letters</strong>{" "}
          or scanned with wide blank borders that shrink the actual signature strokes.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Resize Haryana Police Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare Portrait Photo (Step 1):</strong> Upload your recent portrait in Step
            1, center your face inside <code>350 × 450 px</code> (or switch to{" "}
            <code>200 × 230 px</code> / <code>138 × 177 px</code> if listed in your notice),
            keep or toggle off the Name &amp; Date Stamp based on your active HSSC circular, set
            Target Size around <strong>35 KB</strong>, and click{" "}
            <em>Download Haryana Police Photo JPG</em>.
          </li>
          <li>
            <strong>Prepare Signature (Step 2):</strong> Take a sharp top-down photo of your
            black or dark-blue pen signature on plain white paper, tap{" "}
            <em>Brighten White Paper</em> to clean grey shadows, crop tightly inside{" "}
            <code>280 × 120 px</code>, confirm <strong>10–20 KB</strong>, and click{" "}
            <em>Download Haryana Police Signature JPG</em>.
          </li>
          <li>
            <strong>Verify &amp; Upload on hssc.gov.in:</strong> Check that the tracker reads{" "}
            <strong>2/2 Ready</strong> before uploading both JPG files onto the HSSC Haryana
            Police registration portal.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons Haryana Police Forms Reject Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Files exceeding 40/50 KB (photo) or 20 KB (signature):</strong> Raw camera
            files and uncompressed crops trigger instant server errors on HSSC portals.
          </li>
          <li>
            <strong>Missing Name &amp; Date Stamp when required by the cycle PDF:</strong> Always
            verify whether your Haryana Police advertisement specifies Name + DOP on the photo.
          </li>
          <li>
            <strong>Signature in CAPITAL letters or on ruled paper:</strong> All-caps block
            script, notebook lines, or dim indoor shadows fail verification during PST/PMT
            scrutiny.
          </li>
          <li>
            <strong>Casual mobile selfies or PNG/WebP screenshots:</strong> Use a studio or clean
            wall portrait exported as a genuine binary <code>.jpg</code> file.
          </li>
        </ul>
      </ExamToolSections>
    </div>
  );
}
