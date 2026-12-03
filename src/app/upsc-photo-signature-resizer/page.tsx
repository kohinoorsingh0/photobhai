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
      Loading UPSC photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "UPSC Photo & Signature Resizer 20-300 KB";
const PAGE_DESCRIPTION =
  "Resize your UPSC CSE, NDA and CDS photo and signature to 20–300 KB, min 350x350 px, online for free. No signup, files never leave your browser. Try it now.";
const PAGE_SLUG = "/upsc-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["upsc-photo"];
const sigPreset = EXAM_PRESETS["upsc-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-upsc-photo",
    stepNumber: 1,
    title: "UPSC Photograph",
    subtitle: "Min 350×350 px (default 500×500) · 20–300 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your UPSC Passport Photo",
    downloadFilename: "upsc-photo-500x500.jpg",
    pixelOptions: [
      { label: "500 × 500 px (Default)", widthPx: 500, heightPx: 500 },
      { label: "350 × 350 px (Minimum)", widthPx: 350, heightPx: 350 },
      { label: "700 × 700 px (High Res)", widthPx: 700, heightPx: 700 },
    ],
    showFaceGuide: true,
    showNameDateControls: true,
  },
  {
    slotId: "slot-upsc-signature",
    stepNumber: 2,
    title: "UPSC Signature",
    subtitle: "Min 350×350 px (default 400×400) · 20–300 KB JPG",
    preset: sigPreset,
    uploadTitle: "Upload your UPSC Signature",
    downloadFilename: "upsc-signature-400x400.jpg",
    pixelOptions: [
      { label: "400 × 400 px (Default)", widthPx: 400, heightPx: 400 },
      { label: "350 × 350 px (Minimum)", widthPx: 350, heightPx: 350 },
      { label: "500 × 500 px", widthPx: 500, heightPx: 500 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "UPSC", path: "/#upsc" },
  { name: "UPSC Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent portrait photo in Section 1",
    text: "Use a recent front-facing photo against a plain white or light background, align your face inside the square 1:1 guide (minimum 350×350 px, max 1000×1000 px), and keep Name & Date stamp on if required by your cycle.",
  },
  {
    name: "Download your UPSC photo JPG (20–300 KB)",
    text: "Verify the output reads at least 350×350 px and between 20 KB and 300 KB, then tap Download UPSC Photo JPG.",
  },
  {
    name: "Upload your black-ink signature in Section 2",
    text: "Sign on plain white unruled paper in black ink (use 3 vertical signatures if your active UPSC circular specifies triple signature), crop inside the 400×400 px frame, and verify 20–300 KB.",
  },
  {
    name: "Download your UPSC signature JPG and upload on upsconline.nic.in",
    text: "Confirm 2/2 Ready in the tracker, download the signature JPG, and upload both files cleanly inside your UPSC OTR or CSE/NDA/CDS application.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai UPSC Photo & Signature Resizer is 100% free with unlimited downloads, no registration, and no watermarks.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every image crop, optional Name & Date strip, and exact-KB compression pass executes inside your own browser memory. Your photo and signature never leave your device.",
  },
  {
    question: "What are the official UPSC photo and signature sizes?",
    answer:
      "UPSC OTR and CSE/NDA/CDS guidelines require JPG/JPEG files between 20 KB and 300 KB with minimum dimensions of 350 × 350 pixels and maximum 1000 × 1000 pixels (some signature modules specify 20–100 KB; 60 KB satisfies both).",
  },
  {
    question: "What is UPSC OTR?",
    answer:
      "UPSC OTR (One-Time Registration) on upsconline.nic.in stores your permanent candidate profile—name, details, photograph, and signature—so you do not re-enter basic records for every UPSC Civil Services, NDA, CDS, CAPF, or IFS application.",
  },
  {
    question: "Can I use the same photo for all UPSC exams?",
    answer:
      "You can reuse your OTR profile across exams, but recent UPSC CSE/NDA/CDS notifications require uploading a fresh photo taken within 10 days of the exam notification start date (often with Name and Date printed on it) plus live webcam/QR capture when submitting a new form.",
  },
];

const specRows = [
  { label: "Exams / Portal", value: "UPSC CSE, NDA, CDS, CAPF, IFS, IES & OTR (upsconline.nic.in)" },
  { label: "Photograph File Size", value: "20 KB to 300 KB · JPG/JPEG" },
  { label: "Photograph Dimensions", value: "Minimum 350 × 350 px to maximum 1000 × 1000 px (1:1 square)" },
  { label: "Signature File Size", value: "20 KB to 300 KB (20–100 KB on select OTR modules; default 60 KB)" },
  { label: "Signature Dimensions", value: "Minimum 350 × 350 px · JPG/JPEG · Black ink on plain white paper" },
  { label: "Photo Date & Live Capture", value: "Recent photo (Name + Date strip toggleable above) + live capture in portal" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "SSC Signature Resizer",
    href: "/ssc-signature-resizer",
    description: "Crop SSC CGL, CHSL, MTS & GD signatures to 140×60 px and 10–20 KB JPG.",
  },
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Create 35×45 mm (413×531 px) passport photos and 8-photo 4×6 print sheets.",
  },
  {
    title: "White Background Photo Maker",
    href: "/white-background-photo-maker",
    description: "Brighten background and adjust contrast on dull smartphone passport photos.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or document cleanly to 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function UpscPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        UPSC Photo &amp; Signature Resizer 20–300 KB Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your UPSC CSE, NDA, CDS, and OTR photograph and signature to minimum
        350 × 350 px and 20–300 KB JPG right inside your browser.
      </p>

      {/* 2-File Interactive Tool at Top */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={photoPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize UPSC CSE, NDA & CDS Photo and Signature (20–300 KB)"
        howToDescription="Step-by-step instructions to prepare minimum 350×350 px JPG photograph and signature files within 20–300 KB for upsconline.nic.in."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with UPSC. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="UPSC CSE, NDA, CDS & OTR Photo and Signature Rules (20–300 KB Guide)"
      >
        <p>
          Unlike SSC or banking portals that use narrow 140 × 60 px frames, the Union
          Public Service Commission (<strong>UPSC</strong>) portal at{" "}
          <a
            href="https://upsconline.nic.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            upsconline.nic.in
          </a>{" "}
          enforces square pixel rules for both Civil Services (CSE), NDA, CDS, and
          One-Time Registration (OTR). Every uploaded photograph and signature must be a
          genuine <strong>JPG/JPEG</strong> image measuring at least{" "}
          <strong>350 × 350 pixels</strong> (and no larger than 1000 × 1000 pixels)
          with a file size between <strong>20 KB and 300 KB</strong>.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official UPSC Photograph Rules (350×350 Min, Name &amp; Date)
        </h3>
        <p>
          Your UPSC photograph must be taken against a{" "}
          <strong>plain white or very light grey background</strong> with your face
          occupying roughly 75–80% of the square frame. Look straight ahead with a
          neutral expression, keep both ears clearly visible, and avoid caps, dark
          sunglasses, or heavy filters. Recent UPSC CSE/NDA/CDS circulars also specify
          that the photograph should be taken within 10 days of the start of the
          application window, carry your <strong>Name and Date of Photo</strong> printed
          at the bottom, and be paired with live camera capture on the final submission
          screen. Use the Name &amp; Date toggle in Section 1 whenever your active
          notification asks for it.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. UPSC Signature Rules (Black Ink &amp; Triple Signature Check)
        </h3>
        <p>
          Sign cleanly on plain white, unruled paper using a{" "}
          <strong>black ink ballpoint or gel pen</strong>. Note that updated{" "}
          <code>upsconline.nic.in</code> OTR and exam instructions in recent cycles ask
          candidates to sign <strong>three times vertically (one below the other)</strong>{" "}
          on white paper and crop all three together inside the 1:1 square frame, while
          keeping the JPG file size within 20–300 KB (PhotoBhai targets{" "}
          <strong>60 KB</strong> at 400 × 400 px so it also satisfies stricter 20–100
          KB OTR validators). Always verify whether your active exam brochure asks for
          a single signature or triple vertical signature before scanning.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: How to Prepare Your UPSC Photo &amp; Signature
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Upload your portrait in Section 1:</strong> Drag and zoom inside the
            square frame so your head and upper shoulders fit inside the dotted guide.
          </li>
          <li>
            <strong>Add Name &amp; Date if required:</strong> Enter your name and photo
            date (or click Stamp Off if your specific exam notice does not require text),
            keep size within 20–300 KB, and download the 500 × 500 px JPG.
          </li>
          <li>
            <strong>Upload your white-paper signature in Section 2:</strong> Center your
            black-ink signature inside the 400 × 400 px box, tap{" "}
            <em>Brighten White Paper</em> if indoor light made the paper dull, and
            download the 60 KB JPG.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons UPSC Rejects Photo &amp; Signature Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Pixel dimensions below 350 × 350 px:</strong> Standard 140 × 60 px
            signatures or 200 × 230 px photos made for other exams fail UPSC&apos;s
            350 px minimum width and height check immediately.
          </li>
          <li>
            <strong>File size below 20 KB or above 300 KB:</strong> Over-compressed
            signatures around 12 KB fail the 20 KB floor, while raw camera photos exceed
            300 KB.
          </li>
          <li>
            <strong>Stale photo or missing Name/Date strip:</strong> Reusing an old
            photo from a previous year&apos;s OTR without updating it for the new CSE,
            NDA, or CDS cycle risks rejection.
          </li>
          <li>
            <strong>Digital/typed signature or ruled paper:</strong> Never use a font
            to type your name or sign on lined notebook paper. Because PhotoBhai
            processes everything locally inside your browser without server uploads,
            you can re-crop and refine both files privately in seconds.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. UPSC OTR Profile vs Live Exam Submission Checklist
        </h3>
        <p>
          Once you complete your UPSC One-Time Registration (OTR) profile on{" "}
          <strong>upsconline.nic.in</strong>, keep a clean backup copy of the exact
          500 × 500 px photo and 400 × 400 px signature JPGs you downloaded here. For
          newer UPSC Civil Services (CSE), NDA, CDS, and CAPF recruitment cycles,
          remember that even after uploading your recent 20–300 KB portrait file, the
          portal may ask for a quick live photograph verification using your laptop
          webcam or a mobile QR camera flow before final fee payment.
        </p>
        <p>
          Sit in front of a plain light wall facing even daylight when taking both your
          initial portrait and your live portal capture so your appearance matches
          closely across both frames. Keep eyeglasses free from flash reflection, check
          that the Name and Date strip (when enabled) does not cover your chin, and
          ensure your black-ink signature stays crisp inside its square white margin.
          Every crop, stamp, and exact-KB pass runs strictly inside your browser
          memory—your documents never leave your device.
        </p>
      </ExamToolSections>
    </div>
  );
}
