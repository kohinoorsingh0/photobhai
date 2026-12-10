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
      Loading NVS photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "NVS Photo & Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your NVS photo and signature to the official size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/nvs-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["nvs-photo"];
const sigPreset = EXAM_PRESETS["nvs-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-nvs-photo",
    stepNumber: 1,
    title: "NVS Passport Photo",
    subtitle: "200 × 230 px (3.5×4.5 cm) · 10–50 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your NVS Passport Photo",
    downloadFilename: "nvs-photo-200x230.jpg",
    pixelOptions: [
      { label: "200 × 230 px (Standard NVS)", widthPx: 200, heightPx: 230 },
      { label: "350 × 450 px (3.5×4.5 cm)", widthPx: 350, heightPx: 450 },
      { label: "400 × 460 px (High Res)", widthPx: 400, heightPx: 460 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-nvs-signature",
    stepNumber: 2,
    title: "NVS Signature",
    subtitle: "140 × 60 px · 10–20 KB JPG (black/blue ink)",
    preset: sigPreset,
    uploadTitle: "Upload your NVS Signature",
    downloadFilename: "nvs-signature-140x60.jpg",
    pixelOptions: [
      { label: "140 × 60 px (Standard NVS)", widthPx: 140, heightPx: 60 },
      { label: "280 × 120 px (2× Ratio)", widthPx: 280, heightPx: 120 },
      { label: "350 × 150 px (3.5×1.5 cm)", widthPx: 350, heightPx: 150 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Teaching", path: "/#teaching" },
  { name: "NVS Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent portrait photo in Step 1",
    text: "Select a recent color passport photo taken against a plain white or light background, align your face inside the locked 200×230 px frame, and keep Target Size around 30 KB inside 10–50 KB (20–50 KB safe).",
  },
  {
    name: "Download your NVS photo JPG (10–50 KB)",
    text: "Confirm the output badge reads 200×230 px and strictly 10–50 KB, then click Download NVS Passport Photo JPG.",
  },
  {
    name: "Upload your black or dark blue ink signature in Step 2",
    text: "Sign clearly on unruled white paper in running handwriting (no CAPITAL letters), crop tightly inside 140×60 px, tap Brighten White Paper if indoor shadows darkened the paper, and verify 10–20 KB.",
  },
  {
    name: "Download your signature JPG and upload on navodaya.gov.in",
    text: "Confirm the readiness tracker shows 2/2 Ready, download your 10–20 KB signature JPG, upload both files on the NVS portal, and complete live webcam capture if prompted.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai NVS Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, brightness fix, and exact-KB JPEG compression runs strictly inside your own browser memory. Your files never leave your device.",
  },
  {
    question: "What are the official NVS photo and signature sizes?",
    answer:
      "NVS recruitment guidelines on navodaya.gov.in require JPG/JPEG files: Passport Photograph at 200 × 230 px (or 3.5 × 4.5 cm) in 10–50 KB (20–50 KB safe; up to 100 KB on JNVST/select portals) on a white or light background, and Signature at 140 × 60 px in 10–20 KB (10–30 KB on some portals) written on white paper in black or dark blue ink.",
  },
  {
    question: "Does NVS require uploading a photo or live webcam capture?",
    answer:
      "NVS recruitment portals require uploading your scanned passport photo JPG (10–50 KB / 20–50 KB), and select centralized NVS recruitment drives (such as TCS iON modules) also require a Live Webcam Photo Capture step during registration or final submission.",
  },
  {
    question: "Why might my NVS photo or signature be rejected?",
    answer:
      "Common causes include files outside 10–50 KB (photo) or 10–20 KB (signature), signatures written in ALL CAPITAL letters, dim or colored photo backgrounds, caps or dark sunglasses, and PNG/WebP/PDF uploads instead of binary JPGs.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "Navodaya Vidyalaya Samiti (NVS — PGT, TGT, Non-Teaching & JNVST) — navodaya.gov.in",
  },
  {
    label: "Photo Mode",
    value: "File Upload (JPG) + Live Webcam Capture on select TCS iON / recruitment portals",
  },
  {
    label: "Photograph Format & Size",
    value: "JPG / JPEG · 10–50 KB (20–50 KB safe; up to 100 KB on JNVST) · 200 × 230 px / 3.5×4.5 cm",
  },
  {
    label: "Photograph Background",
    value: "Plain white or very light background; recent portrait (~80% face coverage, both ears visible)",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG · 10 KB to 20 KB (10–30 KB on select drives) · 140 × 60 px",
  },
  {
    label: "Signature Ink & Rules",
    value: "Black or dark blue ink pen on plain white paper; running handwriting (no CAPITAL letters)",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "KVS Photo & Signature Resizer",
    href: "/kvs-photo-signature-resizer",
    description: "Resize KVS PRT, TGT & PGT photo (10–100 KB) and signature (4–30 KB) JPGs.",
  },
  {
    title: "CTET Photo & Signature Resizer",
    href: "/ctet-photo-signature-resizer",
    description: "Resize CBSE CTET Paper I & II photo (10–100 KB) & signature (3–30 KB) JPG.",
  },
  {
    title: "DSSSB Photo & Signature Resizer",
    href: "/dsssb-photo-signature-resizer",
    description: "Format DSSSB OARS postcard photo (480×672 px) and signature (140×110 px).",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or scan cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function NvsPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        NVS Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your Navodaya Vidyalaya Samiti (NVS) passport photo (200×230 px, 10–50 KB) and
        signature (140×60 px, 10–20 KB) JPG files directly inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize NVS Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your Navodaya Vidyalaya Samiti (NVS) photograph to 10–50 KB and signature to 10–20 KB JPG."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with NVS. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="NVS Photo & Signature Rules, Live Capture Tips, Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Applicants filling out online forms for{" "}
          <strong>
            Navodaya Vidyalaya Samiti (NVS) PGT, TGT, Miscellaneous Teachers, Non-Teaching
            (LDC, JSA, Stenographer, Staff Nurse, Mess Helper) and JNVST admission drives
          </strong>{" "}
          via{" "}
          <a
            href="https://navodaya.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            navodaya.gov.in
          </a>{" "}
          must upload scanned photograph and signature files within strict kilobyte and JPG
          validation caps. Unlike KVS portals that accept up to 100–200 KB photographs, NVS
          recruitment cycles hosted on digital exam engines commonly tighten photograph limits
          to 10–50 KB and signature ceilings to 10–20 KB, rejecting oversized phone camera files
          immediately.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official NVS Photograph Rules (200 × 230 px, 10–50 KB + Live Webcam Capture)
        </h3>
        <p>
          Per NVS recruitment guidelines, your photograph must be a recent color passport-style
          portrait (ideally taken within the last three weeks) sized to{" "}
          <strong>200 × 230 pixels</strong> (or matching <strong>3.5 × 4.5 cm</strong>) in{" "}
          <strong>JPG/JPEG</strong> format strictly inside <strong>10 KB to 50 KB</strong>{" "}
          (some cycles specify 20–50 KB, while JNVST portals allow up to 100 KB—targeting{" "}
          <strong>30 KB</strong> clears all three). Pose straight ahead in front of a{" "}
          <strong>plain white or very light background</strong> with roughly 80% face coverage,
          both ears clearly visible, and a relaxed neutral expression. Caps, hats, hoodies, and
          dark sunglasses are disallowed (religious headwear is allowed if your full face
          remains visible).
        </p>
        <p>
          On recent NVS recruitment drives hosted via centralized test portals (such as TCS iON),
          you may also be prompted for a <strong>Live Webcam Photo Capture</strong> during form
          entry or before submission. Sit facing bright, even daylight against a plain light
          wall with zero backlighting so your live webcam capture matches your uploaded
          200 × 230 px portrait.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official NVS Signature Rules (140 × 60 px, 10–20 KB)
        </h3>
        <p>
          Your NVS candidate signature must be written by you personally on clean, unruled white
          paper using a <strong>black or dark blue ink pen</strong>, photographed flat from
          above, and saved as a genuine <strong>JPG/JPEG</strong> measuring{" "}
          <strong>140 × 60 pixels</strong> and strictly between{" "}
          <strong>10 KB and 20 KB</strong> (select cycles accept up to 30 KB, so{" "}
          <strong>15 KB</strong> passes every NVS check). Always sign in your normal running
          handwriting—signatures written in <strong>ALL CAPITAL / BLOCK letters</strong> are
          disallowed and risk rejection during CBT hall verification.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Resize NVS Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare Passport Photo (Step 1):</strong> Upload your recent portrait in Step
            1, align your face inside the locked <code>200 × 230 px</code> guide, keep Target Size
            at <strong>30 KB</strong> inside 10–50 KB (safely inside 20–50 KB and 10–100 KB),
            and click <em>Download NVS Passport Photo JPG</em>.
          </li>
          <li>
            <strong>Prepare Signature (Step 2):</strong> Capture a glare-free photo of your
            black or dark-blue ink signature on white paper, tap <em>Brighten White Paper</em>{" "}
            if room light dimmed the page, crop tightly inside <code>140 × 60 px</code>, verify{" "}
            <strong>10–20 KB</strong>, and click <em>Download NVS Signature JPG</em>.
          </li>
          <li>
            <strong>Verify &amp; Upload on navodaya.gov.in:</strong> Check that the top tracker
            reads <strong>2/2 Ready</strong> before uploading both JPG files and completing any
            live webcam capture step.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons NVS Forms Reject Photo &amp; Signature Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Exceeding 50 KB (photo) or 20 KB (signature):</strong> Smartphone images
            commonly sit at 1–4 MB, while heavy crops drop below 10 KB and fail upload checks.
          </li>
          <li>
            <strong>Signature in ALL CAPITAL letters or wide blank margins:</strong> Block-letter
            signatures or uncropped empty paper leave your signature unreadable inside the
            admit card box.
          </li>
          <li>
            <strong>Dark, shadowed backgrounds or selfies:</strong> Heavy shadows behind your
            ears or cluttered indoor rooms trigger manual or automated verification errors.
          </li>
          <li>
            <strong>PNG, WebP, HEIC, or PDF files:</strong> NVS photo and signature slots reject
            non-JPG formats even if renamed manually to <code>.jpg</code>.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Final Check Before Submitting on navodaya.gov.in
        </h3>
        <p>
          Before final submission on <code>navodaya.gov.in</code>, open both downloaded
          files—<code>nvs-photo-200x230.jpg</code> (10–50 KB) and{" "}
          <code>nvs-signature-140x60.jpg</code> (10–20 KB)—to check sharp edges, upright
          orientation, and clean white contrast. Verify the portal preview box after uploading
          and confirm any cycle-specific guidelines inside your active NVS recruitment or JNVST
          notification PDF. Every crop, brightness fix, and exact-KB compression executes 100%
          locally in your browser memory with zero server uploads.
        </p>
      </ExamToolSections>
    </div>
  );
}
