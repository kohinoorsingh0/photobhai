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
      Loading DSSSB photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "DSSSB Photo & Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your DSSSB photo and signature to the official size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/dsssb-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["dsssb-photo"];
const sigPreset = EXAM_PRESETS["dsssb-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-dsssb-photo",
    stepNumber: 1,
    title: "DSSSB Postcard Photograph",
    subtitle: "480 × 672 px (5×7 inch) · 50–300 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your DSSSB Postcard Photo (5×7 in)",
    downloadFilename: "dsssb-photo-480x672.jpg",
    pixelOptions: [
      { label: "480 × 672 px (Official 5×7 Postcard)", widthPx: 480, heightPx: 672 },
      { label: "960 × 1344 px (2× High Res)", widthPx: 960, heightPx: 1344 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-dsssb-signature",
    stepNumber: 2,
    title: "DSSSB Signature",
    subtitle: "140 × 110 px · 10–40 KB JPG (max 40 KB)",
    preset: sigPreset,
    uploadTitle: "Upload your DSSSB Signature",
    downloadFilename: "dsssb-signature-140x110.jpg",
    pixelOptions: [
      { label: "140 × 110 px (Official OARS)", widthPx: 140, heightPx: 110 },
      { label: "110 × 140 px (Alternate Box)", widthPx: 110, heightPx: 140 },
      { label: "280 × 220 px (2× Ratio)", widthPx: 280, heightPx: 220 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Teaching", path: "/#teaching" },
  { name: "DSSSB Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your upper-body portrait in Step 1",
    text: "Use a recent postcard-style color photo showing your face, both ears, and shoulders against a white or off-white background, align inside the locked 480×672 px (5×7 inch) frame, and keep Target Size between 50 KB and 300 KB.",
  },
  {
    name: "Download your DSSSB postcard photo JPG (50–300 KB)",
    text: "Verify the output badge shows 480×672 px and strictly 50–300 KB, then click Download DSSSB Postcard Photograph JPG.",
  },
  {
    name: "Upload your running-hand signature in Step 2",
    text: "Sign clearly on plain white paper with black or dark blue ink (no CAPITAL letters), crop cleanly inside 140×110 px, tap Brighten White Paper if indoor shadows appear, and verify it sits under 40 KB (10–40 KB).",
  },
  {
    name: "Download your signature JPG and upload on dsssbonline.nic.in",
    text: "Confirm the readiness tracker shows 2/2 Ready, download your signature JPG, upload both files on DSSSB OARS, and complete live webcam capture if prompted in your recruitment module.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai DSSSB Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, brightness fix, and exact-KB JPEG compression runs strictly inside your own browser memory. Your files never leave your device.",
  },
  {
    question: "What are the official DSSSB photo and signature sizes?",
    answer:
      "DSSSB OARS guidelines on dsssbonline.nic.in require JPG/JPEG files: a Postcard-size Photograph (5 × 7 inch) at 480 × 672 px in 50–300 KB on a white or off-white background, and a Candidate Signature at 140 × 110 px up to 40 KB (10–40 KB recommended) in black or dark blue ink on white paper.",
  },
  {
    question: "Does DSSSB require a postcard-size photo upload or live webcam capture?",
    answer:
      "DSSSB OARS requires uploading a 480 × 672 px (50–300 KB) postcard-size photograph showing your upper body, plus live webcam photo capture in recent OARS drives when prompted during form submission.",
  },
  {
    question: "Why might my DSSSB photo or signature be rejected?",
    answer:
      "Common causes include uploading a standard passport crop instead of a 480 × 672 px (5×7 inch) upper-body postcard photo, files outside 50–300 KB (photo) or over 40 KB (signature), signatures in ALL CAPITAL letters, selfies or dark backgrounds, and non-JPG screenshots.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "DSSSB Recruitment (TGT, PGT, PRT, LDC, Patwari, Nursing & Non-Teaching) — dsssbonline.nic.in",
  },
  {
    label: "Photo Mode",
    value: "480×672 px (50–300 KB) Postcard File Upload + Live Webcam Capture in recent OARS drives",
  },
  {
    label: "Photograph Format & Size",
    value: "JPG / JPEG · 50 KB to 300 KB · Exactly 480 × 672 px (5 × 7 inch postcard @ 96 DPI)",
  },
  {
    label: "Photograph Background",
    value: "Plain white or off-white background; upper body with face, both ears & shoulders visible",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG · Up to 40 KB (10–40 KB) · 140 × 110 px · Black or dark blue ink on white paper",
  },
  {
    label: "Thumb Impressions (if asked)",
    value: "Left & Right Thumb Impressions: 110 × 140 px · Up to 40 KB JPG · Blue/black ink pad",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "CTET Photo & Signature Resizer",
    href: "/ctet-photo-signature-resizer",
    description: "Resize CBSE CTET Paper I & II photo (10–100 KB) & signature (3–30 KB) JPG.",
  },
  {
    title: "Delhi Police Photo & Signature Resizer",
    href: "/delhi-police-photo-signature-resizer",
    description: "Format Delhi Police Constable & Head Constable photo and signature files.",
  },
  {
    title: "KVS Photo & Signature Resizer",
    href: "/kvs-photo-signature-resizer",
    description: "Prepare KVS PRT, TGT & PGT photo (10–100 KB) & signature (4–30 KB) JPGs.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or document cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function DsssbPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        DSSSB Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your DSSSB OARS postcard photograph (480×672 px, 50–300 KB) and signature
        (140×110 px, 10–40 KB) JPG files directly inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize DSSSB Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your DSSSB OARS postcard photograph to 480×672 px (50–300 KB) and signature to 140×110 px (up to 40 KB) JPG."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with DSSSB. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="DSSSB OARS Postcard Photo & Signature Rules, Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Candidates applying for Delhi Subordinate Services Selection Board vacancies—including
          TGT, PGT, PRT, Assistant Teacher, LDC, Junior Assistant, and technical posts—on the{" "}
          <strong>DSSSB Online Application Registration System (OARS)</strong> at{" "}
          <a
            href="https://dsssbonline.nic.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            dsssbonline.nic.in
          </a>{" "}
          face one of the strictest upload validators in Indian recruitment exams. Unlike typical
          exams that accept standard 3.5 × 4.5 cm passport crops, DSSSB requires a{" "}
          <strong>5 × 7 inch postcard-size photograph</strong> with exact pixel dimensions
          alongside a compact signature box—and rejects any file whose pixel count or kilobyte
          weight misses the OARS limits.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official DSSSB Postcard Photograph Rules (480 × 672 px, 50–300 KB)
        </h3>
        <p>
          According to DSSSB OARS instructions, your photograph must be a recent{" "}
          <strong>5 inch × 7 inch postcard-size color portrait</strong> measuring exactly{" "}
          <strong>480 pixels (width) × 672 pixels (height)</strong> at roughly 96 DPI, exported
          as a true <strong>JPG/JPEG</strong> between <strong>50 KB and 300 KB</strong>. Because
          it is a postcard format, the frame must show the <strong>upper half of your body</strong>{" "}
          with your face, both ears, and both shoulders clearly visible against a{" "}
          <strong>plain white or off-white background</strong>.
        </p>
        <p>
          Keep a neutral straight-ahead gaze without caps, hats, masks, or dark sunglasses
          (religious headwear is allowed if it does not obscure your facial features), and avoid
          casual selfies or glare across prescription glasses. Recent DSSSB OARS recruitment
          drives also trigger a <strong>Live Photo Capture</strong> step via webcam or phone
          camera during form submission—sit in front of a bright plain wall so your live capture
          matches your uploaded 480 × 672 px postcard portrait. Keep physical copies of the exact
          same postcard photograph for tier-II exams and document verification.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official DSSSB Signature &amp; Thumb Impression Rules (140 × 110 px, Up to 40 KB)
        </h3>
        <p>
          Your DSSSB candidate signature must be written personally on clean, unruled white paper
          using a <strong>black or dark blue ink pen</strong>, scanned evenly, and saved as a
          true <strong>JPG/JPEG</strong> sized to <strong>140 × 110 pixels</strong> and strictly
          under <strong>40 KB</strong> (10–40 KB recommended; select OARS boxes specify 5–40 KB
          or 110 × 140 px, so check the pixel hint beside your upload button). Always sign in
          running handwriting—DSSSB rejects signatures written in{" "}
          <strong>ALL CAPITAL / BLOCK letters</strong>. Where your post also requests Left and
          Right Thumb Impressions, OARS specifies <strong>110 × 140 pixels</strong> in JPG under{" "}
          <strong>40 KB</strong> using a smudge-free blue or black ink pad.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Resize DSSSB Postcard Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare Postcard Photo (Step 1):</strong> Upload a high-resolution upper-body
            portrait in Step 1, frame your head and shoulders inside the locked{" "}
            <code>480 × 672 px</code> (5:7) guide without stretching, keep Target Size around{" "}
            <strong>120 KB</strong> inside 50–300 KB, and click{" "}
            <em>Download DSSSB Postcard Photograph JPG</em>.
          </li>
          <li>
            <strong>Prepare Signature (Step 2):</strong> Take a flat, shadow-free photo of your
            black or dark blue ink signature on white paper, tap <em>Brighten White Paper</em>{" "}
            if grey lighting dulled the page, crop cleanly inside <code>140 × 110 px</code>,
            verify <strong>10–40 KB</strong>, and click <em>Download DSSSB Signature JPG</em>.
          </li>
          <li>
            <strong>Upload on dsssbonline.nic.in:</strong> Confirm the top tracker displays{" "}
            <strong>2/2 Ready</strong> before uploading both JPG files into your DSSSB OARS
            profile and completing any live webcam photo check.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons DSSSB OARS Rejects Photo &amp; Signature Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Uploading a passport photo instead of 480 × 672 px postcard size:</strong>{" "}
            OARS validates exact pixel dimensions (`480 × 672`) and flags stretched passport
            crops during verification.
          </li>
          <li>
            <strong>File size below 50 KB or above 300 KB (photo) / over 40 KB (signature):</strong>{" "}
            Over-compressed portraits drop under 50 KB, while raw camera files exceed 300 KB or
            40 KB and fail upload validation.
          </li>
          <li>
            <strong>Signature written in CAPITAL letters or blurred phone snaps:</strong> Block
            letter signatures or dim shadows across white paper lead to rejection.
          </li>
          <li>
            <strong>PNG/WebP screenshots or casual selfies:</strong> Renamed screenshots or cropped
            selfies with cluttered rooms behind you trigger disqualification.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Final Verification Before Submitting Your DSSSB OARS Form
        </h3>
        <p>
          Before clicking final lock on <code>dsssbonline.nic.in</code>, open both downloaded
          files—<code>dsssb-photo-480x672.jpg</code> (50–300 KB) and{" "}
          <code>dsssb-signature-140x110.jpg</code> (10–40 KB)—and confirm crisp clarity, upright
          orientation, and clean white background contrast. Review the live OARS preview window
          and always verify the active advertisement PDF in case your post includes updated thumb
          impression or live capture prompts. Every crop, brightness fix, and exact-KB JPEG
          compression runs 100% locally in your browser with zero server uploads.
        </p>
      </ExamToolSections>
    </div>
  );
}
