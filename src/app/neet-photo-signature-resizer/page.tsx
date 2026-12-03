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
      Loading NEET UG 3-file resizer…
    </div>
  ),
});

const PAGE_TITLE = "NEET Photo & Signature Resizer Online — Free";
const PAGE_DESCRIPTION =
  "Resize your NEET UG photo to 10–200 KB and signature to 10–100 KB online for free, plus finger and thumb impressions. No signup, files stay in your browser.";
const PAGE_SLUG = "/neet-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["neet-photo"];
const sigPreset = EXAM_PRESETS["neet-signature"];
const impressionPreset = EXAM_PRESETS["neet-hand-impression"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-neet-photo",
    stepNumber: 1,
    title: "Passport Photo",
    subtitle: "10–200 KB JPG · White background (80% face)",
    preset: photoPreset,
    uploadTitle: "Upload your NEET UG Passport Photo",
    downloadFilename: "neet-ug-passport-photo.jpg",
    pixelOptions: [
      { label: "413 × 531 px (Passport 300 DPI)", widthPx: 413, heightPx: 531 },
      { label: "276 × 354 px (Passport 200 DPI)", widthPx: 276, heightPx: 354 },
      { label: "800 × 1200 px (Postcard 4×6 in)", widthPx: 800, heightPx: 1200 },
    ],
    showFaceGuide: true,
    showNameDateControls: true,
  },
  {
    slotId: "slot-neet-signature",
    stepNumber: 2,
    title: "Signature",
    subtitle: "10–100 KB JPG · Black ink on white paper",
    preset: sigPreset,
    uploadTitle: "Upload your NEET UG Signature",
    downloadFilename: "neet-ug-signature.jpg",
  },
  {
    slotId: "slot-neet-impression",
    stepNumber: 3,
    title: "Left & Right Hand Fingers/Thumb",
    subtitle: "10–200 KB JPG · Clear blue/black ink ridges",
    preset: impressionPreset,
    uploadTitle: "Upload Left & Right Hand Fingers/Thumb Impression",
    downloadFilename: "neet-ug-hand-impressions.jpg",
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Entrance", path: "/#entrance" },
  { name: "NEET Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Prepare passport photo, signature, and both-hand impressions",
    text: "Keep a recent white-background passport photo (80% face, ears visible), a black-ink signature on white paper, and clean blue/black ink impressions of all left and right fingers and thumbs on white paper.",
  },
  {
    name: "Crop and download your NEET UG passport (or 4×6 postcard) photo",
    text: "Upload your photo in Section 1, align your face inside the oval guide (turn Name & Date stamp on if required by your active bulletin), keep size within 10–200 KB, and download the JPG.",
  },
  {
    name: "Resize your signature to 10–100 KB JPG",
    text: "Upload your running-hand signature in Section 2, crop neatly inside the 350×150 px frame, and download the JPG within 10–100 KB.",
  },
  {
    name: "Crop and download your finger and thumb impressions (10–200 KB)",
    text: "Upload the combined scan of both hands' fingers and thumbs in Section 3, verify 3/3 Ready in the tracker, and download the crisp 10–200 KB JPG.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai NEET Photo & Signature Resizer is 100% free for all medical aspirants with unlimited attempts, no registration, and no watermarks.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, white-paper adjustment, name-date strip, and KB compression runs completely inside your browser. Your photograph, signature, and finger impressions never leave your device.",
  },
  {
    question: "What are the official NEET photo and signature sizes?",
    answer:
      "According to NTA NEET UG Information Bulletins, the passport photograph must be a JPG/JPEG between 10 KB and 200 KB (3.5×4.5 cm, white background, 80% face visible; postcard 4×6 photo is also 10–200 KB), and the signature must be a JPG/JPEG between 10 KB and 100 KB (older bulletins cited 4–30 KB; 25 KB fits both safely).",
  },
  {
    question: "What is the finger/thumb impression format?",
    answer:
      "NTA requires a clear JPG/JPEG scan (10 KB to 200 KB) of the left and right hand fingers and thumb impressions stamped on plain white paper using a blue or black ink pad so ridge lines stay clearly visible.",
  },
  {
    question: "Can I use this on my phone?",
    answer:
      "Yes. All three tools work smoothly on mobile screens down to 360px width with one-finger drag, pinch-to-zoom, and large download buttons.",
  },
];

const specRows = [
  { label: "Exam / Agency", value: "NEET (UG) — National Testing Agency (neet.nta.nic.in)" },
  {
    label: "1. Passport Photograph",
    value: "10 KB to 200 KB · JPG/JPEG · White background · 80% face with both ears visible",
  },
  {
    label: "Postcard Photograph (4×6 in)",
    value: "10 KB to 200 KB · JPG/JPEG · Same recent photo (select 800×1200 px option above)",
  },
  {
    label: "2. Signature",
    value: "10 KB to 100 KB (4–30 KB in older cycles; default 25 KB fits both) · JPG/JPEG · Black ink",
  },
  {
    label: "3. Left & Right Fingers/Thumb",
    value: "10 KB to 200 KB · JPG/JPEG · Blue or black ink pad impressions on plain white paper",
  },
  { label: "Name & Date on Photo", value: "Toggle Stamp On/Off in Section 1 as specified in your active bulletin" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Create 35×45 mm (413×531 px) passport photos and 8-photo 4×6 glossy print sheets.",
  },
  {
    title: "White Background Photo Maker",
    href: "/white-background-photo-maker",
    description: "Brighten background and improve contrast on dull mobile passport photos.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or document cleanly to 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
  {
    title: "Compress PDF to 200 KB",
    href: "/compress-pdf-to-200kb",
    description: "Shrink category, PwD, or Class 10/12 certificate PDFs under 200 KB in your browser.",
  },
];

export default function NeetPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        NEET Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize all three NEET UG image uploads in one place: Passport Photo (10–200 KB),
        Signature (10–100 KB), and Left &amp; Right Hand Fingers/Thumb Impressions
        (10–200 KB) — 100% inside your browser.
      </p>

      {/* 3-File Interactive Tool at Top */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={photoPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize NEET UG Photo, Signature & Finger/Thumb Impressions"
        howToDescription="Step-by-step instructions to prepare NEET UG passport photo (10–200 KB), signature (10–100 KB), and left and right hand impressions (10–200 KB) locally."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with NTA / NEET. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="NEET UG Photo, Signature & Finger/Thumb Impression Guide (NTA Rules)"
      >
        <p>
          Every National Testing Agency (<strong>NTA</strong>) NEET (UG) application
          on{" "}
          <a
            href="https://neet.nta.nic.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            neet.nta.nic.in
          </a>{" "}
          requires candidates to upload clear, properly sized image files before payment
          and confirmation. Missing a background rule, submitting a smudged hand
          impression, or writing your signature in capital letters can trigger
          discrepancy notices during NTA&apos;s correction window or cause trouble at
          the examination centre. PhotoBhai groups all three core image uploads—your{" "}
          <strong>Passport Photo</strong>, <strong>Signature</strong>, and{" "}
          <strong>Left &amp; Right Hand Fingers and Thumb Impressions</strong>—onto one
          screen with verified presets.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. NEET UG Photo Rules (Passport 10–200 KB &amp; Postcard Option)
        </h3>
        <p>
          Your NEET UG passport photograph must be a recent colour photograph clicked
          against a <strong>plain white background</strong>. NTA bulletins specify that{" "}
          <strong>80% of the face should be visible</strong> including both ears,
          looking straight into the camera without any mask, cap, or tinted glasses.
          Spectacles are allowed only if used regularly and without flash glare hiding
          the eyes. File size must be between <strong>10 KB and 200 KB</strong> in
          JPG/JPEG format.
        </p>
        <p>
          In Section 1 above, you can switch between standard passport pixels (413 × 531
          px at 300 DPI or 276 × 354 px) and the <strong>4×6 inch postcard format</strong>{" "}
          (800 × 1200 px, also 10–200 KB) if you want to prepare your postcard photo from
          the same recent portrait. You can also toggle the Name &amp; Date of Photo
          (DOP) strip on or off depending on the exact wording in the current year&apos;s
          NTA Information Bulletin.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. How to Prepare Your NEET Signature (10–100 KB)
        </h3>
        <p>
          Sign on plain white unruled paper using a <strong>black ink pen</strong> in
          natural running handwriting. Never write your full name in ALL CAPITAL letters.
          PhotoBhai targets <strong>25 KB</strong> by default inside the{" "}
          <strong>10–100 KB</strong> window—a smart middle value that passes both newer
          10–100 KB portals and stricter 4–30 KB checks without losing stroke
          sharpness.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. How to Make Left &amp; Right Hand Fingers and Thumb Impressions
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Use a clean blue or black ink stamp pad:</strong> Press the fingers
            and thumb of your left hand neatly onto a fresh white sheet, then do the same
            for your right hand right beside or below it (following the layout shown in
            your NTA bulletin).
          </li>
          <li>
            <strong>Avoid excessive ink smudging:</strong> Wipe excess ink lightly on
            scrap paper first if your first print looks like a solid dark blob—the
            fingerprint ridge lines must remain clear.
          </li>
          <li>
            <strong>Photograph in daylight &amp; crop cleanly:</strong> Shoot straight
            from above without flash, upload into Section 3, tap{" "}
            <em>Brighten White Paper</em> if needed, and download the{" "}
            <strong>10–200 KB JPG</strong>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons NEET UG Rejects Photo, Signature or Impression Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Dark, patterned, or outdoor photo background:</strong> Selfies,
            curtains, or grey/blue studio walls are flagged during NTA verification. Use
            a plain white background.
          </li>
          <li>
            <strong>Face too small or ears hidden:</strong> Cropping too wide shrinks
            your face below the 80% framing guideline. Use the dotted oval guide in
            Section 1 so your head and shoulders fill the frame properly.
          </li>
          <li>
            <strong>Uploading only a single thumb instead of all fingers &amp; thumbs:</strong>{" "}
            Unlike banking exams that only ask for the left thumb, NEET UG specifically
            asks for left and right hand fingers and thumb impressions as instructed in
            the bulletin.
          </li>
          <li>
            <strong>Signature in capital letters or non-JPG format:</strong> Always
            upload genuine <code>.jpg</code> files rather than renamed PNG screenshots.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Postcard Photo, Admit Card Copies &amp; Browser Privacy
        </h3>
        <p>
          Keep at least six to eight physical passport prints and two to four 4×6 inch
          postcard prints of the exact same photograph you upload on{" "}
          <strong>neet.nta.nic.in</strong>. NTA requires candidates to paste the
          identical postcard photo onto the NEET admit card proforma and carry matching
          passport photos for attendance verification on exam day and later medical
          counselling rounds. Using one consistent portrait file across your form and
          hard-copy prints avoids identity mismatches at the exam centre gate.
        </p>
        <p>
          You can also prepare your 4×6 postcard version directly in Section 1 by
          choosing the <code>800 × 1200 px</code> option while keeping the output
          cleanly inside 10–200 KB. If your background wall looks slightly off-white or
          dim, gently raise Brightness and Contrast or use the{" "}
          <em>Brighten White Paper</em> preset on your signature and finger-impression
          scans so black or blue ink stands out cleanly. Every crop, stamp, and
          compression step runs 100% inside your own browser memory—your personal photos
          and fingerprints are never uploaded to any server.
        </p>
      </ExamToolSections>
    </div>
  );
}
