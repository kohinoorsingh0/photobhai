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
      Loading UPSC IES photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "UPSC IES Photo & Signature Resizer";
const PAGE_DESCRIPTION =
  "Resize your UPSC IES photo and signature to the official size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/upsc-ies-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["upsc-ies-photo"];
const sigPreset = EXAM_PRESETS["upsc-ies-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-upsc-ies-photo",
    stepNumber: 1,
    title: "UPSC IES (ESE) Photograph",
    subtitle: "350×350 to 1000×1000 px (default 500×500) · 20–200 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your UPSC IES Passport Photo",
    downloadFilename: "upsc-ies-photo-500x500.jpg",
    pixelOptions: [
      { label: "500 × 500 px (Default)", widthPx: 500, heightPx: 500 },
      { label: "350 × 350 px (Minimum)", widthPx: 350, heightPx: 350 },
      { label: "700 × 700 px (High Res)", widthPx: 700, heightPx: 700 },
    ],
    showFaceGuide: true,
    showNameDateControls: true,
  },
  {
    slotId: "slot-upsc-ies-signature",
    stepNumber: 2,
    title: "UPSC IES (ESE) Signature",
    subtitle: "350–500 px (default 400×400) · 20–100 KB JPG",
    preset: sigPreset,
    uploadTitle: "Upload your UPSC IES Signature",
    downloadFilename: "upsc-ies-signature-400x400.jpg",
    pixelOptions: [
      { label: "400 × 400 px (Default)", widthPx: 400, heightPx: 400 },
      { label: "350 × 350 px (Min IES)", widthPx: 350, heightPx: 350 },
      { label: "500 × 500 px (Max IES)", widthPx: 500, heightPx: 500 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "UPSC", path: "/#upsc" },
  { name: "UPSC IES Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent IES portrait photo in Step 1",
    text: "Use a crisp front-facing photo against a plain white or off-white wall (~75% face coverage, both ears clear), crop inside 500×500 px, and toggle Name & Date strip if specified by your ESE notice.",
  },
  {
    name: "Download your UPSC IES photo JPG (20–200 KB)",
    text: "Verify the resized photo sits cleanly between 20 KB and 200 KB and at least 350×350 px, then click Download UPSC IES Photo JPG.",
  },
  {
    name: "Upload your black-ink IES signature in Step 2",
    text: "Sign in running hand with black ink on plain white unruled paper (3 stacked vertical signatures spaced cleanly apart if prompted by the CAF layout), crop inside 400×400 px, and verify 20–100 KB.",
  },
  {
    name: "Download your IES signature JPG and upload on upsconline.nic.in",
    text: "Check that the readiness tracker displays 2/2 Ready, download your 20–100 KB signature JPG, and submit both files in your Engineering Services application.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai UPSC IES Photo & Signature Resizer is 100% free with unlimited downloads, no account signup, and no watermarks.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Cropping, white-paper brightening, optional Name & Date strip stamping, and exact-KB compression run strictly inside your browser memory. Your files never leave your device.",
  },
  {
    question: "What are the official UPSC IES (Engineering Services) photo and signature sizes?",
    answer:
      "Updated UPSC Engineering Services (IES/ESE) guidelines on upsconline.nic.in specify JPG/JPEG files: photograph in 20–200 KB (OTR allows up to 300 KB) with 350×350 to 1000×1000 px dimensions, and signature in 20–100 KB within 350–500 px bounds.",
  },
  {
    question: "Does UPSC IES require live photo capture or file upload?",
    answer:
      "You upload both your recent portrait photo JPG and signature JPG inside UPSC OTR / CAF registration, and updated application portals also trigger a live webcam or mobile camera capture during final submission to verify against your uploaded photo.",
  },
  {
    question: "Do I need three vertical signatures in one image for UPSC IES?",
    answer:
      "Under updated UPSC Common Application Form (CAF) rules used across Engineering Services (ESE), candidates are frequently instructed to sign three times vertically (one below the other with clear spacing) in black ink on plain white paper as one single 350–500 px, 20–100 KB JPG file.",
  },
];

const specRows = [
  { label: "Exam / Portal", value: "UPSC IES / ESE (Engineering Services — Civil, Mech, Elec, E&T) — upsconline.nic.in" },
  { label: "Photo Mode", value: "File Upload required (+ live webcam/mobile photo capture during submission)" },
  { label: "Photograph Format & Size", value: "JPG / JPEG · 20 KB to 200 KB (OTR upper cap 300 KB)" },
  { label: "Photograph Dimensions & BG", value: "350×350 px to 1000×1000 px (default 500×500 px) · White / off-white background, ~75% face" },
  { label: "Signature Format & Size", value: "JPG / JPEG · 20 KB to 100 KB (350×350 px to 500×500 px; default 400×400 px)" },
  { label: "Signature Ink & Layout", value: "Black ink on plain white unruled paper (3 spaced vertical signatures if prompted by CAF)" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "UPSC Photo & Signature Resizer",
    href: "/upsc-photo-signature-resizer",
    description: "Resize UPSC CSE, NDA, CDS & OTR photo and signature to 20–300 KB JPG.",
  },
  {
    title: "UPSC IFS Photo & Signature Resizer",
    href: "/upsc-ifs-photo-signature-resizer",
    description: "Format UPSC Indian Forest Service photo (20–200 KB) & signature (20–100 KB).",
  },
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Build 35×45 mm passport photos with white background or 8-photo 4×6 sheets.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or scan cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function UpscIesPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        UPSC IES Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your UPSC Engineering Services (IES / ESE) photograph (20–200 KB) and
        signature (20–100 KB, 350–500 px) JPG files privately inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize UPSC IES Photo and Signature Online"
        howToDescription="Step-by-step guide to formatting your UPSC Engineering Services (IES/ESE) photograph to 20–200 KB and signature to 20–100 KB JPG inside your browser."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with UPSC. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="UPSC IES (Engineering Services / ESE) Photo & Signature Rules, Steps & Rejection Fixes"
      >
        <p>
          Engineering graduates in Civil, Mechanical, Electrical, and Electronics &amp;
          Telecommunication streams applying for the{" "}
          <strong>UPSC Indian Engineering Services / Engineering Services Examination (IES / ESE)</strong>{" "}
          via{" "}
          <a
            href="https://upsconline.nic.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            upsconline.nic.in
          </a>{" "}
          must prepare both a passport-style digital portrait and a crisp handwritten
          signature. While UPSC One-Time Registration (OTR) references broader caps, updated
          Engineering Services Common Application Form (CAF) validators enforce stricter file
          size and pixel windows—making it essential to export files tailored specifically
          for IES/ESE requirements rather than reusing loose generic presets.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official UPSC IES Photograph Rules (20–200 KB, 350–1000 px)
        </h3>
        <p>
          Your uploaded IES/ESE candidate photograph must be saved as a genuine{" "}
          <strong>JPG/JPEG</strong> measuring between <strong>350 × 350 px and 1000 × 1000 px</strong>,
          compressed cleanly inside <strong>20 KB to 200 KB</strong> (remaining below 200 KB
          clears both stricter ESE/CAF limits and the 300 KB OTR ceiling). Capture a recent
          color portrait against a plain white or off-white wall so your face fills around{" "}
          <strong>75% of the frame</strong> with both ears clearly visible and zero harsh
          side shadows.
        </p>
        <p>
          Keep eyes looking straight at the camera with no caps, sunglasses, masks, or
          reflective spectacles. Whenever your active Engineering Services notification calls
          for printing the candidate&apos;s name and photo date at the bottom, enable the
          built-in Name &amp; Date strip in Step 1 above. During form submission on{" "}
          <code>upsconline.nic.in</code>, UPSC also mandates a live webcam or smartphone
          photo capture that cross-matches against your uploaded JPG file.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official UPSC IES Signature Rules (20–100 KB, 350–500 px)
        </h3>
        <p>
          For UPSC Engineering Services applications, keep your signature JPG strictly
          within <strong>20 KB to 100 KB</strong> and inside{" "}
          <strong>350 × 350 px to 500 × 500 px</strong> dimensions (PhotoBhai defaults to{" "}
          <strong>400 × 400 px at 50 KB</strong>). Sign naturally in running hand with a{" "}
          <strong>black ink pen</strong> on plain white, unruled A4 paper—do not write in
          ALL CAPITAL block letters.
        </p>
        <p>
          Watch carefully for UPSC&apos;s updated <strong>triple-signature CAF layout</strong>:
          many recent Engineering Services upload prompts require signing your name{" "}
          <strong>three times vertically (one below the other)</strong> on blank white paper
          with clean whitespace separating each signature, then scanning all three together
          in a single upright JPG image. Using our square <code>400 × 400 px</code> box leaves
          ample height so none of the three rows touches the edges or overlaps.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Resize Both UPSC IES Files in PhotoBhai
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Crop &amp; Optimize Photograph (Step 1):</strong> Upload your portrait,
            center your head inside the 500×500 px guide, toggle the optional Name &amp;
            Date strip if needed for your cycle, confirm size sits inside 20–200 KB, and
            download <code>upsc-ies-photo-500x500.jpg</code>.
          </li>
          <li>
            <strong>Crop &amp; Clean Signature (Step 2):</strong> Upload your white-paper
            signature scan, tap <em>Brighten White Paper</em> if warm indoor bulbs left a
            greyish tint, crop neatly inside 400×400 px (350–500 px range), confirm 20–100 KB,
            and download <code>upsc-ies-signature-400x400.jpg</code>.
          </li>
          <li>
            <strong>Confirm Tracker Readiness:</strong> Verify the File Readiness Tracker at
            the top displays <strong>2/2 Ready</strong> before logging into{" "}
            <code>upsconline.nic.in</code>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common UPSC IES Rejections &amp; Final Check
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Undersized pixel dimensions below 350×350 px:</strong> SSC-sized strips
            (such as 140×60 px) fail UPSC portal checks immediately because both width and
            height must sit inside 350–500 px for signatures and 350–1000 px for photos.
          </li>
          <li>
            <strong>Files exceeding 200 KB (photo) or 100 KB (signature):</strong> Heavy raw
            smartphone captures get blocked during CAF submission.
          </li>
          <li>
            <strong>PNG/WebP screenshots, faint blue ink, or lined sheets:</strong> Always
            export a genuine upright <code>.jpg</code> with dark black ink on plain white paper.
          </li>
          <li>
            <strong>Uploading one signature when CAF requests three stacked lines:</strong>{" "}
            Inspect the sample graphic shown beside the upload field on your active form.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Pre-Submission Checklist for ESE Prelims &amp; Main DAF
        </h3>
        <p>
          Before clicking final submit on your UPSC Engineering Services Prelims or Main
          Detailed Application Form (DAF), inspect both downloaded files once in your
          phone gallery or desktop folder. Verify that your portrait has clean light-colored
          background contrast with clear ears and eyes, that your signature reads crisply
          at thumbnail preview size without cropped letters or stray ink marks, that both
          files sit inside 20–200 KB (photo) and 20–100 KB (signature), and that filenames
          contain no special characters (for example, stick to simple alphanumeric names
          like <code>upsc-ies-photo-500x500.jpg</code>). Also keep a saved backup alongside
          your OTR login credentials for later DAF stages. Because PhotoBhai performs all
          cropping, paper brightening, optional Name &amp; Date stamping, and exact-KB JPG
          compression 100% locally inside your browser without server uploads, your
          personal files stay completely private on your own device.
        </p>
      </ExamToolSections>
    </div>
  );
}
