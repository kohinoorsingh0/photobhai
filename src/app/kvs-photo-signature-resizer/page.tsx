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
      Loading KVS photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "KVS Photo & Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your KVS photo and signature to the official size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/kvs-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["kvs-photo"];
const sigPreset = EXAM_PRESETS["kvs-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-kvs-photo",
    stepNumber: 1,
    title: "KVS Passport Photo",
    subtitle: "3.5 × 4.5 cm (350×450 px) · 10–100 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your KVS Passport Photo",
    downloadFilename: "kvs-photo-350x450.jpg",
    pixelOptions: [
      { label: "350 × 450 px (Standard 3.5×4.5 cm)", widthPx: 350, heightPx: 450 },
      { label: "413 × 531 px (300 DPI Print)", widthPx: 413, heightPx: 531 },
      { label: "200 × 230 px (Compact)", widthPx: 200, heightPx: 230 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-kvs-signature",
    stepNumber: 2,
    title: "KVS Signature",
    subtitle: "3.5 × 1.5 cm (350×150 px) · 4–30 KB JPG",
    preset: sigPreset,
    uploadTitle: "Upload your KVS Signature",
    downloadFilename: "kvs-signature-350x150.jpg",
    pixelOptions: [
      { label: "350 × 150 px (Standard 3.5×1.5 cm)", widthPx: 350, heightPx: 150 },
      { label: "140 × 60 px (Compact)", widthPx: 140, heightPx: 60 },
      { label: "413 × 177 px (300 DPI)", widthPx: 413, heightPx: 177 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Teaching", path: "/#teaching" },
  { name: "KVS Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent portrait photo in Step 1",
    text: "Use a recent color passport photograph taken on a plain white or light background, center your face inside the locked 3.5 × 4.5 cm frame (350×450 px default), and keep Target Size between 10 KB and 100 KB.",
  },
  {
    name: "Download your KVS photo JPG (10–100 KB)",
    text: "Confirm the output badge reads 350×450 px and strictly 10–100 KB (passes up to 200 KB cycles too), then click Download KVS Passport Photo JPG.",
  },
  {
    name: "Upload your black or dark blue ink signature in Step 2",
    text: "Sign clearly on unruled white paper in running handwriting (no CAPITAL letters), crop tightly inside 350×150 px (3.5 × 1.5 cm), tap Brighten White Paper if needed, and verify 4–30 KB.",
  },
  {
    name: "Download your signature JPG and upload on kvsangathan.nic.in",
    text: "Check that the readiness tracker displays 2/2 Ready, download your 4–30 KB signature JPG, and upload both files cleanly inside your KVS PRT, TGT, or PGT application.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai KVS Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, white-paper brightness fix, and exact-KB JPEG compression runs strictly inside your own browser memory. Your files never leave your device.",
  },
  {
    question: "What are the official KVS photo and signature sizes?",
    answer:
      "Official KVS recruitment notifications on kvsangathan.nic.in specify JPG/JPEG files: Passport Photograph in 3.5 cm × 4.5 cm (10–100 KB standard, up to 200 KB in select cycles) on a white or light background, and Candidate Signature in 3.5 cm × 1.5 cm (4–30 KB standard, up to 50 KB in select portals) written on white paper in black or dark blue ink.",
  },
  {
    question: "Are the photo and signature specifications different for KVS PRT, TGT, and PGT?",
    answer:
      "No. Kendriya Vidyalaya Sangathan applies the exact same photograph (3.5 × 4.5 cm, 10–100 KB / 200 KB JPG) and signature (3.5 × 1.5 cm, 4–30 KB / 50 KB JPG) requirements across PRT, TGT, PGT, and non-teaching recruitment posts.",
  },
  {
    question: "Why might my KVS photo or signature be rejected?",
    answer:
      "Common causes include files outside 10–100 KB (photo) or 4–30 KB (signature), signatures written in ALL CAPITAL letters, dark or patterned portrait backgrounds, caps or dark glasses, and PNG/WebP screenshots renamed to JPG.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "Kendriya Vidyalaya Sangathan (KVS — PRT, TGT, PGT) — kvsangathan.nic.in",
  },
  {
    label: "PRT vs TGT vs PGT",
    value: "Identical photo and signature dimensions and KB ranges across PRT, TGT, and PGT posts",
  },
  {
    label: "Photograph Format & Size",
    value: "JPG / JPEG · 10 KB to 100 KB standard (up to 200 KB in select cycles) · 3.5 × 4.5 cm",
  },
  {
    label: "Photograph Background",
    value: "Plain white or light-colored background; recent front-facing color portrait",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG · 4 KB to 30 KB standard (3–30 KB / up to 50 KB in select portals) · 3.5 × 1.5 cm",
  },
  {
    label: "Signature Ink & Rules",
    value: "Black or dark blue ink pen on plain unruled white paper; running handwriting (no caps)",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "NVS Photo & Signature Resizer",
    href: "/nvs-photo-signature-resizer",
    description: "Resize Navodaya Vidyalaya Samiti TGT, PGT & non-teaching photo and signature JPGs.",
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

export default function KvsPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        KVS Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your KVS PRT, TGT &amp; PGT passport photo (3.5×4.5 cm, 10–100 KB) and signature
        (3.5×1.5 cm, 4–30 KB) JPG files directly inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize KVS Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your KVS PRT, TGT, and PGT photograph to 10–100 KB and signature to 4–30 KB JPG."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with KVS. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="KVS Photo & Signature Rules (PRT, TGT & PGT), Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Teaching and non-teaching candidates applying for{" "}
          <strong>
            Kendriya Vidyalaya Sangathan (KVS) Primary Teacher (PRT), Trained Graduate Teacher
            (TGT), and Post Graduate Teacher (PGT)
          </strong>{" "}
          recruitment through{" "}
          <a
            href="https://kvsangathan.nic.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            kvsangathan.nic.in
          </a>{" "}
          must upload scanned photograph and signature files matching the active recruitment
          portal specifications. Because KVS online forms frequently run on CBSE-aligned
          recruitment infrastructure, the upload validator checks binary JPG/JPEG encoding,
          aspect proportions, and exact kilobyte bounds immediately before allowing fee payment
          and final confirmation.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official KVS Photograph Rules (3.5 × 4.5 cm, 10–100 KB / Up to 200 KB)
        </h3>
        <p>
          As outlined in KVS recruitment guidelines, your photograph must be a recent
          passport-style color portrait measuring{" "}
          <strong>3.5 cm (width) × 4.5 cm (height)</strong> (default{" "}
          <strong>350 × 450 pixels</strong>, with 413 × 531 px and 200 × 230 px options) saved
          in <strong>JPG/JPEG</strong> format. Standard KVS recruitment notices enforce{" "}
          <strong>10 KB to 100 KB</strong>, while select recruitment agency cycles permit up to{" "}
          <strong>200 KB</strong>. Keeping your portrait around <strong>50 KB</strong> inside
          the 10–100 KB window satisfies both rules safely.
        </p>
        <p>
          Use a plain white or light-colored background with balanced front lighting so no dark
          shadows fall behind your head or shoulders. Look directly at the camera with both ears
          visible and a neutral facial expression. Caps, hats, and dark or tinted glasses are not
          permitted (religious headwear is allowed if it does not conceal your face), and
          spectacles must be free of flash glare over your eyes.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official KVS Signature Rules (3.5 × 1.5 cm, 4–30 KB)
        </h3>
        <p>
          Your KVS candidate signature must be signed by you personally on clean, unruled white
          paper using a <strong>black or dark blue ink pen</strong>, captured straight from
          above, and saved as a genuine <strong>JPG/JPEG</strong> measuring{" "}
          <strong>3.5 cm × 1.5 cm</strong> (default <strong>350 × 150 pixels</strong>) inside{" "}
          <strong>4 KB to 30 KB</strong> (select portals cite 3–30 KB or up to 50 KB, so
          targeting <strong>15 KB</strong> inside 4–30 KB satisfies every KVS ceiling). Always
          sign in your natural running handwriting—signatures written in{" "}
          <strong>ALL CAPITAL / BLOCK letters</strong> are treated as invalid and must match your
          signature during the CBT exam and interview verification.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. PRT vs TGT vs PGT: Do KVS Image Rules Differ by Post?
        </h3>
        <p>
          Candidates applying for multiple KVS posts—such as PRT alongside TGT or PGT—do not need
          different image dimensions for each post. Kendriya Vidyalaya Sangathan applies the
          exact same <code>3.5 × 4.5 cm</code> (10–100 KB / 200 KB JPG) photograph rule and{" "}
          <code>3.5 × 1.5 cm</code> (4–30 KB / 50 KB JPG) signature rule across PRT, TGT, PGT,
          Librarian, and administrative recruitments.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Step-by-Step: Resize KVS Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare Passport Photo (Step 1):</strong> Upload your recent portrait in Step
            1, center your head and shoulders inside the locked <code>350 × 450 px</code>{" "}
            (3.5 × 4.5 cm) frame guide, keep Target Size around <strong>50 KB</strong> inside
            10–100 KB, and click <em>Download KVS Passport Photo JPG</em>.
          </li>
          <li>
            <strong>Prepare Signature (Step 2):</strong> Take a straight, glare-free top-down
            photo of your black or dark-blue ink signature on white paper, tap{" "}
            <em>Brighten White Paper</em> if indoor shadows dimmed the page, crop tightly inside{" "}
            <code>350 × 150 px</code>, confirm <strong>4–30 KB</strong>, and click{" "}
            <em>Download KVS Signature JPG</em>.
          </li>
          <li>
            <strong>Confirm Tracker &amp; Upload:</strong> Verify the readiness bar shows{" "}
            <strong>2/2 Ready</strong> before uploading both JPG files onto the KVS application
            portal.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Common Reasons KVS Applications Flag or Reject Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Files outside 10–100 KB (photo) or 4–30 KB (signature):</strong> Raw phone
            camera uploads exceed kilobyte ceilings, while tiny thumbnails drop below the 4 KB or
            10 KB floor.
          </li>
          <li>
            <strong>Signature written in ALL CAPITAL letters or on ruled paper:</strong> Block
            script signatures or notebook lines across the crop box lead to image discrepancy
            notices.
          </li>
          <li>
            <strong>Dark, cluttered backgrounds or blurred faces:</strong> Dim rooms, shadows
            behind the head, or cropping without locked 3.5:4.5 proportions stretch facial
            features.
          </li>
          <li>
            <strong>PNG/WebP/HEIC uploads or swapped boxes:</strong> Uploading non-JPG formats or
            placing the photo in the signature slot triggers instant rejection.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          6. Pre-Submission Audit on kvsangathan.nic.in
        </h3>
        <p>
          Before final submission on <code>kvsangathan.nic.in</code>, open both downloaded
          files—<code>kvs-photo-350x450.jpg</code> (10–100 KB) and{" "}
          <code>kvs-signature-350x150.jpg</code> (4–30 KB)—to verify crisp edges, upright
          orientation, and clean white background contrast. Inspect the portal preview screen
          carefully so neither image looks sideways or clipped, and check your active KVS
          notification PDF for any cycle-specific instructions such as live webcam photo capture.
          All cropping, whitening, and exact-KB JPEG compression run 100% locally inside your
          browser memory with zero server uploads.
        </p>
      </ExamToolSections>
    </div>
  );
}
