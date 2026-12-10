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
      Loading BPSC photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "BPSC Photo & Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your BPSC photo and signature to the official size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/bpsc-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["bpsc-photo"];
const enSigPreset = EXAM_PRESETS["bpsc-en-sig"];
const hiSigPreset = EXAM_PRESETS["bpsc-hi-sig"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-bpsc-photo",
    stepNumber: 1,
    title: "BPSC Photograph (If File Upload Requested)",
    subtitle: "250 × 250 px · 20–50 KB JPG (Live webcam on CCE)",
    preset: photoPreset,
    uploadTitle: "Upload your BPSC Passport Photo",
    downloadFilename: "bpsc-photo-250x250.jpg",
    pixelOptions: [
      { label: "250 × 250 px (Official Square)", widthPx: 250, heightPx: 250 },
      { label: "200 × 230 px (Compact Passport)", widthPx: 200, heightPx: 230 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-bpsc-en-sig",
    stepNumber: 2,
    title: "BPSC English Signature",
    subtitle: "220 × 100 px · 10–20 KB JPG (under 15/20 KB)",
    preset: enSigPreset,
    uploadTitle: "Upload your BPSC English Signature",
    downloadFilename: "bpsc-english-signature-220x100.jpg",
    pixelOptions: [
      { label: "220 × 100 px (Official BPSC)", widthPx: 220, heightPx: 100 },
      { label: "140 × 60 px (Compact)", widthPx: 140, heightPx: 60 },
    ],
  },
  {
    slotId: "slot-bpsc-hi-sig",
    stepNumber: 3,
    title: "BPSC Hindi Signature",
    subtitle: "220 × 100 px · 10–20 KB JPG (under 15/20 KB)",
    preset: hiSigPreset,
    uploadTitle: "Upload your BPSC Hindi Signature",
    downloadFilename: "bpsc-hindi-signature-220x100.jpg",
    pixelOptions: [
      { label: "220 × 100 px (Official BPSC)", widthPx: 220, heightPx: 100 },
      { label: "140 × 60 px (Compact)", widthPx: 140, heightPx: 60 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "State PSC", path: "/#state-psc" },
  { name: "BPSC Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Prepare BPSC Photo if your module asks for a file upload (Step 1)",
    text: "Note that current BPSC CCE forms capture your photo live via webcam; if your module or correction window asks for a file upload, align your face inside 250×250 px (20–50 KB JPG) on a white background and download.",
  },
  {
    name: "Upload & resize your English Signature (Step 2)",
    text: "Sign in running handwriting with black or dark blue ink on plain white paper (no CAPITAL letters), crop tightly inside 220×100 px, tap Brighten White Paper if shadows appear, and download at 10–20 KB (14 KB default).",
  },
  {
    name: "Upload & resize your Hindi Signature (Step 3)",
    text: "Sign clearly in Hindi on plain white unruled paper with black or dark blue ink, crop inside 220×100 px, verify 10–20 KB, and download your Hindi signature JPG.",
  },
  {
    name: "Upload signatures & complete live webcam photo on onlinebpsc.bihar.gov.in",
    text: "Ensure both signature files are ready, upload your English and Hindi signatures in their separate slots, and complete live webcam capture against a white wall.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai BPSC Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, white-paper brightness fix, and exact-KB JPEG compression runs strictly inside your own browser memory. Your files never leave your device.",
  },
  {
    question: "What are the official BPSC CCE photo and signature sizes?",
    answer:
      "BPSC CCE guidelines on bpsc.bih.nic.in require two separate JPG/JPEG signatures—English Signature and Hindi Signature—each sized around 220 × 100 px under 20 KB (10–20 KB; 14 KB passes strict 15 KB caps too). Where a photo file is uploaded (or for reference/correction modules), BPSC uses 250 × 250 px JPG in 20–50 KB on a white/light background.",
  },
  {
    question: "Does BPSC CCE require uploading a photo or live webcam capture?",
    answer:
      "Recent BPSC CCE (70th/71st CCE and TRE) portals on onlinebpsc.bihar.gov.in / bpsconline.bihar.gov.in capture your photograph LIVE via your computer webcam or mobile camera during registration rather than uploading a pre-saved file—though Step 1 is included whenever a BPSC module or admit-card correction step asks for a 250×250 px photo upload.",
  },
  {
    question: "Why might my BPSC photo or signatures be rejected?",
    answer:
      "Common causes include uploading the same signature file in both English and Hindi boxes, writing the English signature in ALL CAPITAL letters, files exceeding 15–20 KB (signatures) or 50 KB (photo), blurred or shadowed paper scans, and dark lighting or caps/glasses during live webcam capture.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "BPSC CCE (Combined Competitive Exam) & TRE — bpsc.bih.nic.in / onlinebpsc.bihar.gov.in",
  },
  {
    label: "Photograph Mode",
    value: "Live Webcam Capture on current CCE portal (or 250×250 px, 20–50 KB JPG where file upload applies)",
  },
  {
    label: "Photograph Background & Rules",
    value: "Plain white/light background; centered face & shoulders, no caps, dark glasses, or shadows",
  },
  {
    label: "English Signature Format & Size",
    value: "JPG / JPEG · 10 KB to 20 KB (<=15–20 KB) · 220 × 100 px · Black/dark blue ink (no caps)",
  },
  {
    label: "Hindi Signature Format & Size",
    value: "JPG / JPEG · 10 KB to 20 KB (<=15–20 KB) · 220 × 100 px · Separate scan on white paper",
  },
  {
    label: "Signature Ink & Paper",
    value: "Black or dark blue ink pen on plain white unruled paper (sharp, shadow-free scan)",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "UPPSC Photo & Signature Resizer",
    href: "/uppsc-photo-signature-resizer",
    description: "Resize UPPSC OTR, PCS & RO/ARO photo (394×472 px) and signature (472×236 px) JPG.",
  },
  {
    title: "Bihar Police Photo & Signature Resizer",
    href: "/bihar-police-photo-signature-resizer",
    description: "Format CSBC Bihar Police photo plus English & Hindi signatures (15–25 KB each).",
  },
  {
    title: "RPSC Photo & Signature Resizer",
    href: "/rpsc-photo-signature-resizer",
    description: "Prepare Rajasthan PSC (RPSC RAS) SSO OTR photo and signature JPG files.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or document cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function BpscPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      {/* Live Webcam Capture Notice for Current BPSC CCE */}
      <div
        role="note"
        data-testid="live-capture-warning"
        className="mb-4 rounded-xl border-2 border-[#0F1530] bg-[#C8F542] px-4 py-3 text-sm font-bold text-[#0F1530]"
      >
        BPSC CCE (70th/71st) portal mein photo webcam se live capture hoti hai — English aur
        Hindi dono signatures Steps 2–3 mein banayein (Step 1 tab use karein jab module photo
        file maange).
      </div>

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        BPSC Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your BPSC CCE English &amp; Hindi signatures (220×100 px, 10–20 KB) and
        passport photo (250×250 px, 20–50 KB) JPG files directly inside your browser.
      </p>

      {/* Three-file Photo + English Sig + Hindi Sig Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={enSigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize BPSC Photo, English Signature and Hindi Signature Online"
        howToDescription="Step-by-step instructions to prepare BPSC CCE English and Hindi signatures (220×100 px, 10–20 KB) and optional photo upload (250×250 px, 20–50 KB) JPG files."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with BPSC. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="BPSC CCE Photo (Live Capture vs Upload), English & Hindi Signatures & Rejection Fixes"
      >
        <p>
          Aspirants registering for the{" "}
          <strong>
            Bihar Public Service Commission (BPSC) Combined Competitive Examination (CCE)
          </strong>{" "}
          and allied state recruitments via{" "}
          <a
            href="https://www.bpsc.bih.nic.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            bpsc.bih.nic.in
          </a>{" "}
          and <code>onlinebpsc.bihar.gov.in</code> / <code>bpsconline.bihar.gov.in</code> face
          two distinct requirements that catch first-time applicants off guard: first, recent
          BPSC CCE cycles capture your photograph <strong>live via webcam</strong> during form
          entry; second, the portal requires <strong>two separate signature JPGs</strong>—one
          written in <strong>English</strong> and another written in <strong>Hindi</strong>—both
          strictly within 220 × 100 px and under 20 KB.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. BPSC Photograph Rules (Live Webcam Capture vs 250 × 250 px Upload)
        </h3>
        <p>
          On current BPSC 70th/71st CCE and TRE portals, you do not upload a pre-saved portrait
          during initial registration—instead, the browser opens your laptop webcam or mobile
          camera to snapshot your photograph live. Sit in front of a{" "}
          <strong>plain white or light-colored background</strong> with balanced lighting across
          your face and zero shadows behind your head or shoulders. Look directly into the lens
          with both eyes open and both ears visible, and avoid caps, hats, dark glasses, or
          glare across spectacles.
        </p>
        <p>
          For recruitment modules, departmental exams, or admit-card correction windows that
          explicitly request a photo file upload, BPSC specifies a square{" "}
          <strong>250 × 250 pixel</strong> portrait in <strong>JPG/JPEG</strong> format
          between <strong>20 KB and 50 KB</strong> on a white or light background—ready inside
          Step 1 above.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official BPSC English &amp; Hindi Signature Rules (220 × 100 px, 10–20 KB)
        </h3>
        <p>
          BPSC CCE requires uploading <strong>two distinct signature images</strong>: your
          normal signature in <strong>English</strong> (Step 2) and your signature in{" "}
          <strong>Hindi</strong> (Step 3). Both files must be true <strong>JPG/JPEG</strong>{" "}
          images measuring <strong>220 × 100 pixels</strong> (some modules allow 150–220 px
          width) and kept strictly under <strong>20 KB</strong> (targeting{" "}
          <strong>14 KB</strong> safely clears both 10–20 KB and stricter 15 KB cycle caps).
          Sign personally on clean, unruled white paper using a{" "}
          <strong>black or dark blue ink pen</strong>. Never write your English signature in{" "}
          <strong>ALL CAPITAL / BLOCK letters</strong>, as automated scrutiny rejects block
          script.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Prepare BPSC Photo &amp; Dual Signatures in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare Photo if Prompted (Step 1):</strong> If your active BPSC form asks
            for a file upload instead of (or alongside) webcam capture, upload your portrait in
            Step 1, align your face inside <code>250 × 250 px</code>, keep Target Size around{" "}
            <strong>35 KB</strong> inside 20–50 KB, and click <em>Download BPSC Photo JPG</em>.
          </li>
          <li>
            <strong>Resize English Signature (Step 2):</strong> Take a glare-free top-down photo
            of your English signature on plain white paper, tap <em>Brighten White Paper</em> if
            indoor light turned the paper grey, crop tightly inside <code>220 × 100 px</code>,
            confirm <strong>10–20 KB</strong>, and click{" "}
            <em>Download BPSC English Signature JPG</em>.
          </li>
          <li>
            <strong>Resize Hindi Signature (Step 3):</strong> Repeat the exact same process with
            your Hindi signature sheet, verify <code>220 × 100 px</code> and{" "}
            <strong>10–20 KB</strong>, and download <code>bpsc-hindi-signature-220x100.jpg</code>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons BPSC CCE Forms Reject Signatures or Photos
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Swapping or duplicating English and Hindi signature files:</strong> Uploading
            the English signature in the Hindi box (or vice versa) causes immediate rejection on
            admit card scrutiny.
          </li>
          <li>
            <strong>Signatures over 15–20 KB or in ALL CAPITAL letters:</strong> Uncompressed phone
            crops fail upload validation, while block-letter English signatures violate BPSC
            rules.
          </li>
          <li>
            <strong>Shadowed paper or blurry live webcam snapshots:</strong> Dim lighting behind
            your head during webcam capture or grey indoor shadows on signature sheets blur
            verification previews.
          </li>
          <li>
            <strong>PNG/WebP screenshots:</strong> Always upload genuine binary <code>.jpg</code>{" "}
            files; every crop, brightening fix, and exact-KB compression in PhotoBhai runs 100%
            locally in your browser memory with zero server uploads.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Pre-Submission Checklist for BPSC CCE &amp; TRE Candidates
        </h3>
        <p>
          Before locking your final submission on <code>onlinebpsc.bihar.gov.in</code> or{" "}
          <code>bpsconline.bihar.gov.in</code>, open both downloaded signature files—
          <code>bpsc-english-signature-220x100.jpg</code> and{" "}
          <code>bpsc-hindi-signature-220x100.jpg</code>—to verify clean white paper contrast,
          crisp black or dark-blue ink, zero ruled notebook lines, and file sizes strictly
          under 20 KB. If your form captures a live webcam photograph, inspect the portal
          preview carefully to ensure centered framing and even daylight, and always check the
          active BPSC CCE advertisement PDF on <code>bpsc.bih.nic.in</code> for any cycle-level
          updates before paying your fee.
        </p>
      </ExamToolSections>
    </div>
  );
}
