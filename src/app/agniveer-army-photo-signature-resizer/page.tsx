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
      Loading Agniveer Army photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "Agniveer Army Photo & Signature Resizer";
const PAGE_DESCRIPTION =
  "Resize your Agniveer Army photo and signature to the size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/agniveer-army-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["agniveer-army-photo"];
const sigPreset = EXAM_PRESETS["agniveer-army-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-agniveer-army-photo",
    stepNumber: 1,
    title: "Agniveer Army Photograph",
    subtitle: "350 × 450 px (3.5×4.5 cm) · 5–20 KB JPG (or 10–50 KB)",
    preset: photoPreset,
    uploadTitle: "Upload your Agniveer Army Passport Photo",
    downloadFilename: "agniveer-army-photo-350x450.jpg",
    pixelOptions: [
      { label: "350 × 450 px (3.5×4.5 cm Standard)", widthPx: 350, heightPx: 450 },
      { label: "200 × 230 px (Compact JIA)", widthPx: 200, heightPx: 230 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-agniveer-army-signature",
    stepNumber: 2,
    title: "Agniveer Army Signature",
    subtitle: "350 × 150 px (3.5×1.5 cm) · 5–10 KB JPG (or 10–20 KB)",
    preset: sigPreset,
    uploadTitle: "Upload your Agniveer Army Signature",
    downloadFilename: "agniveer-army-signature-350x150.jpg",
    pixelOptions: [
      { label: "350 × 150 px (3.5×1.5 cm Standard)", widthPx: 350, heightPx: 150 },
      { label: "140 × 60 px (Compact JIA)", widthPx: 140, heightPx: 60 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Defence", path: "/#defence" },
  { name: "Agniveer Army Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent portrait photo in Step 1",
    text: "Use a recent clean-shaven color portrait (within 3 months; Sikhs exempt) against a white or light background, align your face inside the locked 350×450 px frame with both ears visible, and keep Target Size at 15 KB inside 5–20 KB (also clears 10–50 KB).",
  },
  {
    name: "Download your Agniveer Army photo JPG",
    text: "Verify the output badge reads 350×450 px and strictly sits inside 5–20 KB, then click Download Agniveer Army Photograph JPG.",
  },
  {
    name: "Upload your running-hand signature in Step 2",
    text: "Sign clearly on plain white unruled paper with black or blue ink (no CAPITAL letters), crop tightly inside 350×150 px, tap Brighten White Paper if shadows appear, and keep Target Size at 8 KB inside 5–10 KB (or 14 KB for 10–20 KB rally notices).",
  },
  {
    name: "Download your signature JPG and apply on joinindianarmy.nic.in",
    text: "Confirm the readiness tracker displays 2/2 Ready, download your signature JPG, upload both files on Join Indian Army, and complete live webcam capture if prompted.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai Agniveer Army Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, brightness adjustment, and exact-KB JPEG compression runs strictly inside your own browser memory. Your files never leave your device.",
  },
  {
    question: "What are the official Agniveer Army photo and signature sizes?",
    answer:
      "Join Indian Army (joinindianarmy.nic.in) Agniveer notifications require JPG/JPEG files: Passport Photograph in 5–20 KB (10–50 KB in select recent rally notices; 3.5×4.5 cm / 350×450 px) on a plain white or light background, and Signature in 5–10 KB (10–20 KB in select notices; 3.5×1.5 cm / 350×150 px) signed in black or blue ink on white paper.",
  },
  {
    question: "Does Join Indian Army require uploading a photo or live webcam capture?",
    answer:
      "Indian Army Agniveer registration on joinindianarmy.nic.in requires uploading your scanned passport photo JPG (5–20 KB / 10–50 KB) and signature JPG (5–10 KB / 10–20 KB), and recent portal updates also include a Live Webcam Photo Capture step during registration or final submission.",
  },
  {
    question: "Why might my Agniveer Army photo or signature be rejected?",
    answer:
      "Common causes include photos over 20 KB or 50 KB, signatures exceeding 10 KB (or 20 KB) or written in ALL CAPITAL letters, photos older than 3 months, bearded faces (except Sikh candidates), dark backgrounds, caps/goggles, and PNG/WebP screenshots.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "Indian Army Agniveer (GD, Technical, Clerk/SKT, Tradesman) — joinindianarmy.nic.in",
  },
  {
    label: "Photo Mode",
    value: "5–20 KB / 10–50 KB JPG File Upload (+ Live Webcam Capture check when enabled in portal)",
  },
  {
    label: "Photograph Format & Size",
    value: "JPG / JPEG · 5–20 KB classic / 10–50 KB updated (15 KB clears both) · 350×450 px (3.5×4.5 cm)",
  },
  {
    label: "Photograph Background & Rules",
    value: "Plain white/light wall; within 3 months, clean-shaven (except Sikhs), both ears visible",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG · 5–10 KB classic (up to 10–20 KB in select notices) · 350×150 px / 140×60 px",
  },
  {
    label: "Signature Ink & Paper",
    value: "Black or blue ink on plain unruled white paper; running handwriting (no CAPITAL letters)",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "Agniveer Navy Photo & Signature Resizer",
    href: "/agniveer-navy-photo-signature-resizer",
    description: "Resize Indian Navy Agniveer SSR & MR photo and signature JPGs to official size.",
  },
  {
    title: "Agniveer Air Force Photo & Signature Resizer",
    href: "/agniveer-air-force-photo-signature-resizer",
    description: "Format IAF Agniveer Vayu photo (with slate) and signature files in browser.",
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

export default function AgniveerArmyPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        Agniveer Army Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your Indian Army Agniveer passport photo (350×450 px, 5–20 / 10–50 KB) and
        signature (350×150 px, 5–10 / 10–20 KB) JPG files directly inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize Agniveer Army Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your Indian Army Agniveer photograph to 5–20 KB (or 10–50 KB) and signature to 5–10 KB (or 10–20 KB) JPG."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with the Indian Army. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="Agniveer Army Photo & Signature Rules (JIA Portal), Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Candidates registering for{" "}
          <strong>
            Indian Army Agniveer (General Duty, Technical, Clerk / Store Keeper Technical, and
            Tradesman)
          </strong>{" "}
          and JCO/OR rallies via{" "}
          <a
            href="https://joinindianarmy.nic.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            joinindianarmy.nic.in
          </a>{" "}
          encounter some of the smallest kilobyte ceilings of any Indian recruitment portal.
          Classic Join Indian Army (JIA) validation screens reject any portrait larger than 20
          KB or signature larger than 10 KB, while updated CEE rally forms permit 10–50 KB and
          10–20 KB. Sizing both assets cleanly without losing facial or ink clarity is crucial
          before Online CEE admit cards are issued.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official Agniveer Army Photograph Rules (5–20 KB / 10–50 KB, Clean-Shaven)
        </h3>
        <p>
          Per Join Indian Army Agniveer guidelines, your uploaded photograph must be a recent
          color passport portrait taken within the last <strong>three months</strong>, sized to{" "}
          <strong>3.5 cm × 4.5 cm</strong> proportions (default <strong>350 × 450 px</strong>,
          with <code>200 × 230 px</code> option in Step 1) and saved as a genuine{" "}
          <strong>JPG/JPEG</strong> file. Classic JIA screens require{" "}
          <strong>5 KB to 20 KB</strong>, whereas newer CEE batches allow{" "}
          <strong>10 KB to 50 KB</strong>—keeping Target Size at <strong>15 KB</strong>{" "}
          satisfies both ranges simultaneously.
        </p>
        <p>
          Stand in front of a <strong>plain white or light-colored background</strong> with
          70–80% face coverage, both ears clearly visible, and direct eye contact. Indian Army
          rules require candidates to appear <strong>clean-shaven</strong> (Sikh candidates
          wearing turbans/beards exempt), with zero caps, goggles, dark glasses, or heavy
          filters. Where your JIA registration session also opens a{" "}
          <strong>Live Webcam Photo Capture</strong> module, sit facing a bright plain white wall
          so your live snapshot matches your uploaded file.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official Agniveer Army Signature Rules (5–10 KB / 10–20 KB)
        </h3>
        <p>
          Your Agniveer signature must be signed personally on plain, unruled white paper using{" "}
          <strong>black or blue ink</strong>, photographed flat from above, and saved as a
          true <strong>JPG/JPEG</strong> sized to <strong>3.5 × 1.5 cm</strong> (default{" "}
          <strong>350 × 150 px</strong> or <code>140 × 60 px</code>). Classic JIA screens cap
          signatures strictly at <strong>5 KB to 10 KB</strong> (default Target Size{" "}
          <strong>8 KB</strong>), while select rally notifications list{" "}
          <strong>10 KB to 20 KB</strong>—if your upload box rejects under 10 KB, slide Target
          Size up to 14 KB. Always sign in running handwriting; signatures written in{" "}
          <strong>ALL CAPITAL / BLOCK letters</strong> are disallowed.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Resize Agniveer Army Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare Portrait Photo (Step 1):</strong> Upload your recent portrait in Step
            1, center your face inside <code>350 × 450 px</code>, keep Target Size at{" "}
            <strong>15 KB</strong> (clears 5–20 KB and 10–50 KB), and click{" "}
            <em>Download Agniveer Army Photograph JPG</em>.
          </li>
          <li>
            <strong>Prepare Signature (Step 2):</strong> Take a sharp top-down photo of your
            black or blue ink signature on white paper, tap <em>Brighten White Paper</em> to
            remove grey indoor shadows, crop tightly inside <code>350 × 150 px</code>, keep{" "}
            <strong>8 KB</strong> (or 14 KB for 10–20 KB notices), and click{" "}
            <em>Download Agniveer Army Signature JPG</em>.
          </li>
          <li>
            <strong>Verify Tracker &amp; Upload:</strong> Ensure the top tracker reads{" "}
            <strong>2/2 Ready</strong> before uploading both JPG files onto{" "}
            <code>joinindianarmy.nic.in</code>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons Agniveer Army Forms Reject Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Exceeding 20 KB (photo) or 10 KB (signature) on classic JIA screens:</strong>{" "}
            Uncompressed phone photos sit in megabytes and trigger instant upload gateway
            failures.
          </li>
          <li>
            <strong>Signature in ALL CAPITAL letters or dim paper shadows:</strong> Block-letter
            signatures or unbrightened grey paper become illegible at 8–10 KB.
          </li>
          <li>
            <strong>Outdated photo, beard (non-Sikh), or hidden ears:</strong> Rally document
            verification teams strictly match your admit card photo against your live appearance.
          </li>
          <li>
            <strong>PNG, WebP, or HEIC files:</strong> Always upload genuine binary{" "}
            <code>.jpg</code> files before submitting on <code>joinindianarmy.nic.in</code>.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Pre-Submission Check for Indian Army CEE &amp; Rally Applicants
        </h3>
        <p>
          Before locking your Agniveer form on <code>joinindianarmy.nic.in</code>, open both
          downloaded files—<code>agniveer-army-photo-350x450.jpg</code> (5–20 KB) and{" "}
          <code>agniveer-army-signature-350x150.jpg</code> (5–10 KB)—to inspect clean white
          contrast, upright orientation, and sharp legibility. Keep extra physical copies of
          your identical portrait ready for the physical rally and medical board. Every crop,
          brightening pass, and exact-KB compression in PhotoBhai executes 100% locally inside
          your browser memory with zero server uploads.
        </p>
      </ExamToolSections>
    </div>
  );
}
