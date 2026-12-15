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
      Loading AFCAT photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "AFCAT Photo & Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your AFCAT photo and signature to the official size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/afcat-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["afcat-photo"];
const sigPreset = EXAM_PRESETS["afcat-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-afcat-photo",
    stepNumber: 1,
    title: "AFCAT Passport Photograph",
    subtitle: "413 × 531 px (3.5×4.5 cm) · 100–200 KB JPG (or 10–50 KB)",
    preset: photoPreset,
    uploadTitle: "Upload your AFCAT Passport Photo",
    downloadFilename: "afcat-photo-413x531.jpg",
    pixelOptions: [
      { label: "413 × 531 px (3.5×4.5 cm @ 300 DPI)", widthPx: 413, heightPx: 531 },
      { label: "350 × 450 px (3.5×4.5 cm Compact)", widthPx: 350, heightPx: 450 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-afcat-signature",
    stepNumber: 2,
    title: "AFCAT Signature",
    subtitle: "420 × 180 px (3.5×1.5 cm) · 80–150 KB JPG (or 10–50 KB)",
    preset: sigPreset,
    uploadTitle: "Upload your AFCAT Signature",
    downloadFilename: "afcat-signature-420x180.jpg",
    pixelOptions: [
      { label: "420 × 180 px (3.5×1.5 cm Wide)", widthPx: 420, heightPx: 180 },
      { label: "350 × 150 px (3.5×1.5 cm Standard)", widthPx: 350, heightPx: 150 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Defence", path: "/#defence" },
  { name: "AFCAT Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent AFCAT portrait photo in Step 1",
    text: "Use a recent front-facing color photograph against a plain light or white background in formal civilian attire (no black slate needed, no camouflage/NCC uniform unless serving). Align cleanly inside 413×531 px and keep Target Size at 130 KB for 100–200 KB (or slide to 35 KB for legacy 10–50 KB cycles).",
  },
  {
    name: "Download your AFCAT photo JPG",
    text: "Verify the output badge confirms 413×531 px and sits inside your active notification KB range, then click Download AFCAT Passport Photograph JPG.",
  },
  {
    name: "Upload your running-hand signature in Step 2",
    text: "Sign cleanly with black ink on plain white paper (running handwriting, no CAPITAL letters), crop tightly inside 420×180 px, click Brighten White Paper if shaded, and match 80–150 KB (or slide to 30 KB if prompted for 10–50 KB).",
  },
  {
    name: "Download your signature JPG and finish webcam capture on afcat.cdac.in",
    text: "Confirm File Readiness Tracker displays 2/2 Ready, download your signature JPG, prepare your 50–100 KB thumb impression (Left for Male, Right for Female), and complete Live Photo Capture on afcat.cdac.in.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai AFCAT Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration required.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, brightness enhancement, and JPEG compression executes completely inside your local web browser memory. Your files never touch an external server.",
  },
  {
    question: "What are the official AFCAT photo and signature sizes?",
    answer:
      "Recent Indian Air Force AFCAT notifications on afcat.cdac.in / afcat.edcil.co.in specify JPG/JPEG files: Passport Photograph in 100–200 KB (legacy notices listed 10–50 KB) at standard 3.5×4.5 cm passport aspect ratio on a light background; Signature in 80–150 KB (legacy notices 10–50 KB) in black ink on white paper; plus Thumb Impression in 50–100 KB (Male: Left Thumb, Female: Right Thumb).",
  },
  {
    question: "Does AFCAT require uploading a photo or live webcam capture?",
    answer:
      "Both. On the AFCAT portal, applicants upload their scanned passport-size color photograph AND complete a real-time Live Photo Capture through a webcam or front camera during online registration so the system matches your live image against the uploaded portrait.",
  },
  {
    question: "Why might my AFCAT photo or signature be rejected?",
    answer:
      "Common causes include uploading outside current AFCAT limits (below 100 KB for photos or below 80 KB for signatures on recent cycles), wearing NCC or camouflage uniforms in the photo, signing in ALL CAPITAL letters, dark backgrounds, tinted glasses/caps, or uploading PNG/WebP screenshots.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "Indian Air Force AFCAT (Flying, Ground Duty Tech & Non-Tech) — afcat.cdac.in / afcat.edcil.co.in",
  },
  {
    label: "Photo Capture Mode",
    value: "File Upload (Standard Civilian Portrait, No Slate) + Live Webcam Photo Capture on portal",
  },
  {
    label: "Photograph Format & Size",
    value: "JPG / JPEG · 100–200 KB (current intakes) or 10–50 KB (legacy) · 3.5×4.5 cm (413×531 px)",
  },
  {
    label: "Background & Attire",
    value: "Plain light/white background, both ears visible, formal civilian wear (no NCC/camouflage uniform)",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG · 80–150 KB (current intakes) or 10–50 KB (legacy) · 3.5×1.5 cm (420×180 px)",
  },
  {
    label: "Thumb Impression (Also Required)",
    value: "50–100 KB JPG on white paper · Male: Left Thumb (LTI) / Female: Right Thumb (RTI)",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "Agniveer Air Force Photo & Signature Resizer",
    href: "/agniveer-airforce-photo-signature-resizer",
    description: "Prepare Agniveervayu chest-slate photo (100–200 / 10–50 KB) and signature JPGs.",
  },
  {
    title: "UPSC CAPF Photo & Signature Resizer",
    href: "/upsc-capf-photo-signature-resizer",
    description: "Resize UPSC CAPF AC photo (20–200 KB) & signature (20–100 KB, 350–500 px).",
  },
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Create white-background 35×45 mm passport photos and 8-photo 4×6 print sheets.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any image or thumb impression scan cleanly under 50 KB, 100 KB, or 200 KB.",
  },
];

export default function AfcatPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        AFCAT Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your Indian Air Force AFCAT passport photograph (413×531 px, 100–200 KB) and
        signature (420×180 px, 80–150 KB) JPG files directly in your browser without server uploads.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize AFCAT Photo and Signature Online"
        howToDescription="Step-by-step instructions to format and resize your Indian Air Force AFCAT passport photograph and signature JPG files online."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with the Indian Air Force / AFCAT. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="AFCAT Photograph, Signature, Thumb Impression & Live Capture Rules"
      >
        <p>
          Graduate candidates applying for Flying Branch, Ground Duty (Technical), and Ground Duty
          (Non-Technical) entries through{" "}
          <a
            href="https://afcat.cdac.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            afcat.cdac.in
          </a>{" "}
          (and <code>afcat.edcil.co.in</code>) must match strict C-DAC / IAF document validation
          thresholds. Unlike Agniveer Air Force or Navy, <strong>AFCAT does not use a chest
          slate</strong>, yet recent AFCAT cycles enforce larger minimum file sizes—requiring{" "}
          <strong>100–200 KB</strong> for passport photographs and <strong>80–150 KB</strong> for
          signatures—so files below 100 KB or 80 KB are immediately blocked during upload.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official AFCAT Photograph Rules (100–200 KB JPG, Civilian Attire)
        </h3>
        <p>
          Per AFCAT registration bulletins, upload a recent color passport-size photograph taken
          against a <strong>plain light or white background</strong>, looking directly into the
          camera with both ears clearly visible. Wear neat formal civilian clothing—do not wear
          military camouflage or NCC uniforms unless you are a serving Armed Forces candidate. Caps,
          hats, and tinted glasses are prohibited (turban exceptions apply to Sikh applicants).
          Current AFCAT cycles enforce <strong>100 KB to 200 KB</strong> in{" "}
          <strong>JPG/JPEG</strong> format, so Step 1 defaults to <strong>413 × 531 px</strong>{" "}
          (3.5 × 4.5 cm @ 300 DPI) targeting <strong>130 KB</strong>—and can be dragged down to 35
          KB if an older bulletin asks for 10–50 KB. During online form submission, the portal also
          runs a <strong>Live Photo Capture</strong> step via webcam or front camera to match your
          appearance against the uploaded portrait.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official AFCAT Signature &amp; Gender-Specific Thumb Impression Rules
        </h3>
        <p>
          Your AFCAT signature must be made in running handwriting using a{" "}
          <strong>black ink pen</strong> on clean, unruled white paper, photographed squarely from
          above without flash glare or shadows, and uploaded as a genuine{" "}
          <strong>JPG/JPEG</strong> sized strictly between <strong>80 KB and 150 KB</strong> (or
          10–50 KB on earlier notices). Step 2 defaults to <strong>420 × 180 px</strong> at{" "}
          <strong>100 KB</strong> to pass modern C-DAC / EdCIL portal checks cleanly while leaving
          clear stroke legibility on admit cards. Never sign in all-capital block letters, underline
          strokes aggressively, or crop halfway through an ascender/descender.
        </p>
        <p>
          In addition to your photograph and signature, the AFCAT upload step requires a separate{" "}
          <strong>50–100 KB JPG Thumb Impression</strong> stamped on unruled white paper using blue
          or black stamp-pad ink: <strong>Left Thumb Impression (LTI)</strong> for male candidates
          and <strong>Right Thumb Impression (RTI)</strong> for female candidates. Avoid over-inking
          the pad so clear fingerprint ridges remain visible after scanning and compression.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Resize AFCAT Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare Passport Photo (Step 1):</strong> Upload a bright civilian-attire
            portrait taken against a plain white or light wall, center your head inside the face
            guide at <code>413 × 531 px</code> so shoulders and both ears stay framed, confirm 130
            KB sits comfortably inside 100–200 KB (or adjust Target Size for older notices), and
            click <em>Download AFCAT Passport Photograph JPG</em>.
          </li>
          <li>
            <strong>Prepare Signature (Step 2):</strong> Upload your black-ink white-paper
            signature, use <em>Brighten White Paper</em> if phone lighting looks grayish or uneven,
            crop tightly around your ink strokes inside <code>420 × 180 px</code>, confirm 80–150
            KB, and download the JPG.
          </li>
          <li>
            <strong>Check Tracker &amp; Complete AFCAT Registration:</strong> Verify{" "}
            <strong>2/2 Ready</strong>, prepare your gender-specific thumb scan to 50–100 KB using
            our image compressor tool, upload all documents on <code>afcat.cdac.in</code>, and finish
            live webcam facial verification in bright, balanced room lighting.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons AFCAT Applications Face Rejections
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Under-sized 20–50 KB files:</strong> Outdated calculators output files under
            100 KB (photo) or 80 KB (signature), which fail modern AFCAT portal validation immediately.
          </li>
          <li>
            <strong>Wearing NCC/camouflage uniform or dark sunglasses:</strong> Formal civilian
            clothing and an unobstructed face with visible ears are mandatory unless you are
            currently serving in the regular Armed Forces.
          </li>
          <li>
            <strong>Signature in ALL CAPITAL letters or swapped thumb impression:</strong> Block-letter
            signatures, ruled paper scans, or uploading the wrong hand thumb (male vs female) risk
            AFSB call-letter hold-ups during verification.
          </li>
          <li>
            <strong>Non-JPEG files or low webcam lighting:</strong> Converting screenshots directly
            without exporting true <code>.jpg</code> or taking a dark, backlit live webcam shot can
            fail automated face matching.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. AFSB Copy Tip for Indian Air Force Candidates
        </h3>
        <p>
          Keep at least 12–15 identical printed copies and the original digital JPGs of{" "}
          <code>afcat-photo-413x531.jpg</code> and <code>afcat-signature-420x180.jpg</code> saved
          safely—the Indian Air Force requires the exact same photograph during AFSB Stage I and II
          document verification and medical reporting. Also inspect every thumbnail preview inside the
          AFCAT form summary before fee payment so no rotated or cropped scan slips through. Every
          PhotoBhai crop and exact-KB compression runs 100% locally inside your own browser memory
          with zero external server uploads.
        </p>
      </ExamToolSections>
    </div>
  );
}
