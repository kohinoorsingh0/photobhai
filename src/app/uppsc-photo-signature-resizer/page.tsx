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
      Loading UPPSC photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "UPPSC Photo & Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your UPPSC photo and signature to the official size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/uppsc-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["uppsc-photo"];
const sigPreset = EXAM_PRESETS["uppsc-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-uppsc-photo",
    stepNumber: 1,
    title: "UPPSC Photograph",
    subtitle: "394 × 472 px (5×6 cm @ 200 DPI) · Under 50 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your UPPSC Passport Photo",
    downloadFilename: "uppsc-photo-394x472.jpg",
    pixelOptions: [
      { label: "394 × 472 px (Official 5×6 cm @ 200 DPI)", widthPx: 394, heightPx: 472 },
      { label: "197 × 236 px (Compact 5:6 Ratio)", widthPx: 197, heightPx: 236 },
      { label: "350 × 450 px (3.5×4.5 cm)", widthPx: 350, heightPx: 450 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-uppsc-signature",
    stepNumber: 2,
    title: "UPPSC Signature",
    subtitle: "472 × 236 px (6×3 cm @ 200 DPI) · Under 30 KB JPG",
    preset: sigPreset,
    uploadTitle: "Upload your UPPSC Signature",
    downloadFilename: "uppsc-signature-472x236.jpg",
    pixelOptions: [
      { label: "472 × 236 px (Official 6×3 cm @ 200 DPI)", widthPx: 472, heightPx: 236 },
      { label: "226 × 113 px (Compact 2:1 Ratio)", widthPx: 226, heightPx: 113 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "State PSC", path: "/#state-psc" },
  { name: "UPPSC Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent portrait photo in Step 1",
    text: "Use a recent front-facing color photograph against a white or light background, center your face inside the locked 5.0 × 6.0 cm frame (394×472 px @ 200 DPI), and keep Target Size under 50 KB (20–50 KB).",
  },
  {
    name: "Download your UPPSC photo JPG (Under 50 KB)",
    text: "Confirm the output badge reads 394×472 px and strictly under 50 KB, then click Download UPPSC Photograph JPG.",
  },
  {
    name: "Upload your running-hand signature in Step 2",
    text: "Sign cleanly on plain white paper with a black or dark blue ink pen (no CAPITAL letters or initials only), crop inside 472×236 px (6.0 × 3.0 cm), tap Brighten White Paper if shadows appear, and verify under 30 KB.",
  },
  {
    name: "Download your signature JPG and upload inside UPPSC OTR",
    text: "Confirm the tracker displays 2/2 Ready, download your under-30 KB signature JPG, and upload both files inside your UPPSC OTR profile for PCS or RO/ARO.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai UPPSC Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, white-paper brightness fix, and exact-KB JPEG compression executes strictly inside your own browser memory. Your files never leave your device.",
  },
  {
    question: "What are the official UPPSC photo and signature sizes?",
    answer:
      "Official UPPSC OTR / scanning guidelines on uppsc.up.nic.in specify True Color 200 DPI JPG/JPEG files: Photograph measuring 5.0 cm × 6.0 cm (394 × 472 px) strictly under 50 KB (20–50 KB recommended) on a white or light background, and Signature measuring 6.0 cm × 3.0 cm (472 × 236 px) strictly under 30 KB (10–30 KB recommended) in black or dark blue ink on plain white paper.",
  },
  {
    question: "Are the UPPSC PCS and RO/ARO photo and signature specifications the same (and is it file upload or live capture)?",
    answer:
      "Yes. Both UPPSC PCS and RO/ARO pull from your unified UPPSC One-Time Registration (OTR) profile using scanned file uploads (394×472 px under 50 KB for photo; 472×236 px under 30 KB for signature) rather than webcam-only live capture.",
  },
  {
    question: "Why might my UPPSC photo or signature be rejected?",
    answer:
      "Common causes include photos over 50 KB or signatures over 30 KB, signatures written in ALL CAPITAL letters or shortened to initials only, using 350×350 square UPSC crops instead of UPPSC's 5.0×6.0 cm / 6.0×3.0 cm boxes, dark portrait backgrounds, and PNG/WebP screenshots.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "UPPSC OTR, PCS (Combined State Services) & RO/ARO — uppsc.up.nic.in / otr.pariksha.nic.in",
  },
  {
    label: "PCS vs RO/ARO & Photo Mode",
    value: "Identical OTR specifications across PCS & RO/ARO · Scanned File Upload (JPG/JPEG)",
  },
  {
    label: "Photograph Format & Size",
    value: "JPG / JPEG (True Color, 200 DPI) · Strictly under 50 KB (20–50 KB) · 394 × 472 px (5.0 × 6.0 cm)",
  },
  {
    label: "Photograph Background",
    value: "Plain white or light-colored background; clear front-facing view (60–70% face)",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG (True Color, 200 DPI) · Strictly under 30 KB (10–30 KB) · 472 × 236 px (6.0 × 3.0 cm)",
  },
  {
    label: "Signature Ink & Rules",
    value: "Black or dark blue ink pen on plain white paper; running hand (no CAPITAL letters or initials only)",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "UPSC Photo & Signature Resizer",
    href: "/upsc-photo-signature-resizer",
    description: "Resize UPSC CSE, NDA & CDS photo and signature to square 350–1000 px JPG.",
  },
  {
    title: "UPTET Photo & Signature Resizer",
    href: "/uptet-photo-signature-resizer",
    description: "Format UPTET Paper I & II photo (5–20 KB) and signature (2–10 KB) JPG files.",
  },
  {
    title: "BPSC Photo & Signature Resizer",
    href: "/bpsc-photo-signature-resizer",
    description: "Prepare Bihar PSC (BPSC) CCE photo and English/Hindi signature specifications.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or document cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function UppscPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        UPPSC Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your UPPSC OTR, PCS &amp; RO/ARO photograph (394×472 px / 5×6 cm, under 50 KB)
        and signature (472×236 px / 6×3 cm, under 30 KB) JPG files inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize UPPSC Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your UPPSC OTR, PCS, and RO/ARO photograph under 50 KB and signature under 30 KB JPG."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with UPPSC. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="UPPSC (OTR, PCS & RO/ARO) Photo & Signature Rules, Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Candidates registering on the{" "}
          <strong>
            Uttar Pradesh Public Service Commission (UPPSC) One-Time Registration (OTR)
          </strong>{" "}
          portal for <strong>PCS (Combined State / Upper Subordinate Services)</strong>,{" "}
          <strong>RO/ARO (Review Officer / Assistant Review Officer)</strong>, and allied state
          recruitments via{" "}
          <a
            href="https://uppsc.up.nic.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            uppsc.up.nic.in
          </a>{" "}
          must follow UPPSC&rsquo;s distinct physical box specifications. Unlike UPSC (which
          requires square 350×350 px to 1000×1000 px images up to 300 KB), UPPSC OTR strictly
          enforces rectangular <strong>5.0 × 6.0 cm</strong> photo and{" "}
          <strong>6.0 × 3.0 cm</strong> signature boxes scanned at 200 DPI with tight 50 KB and
          30 KB ceilings.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official UPPSC Photograph Rules (5.0 × 6.0 cm, 394 × 472 px, Under 50 KB)
        </h3>
        <p>
          Per UPPSC&rsquo;s official <em>Guidelines for Scanning Photograph with Signature</em>,
          your photograph must match <strong>5.0 cm (width) × 6.0 cm (height)</strong>—equal to{" "}
          <strong>394 × 472 pixels</strong> at 200 DPI in True Color—exported as a genuine{" "}
          <strong>JPG/JPEG</strong> file strictly <strong>less than 50 KB</strong> (20–50 KB
          recommended). Use a recent passport-size color portrait against a{" "}
          <strong>white or light-colored background</strong> with a clear front-facing view of
          your face covering roughly 60–70% of the frame, both ears visible, and zero caps,
          hats, or dark sunglasses.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official UPPSC Signature Rules (6.0 × 3.0 cm, 472 × 236 px, Under 30 KB)
        </h3>
        <p>
          Your UPPSC candidate signature must fit a <strong>6.0 cm (width) × 3.0 cm (height)</strong>{" "}
          box (2:1 horizontal ratio, equal to <strong>472 × 236 pixels</strong> at 200 DPI) and
          be saved as a True Color <strong>JPG/JPEG</strong> strictly{" "}
          <strong>less than 30 KB</strong> (10–30 KB recommended). Sign personally on plain
          white paper using a <strong>black or dark blue ink pen</strong> in full running
          handwriting. UPPSC explicitly forbids signatures written in{" "}
          <strong>CAPITAL letters</strong> or reduced to <strong>initials only</strong>—either
          mistake can trigger rejection during OTR verification or mains scrutiny.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. PCS vs RO/ARO &amp; Combined Scan vs Separate OTR Upload
        </h3>
        <p>
          UPPSC uses the exact same OTR image profile across PCS, RO/ARO, APS, and technical
          examinations, and relies on <strong>scanned file uploads</strong> rather than
          mandatory webcam-only capture. While traditional UPPSC guidelines describe pasting your
          photo and signing below it on one white sheet at 200 DPI, the UPPSC OTR portal
          provides two separate upload slots (or a dual cropper) where your{" "}
          <strong>Photograph (394 × 472 px, under 50 KB)</strong> and{" "}
          <strong>Signature (472 × 236 px, under 30 KB)</strong> are validated independently.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Step-by-Step: Resize UPPSC Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare Photograph (Step 1):</strong> Upload your recent portrait in Step 1,
            align your face inside the locked <code>394 × 472 px</code> (5:6) guide, keep Target
            Size around <strong>35 KB</strong> under 50 KB, and click{" "}
            <em>Download UPPSC Photograph JPG</em>.
          </li>
          <li>
            <strong>Prepare Signature (Step 2):</strong> Capture a straight, shadow-free photo
            of your black or dark-blue ink signature on white paper, tap{" "}
            <em>Brighten White Paper</em> if indoor light dulled the paper, crop inside{" "}
            <code>472 × 236 px</code> (2:1), confirm under <strong>30 KB</strong>, and click{" "}
            <em>Download UPPSC Signature JPG</em>.
          </li>
          <li>
            <strong>Verify &amp; Upload to UPPSC OTR:</strong> Check that the readiness tracker
            displays <strong>2/2 Ready</strong> before uploading both JPG files onto{" "}
            <code>otr.pariksha.nic.in</code> or <code>uppsc.up.nic.in</code>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Common Reasons UPPSC Forms Reject Photo &amp; Signature Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Exceeding 50 KB (photo) or 30 KB (signature):</strong> Raw camera images
            and high-resolution scans exceed UPPSC&rsquo;s 50 KB and 30 KB ceilings immediately.
          </li>
          <li>
            <strong>Signature in CAPITAL letters or initials only:</strong> UPPSC guidelines treat
            block-letter signatures and short initials as invalid signatures subject to form
            rejection.
          </li>
          <li>
            <strong>Wrong aspect ratio (copying UPSC 1:1 square files):</strong> Square 350×350
            crops get clipped or rejected when UPPSC checks 5×6 cm and 6×3 cm proportions.
          </li>
          <li>
            <strong>PNG/WebP screenshots or shadowed backgrounds:</strong> Always export genuine
            binary <code>.jpg</code> files on clean white backgrounds and inspect the OTR
            preview before locking your submission. Every crop and exact-KB pass inside
            PhotoBhai runs 100% locally in your browser memory with zero server uploads.
          </li>
        </ul>
      </ExamToolSections>
    </div>
  );
}
