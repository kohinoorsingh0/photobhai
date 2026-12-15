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
      Loading Agniveer Navy photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "Agniveer Navy Photo & Signature Resizer";
const PAGE_DESCRIPTION =
  "Resize your Agniveer Navy photo and signature to the size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/agniveer-navy-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["agniveer-navy-photo"];
const sigPreset = EXAM_PRESETS["agniveer-navy-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-agniveer-navy-photo",
    stepNumber: 1,
    title: "Agniveer Navy Photograph",
    subtitle: "350 × 450 px (3.5×4.5 cm) · 10–50 KB JPG (or 30–100 KB)",
    preset: photoPreset,
    uploadTitle: "Upload your Agniveer Navy Slate Photo",
    downloadFilename: "agniveer-navy-photo-350x450.jpg",
    pixelOptions: [
      { label: "350 × 450 px (3.5×4.5 cm Standard)", widthPx: 350, heightPx: 450 },
      { label: "200 × 230 px (Compact C-DAC)", widthPx: 200, heightPx: 230 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-agniveer-navy-signature",
    stepNumber: 2,
    title: "Agniveer Navy Signature",
    subtitle: "350 × 150 px (3.5×1.5 cm) · 10–20 KB JPG (up to 50 KB)",
    preset: sigPreset,
    uploadTitle: "Upload your Agniveer Navy Signature",
    downloadFilename: "agniveer-navy-signature-350x150.jpg",
    pixelOptions: [
      { label: "350 × 150 px (3.5×1.5 cm Standard)", widthPx: 350, heightPx: 150 },
      { label: "140 × 60 px (Compact C-DAC)", widthPx: 140, heightPx: 60 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Defence", path: "/#defence" },
  { name: "Agniveer Navy Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your chest-slate portrait photo in Step 1",
    text: "Use a recent front-facing color photograph against a light or plain white background holding a black slate in front of your chest with your NAME (in CAPITAL letters) and Date of Photo in white chalk, align inside 350×450 px without clipping the slate, and keep Target Size at 35 KB inside 10–50 KB (also clears 30–100 KB).",
  },
  {
    name: "Download your Agniveer Navy photo JPG",
    text: "Verify the output badge reads 350×450 px and strictly sits inside 10–50 KB, then click Download Agniveer Navy Photograph JPG.",
  },
  {
    name: "Upload your running-hand signature in Step 2",
    text: "Sign cleanly on plain white unruled paper with black or dark blue ink (no CAPITAL letters), crop tightly inside 350×150 px, tap Brighten White Paper if shadows appear, and verify 10–20 KB.",
  },
  {
    name: "Download your signature JPG and complete live capture on agniveernavy.cdac.in",
    text: "Confirm the tracker displays 2/2 Ready, download your signature JPG, upload both files on the C-DAC Navy portal, and complete webcam or QR live photo capture.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai Agniveer Navy Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, brightness adjustment, and exact-KB JPEG compression runs strictly inside your own browser memory. Your files never leave your device.",
  },
  {
    question: "What are the official Agniveer Navy photo and signature sizes?",
    answer:
      "Indian Navy Agniveer (SSR/MR) guidelines on joinindiannavy.gov.in / agniveernavy.cdac.in specify JPG/JPEG files: Passport Photograph in 10–50 KB (30–100 KB on select C-DAC intake notices; 3.5×4.5 cm / 350×450 px) on a light or plain white background, and Signature in 10–20 KB (up to 50 KB on select C-DAC portals; 3.5×1.5 cm / 350×150 px) in black or dark blue ink on white paper.",
  },
  {
    question: "Does Agniveer Navy require uploading a slate photo or live webcam capture?",
    answer:
      "Both: Indian Navy Agniveer (SSR/MR) requires uploading your scanned passport photo holding a black slate in front of your chest with your Name (in CAPITAL letters) and Date of Photograph written in white chalk—AND completing a Live Photo Capture via webcam or mobile QR scan inside agniveernavy.cdac.in.",
  },
  {
    question: "Why might my Agniveer Navy photo or signature be rejected?",
    answer:
      "Common causes include missing or unreadable black-chalk-slate Name/DOP details, cropping off the chest slate, photos outside 10–50 KB (or 30–100 KB) or signatures over 20 KB, signatures written in ALL CAPITAL letters, dark backgrounds, caps/sunglasses, and PNG/WebP screenshots.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "Indian Navy Agniveer (SSR & MR) — joinindiannavy.gov.in / agniveernavy.cdac.in",
  },
  {
    label: "Photo Mode",
    value: "File Upload (Black Chalk Slate Photo) + Live Webcam / Mobile QR Capture on C-DAC portal",
  },
  {
    label: "Photograph Format & Size",
    value: "JPG / JPEG · 10–50 KB standard (30–100 KB in select intakes; 35 KB clears both) · 350×450 px",
  },
  {
    label: "Slate & Background Rules",
    value: "Light/plain white background; hold black slate at chest with NAME (CAPS) & DOP in white chalk",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG · 10–20 KB standard (up to 50 KB in select updates) · 350×150 px / 140×60 px",
  },
  {
    label: "Signature Ink & Paper",
    value: "Black or dark blue ink on plain unruled white paper; running handwriting (no CAPITAL letters)",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "Agniveer Army Photo & Signature Resizer",
    href: "/agniveer-army-photo-signature-resizer",
    description: "Resize Indian Army Agniveer photo (5–20 KB) & signature (5–10 KB) JPGs.",
  },
  {
    title: "Indian Navy SSR/MR Photo & Signature Resizer",
    href: "/indian-navy-ssr-mr-photo-signature-resizer",
    description: "Prepare Indian Navy SSR & MR intake photo and signature files in browser.",
  },
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Create clean white-background passport photos and 8-photo 4×6 print sheets.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or scan cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function AgniveerNavyPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        Agniveer Navy Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your Indian Navy Agniveer (SSR &amp; MR) black-slate passport photo (350×450 px,
        10–50 KB) and signature (350×150 px, 10–20 KB) JPG files directly inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize Agniveer Navy Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your Indian Navy Agniveer (SSR & MR) slate photograph to 10–50 KB and signature to 10–20 KB JPG."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with the Indian Navy. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="Agniveer Navy (SSR/MR) Slate Photo, Live Capture & Signature Rules & Rejection Fixes"
      >
        <p>
          Applicants registering for{" "}
          <strong>
            Indian Navy Agniveer SSR (Senior Secondary Recruit) and MR (Matric Recruit)
          </strong>{" "}
          batches through{" "}
          <a
            href="https://www.joinindiannavy.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            joinindiannavy.gov.in
          </a>{" "}
          and the C-DAC portal (<code>agniveernavy.cdac.in</code>) must follow defence-specific
          rules that differ completely from Indian Army Agniveer. Beyond stricter 10–50 KB
          photo and 10–20 KB signature ceilings, the Navy portal enforces a mandatory{" "}
          <strong>black chalk slate portrait</strong> alongside a{" "}
          <strong>Live Webcam / Mobile QR Photo Capture</strong> step during form submission.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official Agniveer Navy Photograph Rules (Black Chalk Slate + 10–50 KB)
        </h3>
        <p>
          Per Indian Navy Agniveer SSR/MR intake instructions, your uploaded photograph must be a
          recent color passport portrait (3.5 × 4.5 cm, default <strong>350 × 450 px</strong>)
          saved in <strong>JPG/JPEG</strong> format between <strong>10 KB and 50 KB</strong>{" "}
          (select C-DAC cycles specify 30–100 KB, so targeting <strong>35 KB</strong> satisfies
          both ranges cleanly). Stand against a <strong>plain white or light-colored background</strong>{" "}
          with both ears clearly visible, neutral expression, and zero caps, hats, or
          dark/tinted glasses.
        </p>
        <p>
          Crucially, Indian Navy Agniveer notifications mandate holding a{" "}
          <strong>black slate in front of your chest</strong> with your{" "}
          <strong>Full Name (in CAPITAL letters)</strong> and the{" "}
          <strong>Date of Photograph (DOP)</strong> written legibly on it using{" "}
          <strong>white chalk</strong>. When cropping inside Step 1 above, keep both your face
          (70–80% framing) and the black chalk slate cleanly inside the 350 × 450 px frame so no
          letters get clipped. During registration on <code>agniveernavy.cdac.in</code>, also
          complete the Live Photo Capture via webcam or mobile QR scan in even daylight.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official Agniveer Navy Signature Rules (10–20 KB JPG, Running Hand)
        </h3>
        <p>
          Your Agniveer Navy signature must be signed personally on clean, unruled white paper
          using a <strong>black or dark blue ink pen</strong>, photographed flat from above, and
          saved as a genuine <strong>JPG/JPEG</strong> matching <strong>3.5 × 1.5 cm</strong>{" "}
          (default <strong>350 × 150 px</strong> or <code>140 × 60 px</code>) strictly between{" "}
          <strong>10 KB and 20 KB</strong> (select C-DAC updates extend up to 50 KB, so{" "}
          <strong>15 KB</strong> passes every portal validator). Always sign in your normal
          running handwriting—signatures written in <strong>ALL CAPITAL / BLOCK letters</strong>{" "}
          or copied from digital stamps are rejected.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Resize Agniveer Navy Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare Slate Photo (Step 1):</strong> Upload your studio or clean-wall
            portrait holding the white-chalk black slate, position your head and slate cleanly
            inside <code>350 × 450 px</code>, keep Target Size at <strong>35 KB</strong> (clears
            10–50 KB and 30–100 KB), and click <em>Download Agniveer Navy Photograph JPG</em>.
          </li>
          <li>
            <strong>Prepare Signature (Step 2):</strong> Capture a glare-free top-down photo of
            your black or dark-blue ink signature on white paper, tap{" "}
            <em>Brighten White Paper</em> if indoor shadows dimmed the paper, crop tightly inside{" "}
            <code>350 × 150 px</code>, confirm <strong>10–20 KB</strong>, and click{" "}
            <em>Download Agniveer Navy Signature JPG</em>.
          </li>
          <li>
            <strong>Verify Tracker &amp; Submit on C-DAC:</strong> Confirm the top tracker reads{" "}
            <strong>2/2 Ready</strong> before uploading both JPG files onto{" "}
            <code>agniveernavy.cdac.in</code> and completing live webcam/QR capture.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons Agniveer Navy Forms Reject Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Missing or cropped black chalk slate:</strong> Uploading a plain studio
            photo without the white-chalk Name (CAPS) + DOP chest slate leads to form rejection.
          </li>
          <li>
            <strong>Files outside 10–50 KB (photo) or over 20 KB (signature):</strong> Raw camera
            files or bloated uncropped signatures fail C-DAC upload checks immediately.
          </li>
          <li>
            <strong>Signature in ALL CAPITAL letters or blurred scans:</strong> Block lettering,
            ruled notebook lines, or dim lighting over white paper fail scrutiny.
          </li>
          <li>
            <strong>PNG, WebP, or HEIC screenshots:</strong> Ensure both uploads are true binary{" "}
            <code>.jpg</code> files, and inspect both previews before fee payment.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Pre-Submission Check for Indian Navy SSR &amp; MR Applicants
        </h3>
        <p>
          Before locking your Indian Navy Agniveer application on <code>agniveernavy.cdac.in</code>,
          open both downloaded files—<code>agniveer-navy-photo-350x450.jpg</code> (35 KB) and{" "}
          <code>agniveer-navy-signature-350x150.jpg</code> (15 KB)—to verify crisp white chalk
          text on the slate, clear facial contrast, and clean ink strokes. Keep extra physical
          prints of your slate portrait for Stage II PFT and INS Chilka verification. Every crop
          and exact-KB compression in PhotoBhai runs 100% locally in your browser memory with zero
          server uploads.
        </p>
      </ExamToolSections>
    </div>
  );
}
