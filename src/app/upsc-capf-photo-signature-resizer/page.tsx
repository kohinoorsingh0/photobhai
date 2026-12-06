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
      Loading UPSC CAPF photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "UPSC CAPF Photo & Signature Resizer";
const PAGE_DESCRIPTION =
  "Resize your UPSC CAPF photo and signature to the official size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/upsc-capf-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["upsc-capf-photo"];
const sigPreset = EXAM_PRESETS["upsc-capf-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-upsc-capf-photo",
    stepNumber: 1,
    title: "UPSC CAPF Photograph",
    subtitle: "350×350 to 1000×1000 px (default 500×500) · 20–200 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your UPSC CAPF Passport Photo",
    downloadFilename: "upsc-capf-photo-500x500.jpg",
    pixelOptions: [
      { label: "500 × 500 px (Default)", widthPx: 500, heightPx: 500 },
      { label: "350 × 350 px (Minimum)", widthPx: 350, heightPx: 350 },
      { label: "700 × 700 px (High Res)", widthPx: 700, heightPx: 700 },
    ],
    showFaceGuide: true,
    showNameDateControls: true,
  },
  {
    slotId: "slot-upsc-capf-signature",
    stepNumber: 2,
    title: "UPSC CAPF Signature",
    subtitle: "350–500 px (default 400×400) · 20–100 KB JPG",
    preset: sigPreset,
    uploadTitle: "Upload your UPSC CAPF Signature",
    downloadFilename: "upsc-capf-signature-400x400.jpg",
    pixelOptions: [
      { label: "400 × 400 px (Default)", widthPx: 400, heightPx: 400 },
      { label: "350 × 350 px (Min CAPF)", widthPx: 350, heightPx: 350 },
      { label: "500 × 500 px (Max CAPF)", widthPx: 500, heightPx: 500 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "UPSC", path: "/#upsc" },
  { name: "UPSC CAPF Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent portrait photo in Step 1",
    text: "Use a sharp frontal photo taken against a plain white or light-colored wall (~75% face coverage, within 10 days of notification), crop inside 500×500 px, and toggle Name & Date strip if required.",
  },
  {
    name: "Download your UPSC CAPF photo JPG (20–200 KB)",
    text: "Check that the output falls between 20 KB and 200 KB and at least 350×350 px, then click Download UPSC CAPF Photo JPG.",
  },
  {
    name: "Upload your black-ink signature in Step 2",
    text: "Write clearly in black ink on plain white unruled paper (sign 3 times vertically if your active CAPF CAF module prompts for triple signatures) and crop inside 400×400 px (350–500 px bounds).",
  },
  {
    name: "Download your CAPF signature JPG (20–100 KB)",
    text: "Confirm the tracker shows 2/2 Ready, download your 20–100 KB signature JPG, and upload both files cleanly on upsconline.nic.in.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai UPSC CAPF Photo & Signature Resizer is 100% free with unlimited downloads, no signup wall, and no watermarks.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Cropping, Name & Date strip generation, background brightening, and exact-KB JPEG compression all run 100% inside your own browser memory.",
  },
  {
    question: "What are the official UPSC CAPF (AC) photo and signature sizes?",
    answer:
      "UPSC CAPF Assistant Commandant guidelines on upsconline.nic.in require JPG/JPEG files: photograph in 20–200 KB (OTR allows up to 300 KB) with 350×350 to 1000×1000 px dimensions, and signature in 20–100 KB (350–500 px boundaries).",
  },
  {
    question: "Does UPSC CAPF require live photo capture or file upload?",
    answer:
      "You upload both your scanned photograph JPG and signature JPG during UPSC CAPF OTR / registration, and updated UPSC application modules also include live webcam or mobile camera capture verification during form submission.",
  },
  {
    question: "Do I need three vertical signatures in one image for UPSC CAPF?",
    answer:
      "Updated UPSC Common Application Form (CAF) instructions specify signing three times vertically (one below another) in black ink on plain white paper and uploading them in one 350–500 px, 20–100 KB JPG file—check your active CAPF form prompt before scanning.",
  },
];

const specRows = [
  { label: "Exam / Portal", value: "UPSC CAPF (Assistant Commandants) — upsconline.nic.in / upsc.gov.in" },
  { label: "Photo Mode", value: "File Upload required (+ portal live camera verification during submission)" },
  { label: "Photograph Format & Size", value: "JPG / JPEG · 20 KB to 200 KB (OTR cap up to 300 KB)" },
  { label: "Photograph Dimensions & BG", value: "350×350 px to 1000×1000 px (default 500×500 px) · White/light background, ~75% face" },
  { label: "Signature Format & Size", value: "JPG / JPEG · 20 KB to 100 KB (350×350 px to 500×500 px; default 400×400 px)" },
  { label: "Signature Ink & Layout", value: "Black ink on plain white paper (3 stacked vertical signatures if specified by CAF)" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "UPSC Photo & Signature Resizer",
    href: "/upsc-photo-signature-resizer",
    description: "Resize UPSC CSE, NDA, CDS & OTR photo and signature to 20–300 KB JPG.",
  },
  {
    title: "SSC CPO Signature Resizer",
    href: "/ssc-cpo-signature-resizer",
    description: "Format SSC CPO (SI in Delhi Police & CAPF) signatures to 10–20 KB JPG.",
  },
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Prepare 35×45 mm passport photos with white background or 4×6 print sheets.",
  },
  {
    title: "White Background Photo Maker",
    href: "/white-background-photo-maker",
    description: "Clean up dull smartphone photo backgrounds white before cropping for UPSC.",
  },
];

export default function UpscCapfPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        UPSC CAPF Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Prepare your UPSC CAPF (Assistant Commandant) photograph (20–200 KB) and
        signature (20–100 KB, 350–500 px) JPG files completely inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize UPSC CAPF Photo and Signature Online"
        howToDescription="Step-by-step guide to formatting your UPSC CAPF (Assistant Commandants) photograph to 20–200 KB and signature to 20–100 KB JPG inside your browser."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with UPSC. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="UPSC CAPF (Assistant Commandants) Photo & Signature Rules, Steps & Rejection Fixes"
      >
        <p>
          Candidates applying for the{" "}
          <strong>UPSC Central Armed Police Forces (CAPF — Assistant Commandants)</strong>{" "}
          examination for BSF, CRPF, CISF, ITBP, and SSB via{" "}
          <a
            href="https://upsconline.nic.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            upsconline.nic.in
          </a>{" "}
          must upload both a compliant digital photograph and a clean scanned signature
          inside the One-Time Registration (OTR) and Common Application Form (CAF). Unlike
          SSC exams that only accept a signature upload, UPSC CAPF checks strict pixel
          and KB thresholds on <strong>both</strong> files—and updated UPSC CAPF CAF
          instructions enforce tighter caps than broad legacy OTR defaults.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official UPSC CAPF Photograph Rules (20–200 KB, 350–1000 px)
        </h3>
        <p>
          Your CAPF candidate photograph must be a genuine <strong>JPG/JPEG</strong>{" "}
          measuring between <strong>350 × 350 pixels and 1000 × 1000 pixels</strong>,
          with a file size safely between <strong>20 KB and 200 KB</strong> (staying in
          20–200 KB satisfies both tighter CAF checks and the 300 KB OTR ceiling). Use a
          recent color photograph taken within 10 days of the notification start date,
          against a plain white or light-colored wall, with your face covering roughly{" "}
          <strong>75% of the frame</strong> and both ears visible.
        </p>
        <p>
          Recent UPSC notifications also ask for the candidate&apos;s{" "}
          <strong>name and date on which the photograph was taken</strong> when printed
          in the form instructions, and updated portal flows perform live camera photo
          verification during submission. Remove caps, hats, dark glasses, and reflective
          spectacles before taking your portrait, and use Step 1 above to add the Name
          &amp; Date strip automatically whenever your cycle requires it.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official UPSC CAPF Signature Rules (20–100 KB, 350–500 px)
        </h3>
        <p>
          Under UPSC&apos;s updated Common Application Form (CAF) guidelines used for CAPF
          (AC), the signature upload carries tighter limits than Civil Services OTR: keep
          your JPG file strictly between <strong>20 KB and 100 KB</strong> with pixel
          dimensions inside <strong>350 × 350 px to 500 × 500 px</strong> (PhotoBhai
          defaults to <strong>400 × 400 px at 50 KB</strong>). Sign with{" "}
          <strong>black ink on plain white unruled paper</strong>.
        </p>
        <p>
          Pay special attention to the <strong>triple-signature rule</strong> when shown
          on your active UPSC CAPF upload prompt: UPSC CAF instructions require signing
          your name <strong>three times vertically</strong> (one below the other) on white
          paper and scanning all three signatures together into a single JPG file. Because
          a vertical stack fits naturally inside a square <code>400 × 400 px</code> box,
          leaving comfortable spacing between the three lines prevents cramped overlap.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step Guide Using PhotoBhai
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare Photo (Step 1):</strong> Upload your portrait, align your
            head inside the 1:1 square guide (500×500 px default), turn on the optional Name
            &amp; Date strip if applicable, confirm size is 20–200 KB, and download{" "}
            <code>upsc-capf-photo-500x500.jpg</code>.
          </li>
          <li>
            <strong>Prepare Signature (Step 2):</strong> Upload your clear white-paper
            signature photo, tap <em>Brighten White Paper</em> if shadows appear, crop
            inside 400×400 px (350–500 px range), confirm 20–100 KB, and download{" "}
            <code>upsc-capf-signature-400x400.jpg</code>.
          </li>
          <li>
            <strong>Verify Tracker &amp; Submit:</strong> Confirm the top File Readiness
            Tracker reads <strong>2/2 Ready</strong> before logging into{" "}
            <code>upsconline.nic.in</code>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common UPSC CAPF Upload Errors &amp; Rejection Reasons
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Pixel dimensions below 350×350 px or above 500 px for signature:</strong>{" "}
            Generic SSC-sized 140×60 px signatures get instantly rejected by UPSC portals
            because both width and height must be at least 350 px.
          </li>
          <li>
            <strong>Photo over 200 KB or signature over 100 KB:</strong> Uploading a
            250 KB signature works on older OTR screens but fails tighter 100 KB CAF
            validation.
          </li>
          <li>
            <strong>Single horizontal strip when CAF asks for three stacked signatures:</strong>{" "}
            Always inspect the live sample preview box next to the upload button inside
            your CAPF dashboard.
          </li>
          <li>
            <strong>Dark shadows, ruled notebook paper, or blue-faint pen strokes:</strong>{" "}
            Use pure black ballpoint/gel pen on clean unruled white A4 paper in daylight.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Pre-Submission Checklist for CAPF Assistant Commandant Candidates
        </h3>
        <p>
          Before pressing final submit on your UPSC CAPF (AC) application form, double-check
          both downloaded files directly in your phone gallery or laptop folder. Confirm
          that your portrait photo stays clean and natural between 20 KB and 200 KB with
          at least 350 × 350 pixels, plain light background, visible ears, and an accurate
          Name &amp; Date strip if printed under your cycle&apos;s notice. Next, inspect{" "}
          <code>upsc-capf-signature-400x400.jpg</code> at 100% zoom to verify that your ink
          looks solid black, fills the 350–500 px canvas cleanly without blurred edges or
          notebook lines, and stays inside 20–100 KB so it passes both CAF and OTR checks.
          Because PhotoBhai performs all cropping, background brightening, optional Name
          &amp; Date stamping, and exact-KB compression strictly inside your own browser
          memory with zero server uploads, your personal identity files stay private on
          your device at all times.
        </p>
      </ExamToolSections>
    </div>
  );
}
