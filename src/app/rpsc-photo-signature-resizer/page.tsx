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
      Loading RPSC photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "RPSC Photo & Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your RPSC photo and signature to the official size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/rpsc-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["rpsc-photo"];
const sigPreset = EXAM_PRESETS["rpsc-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-rpsc-photo",
    stepNumber: 1,
    title: "RPSC Photograph",
    subtitle: "240 × 320 px (3:4 SSO OTR) · 50–100 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your RPSC Passport Photo",
    downloadFilename: "rpsc-photo-240x320.jpg",
    pixelOptions: [
      { label: "240 × 320 px (Standard SSO OTR)", widthPx: 240, heightPx: 320 },
      { label: "350 × 450 px (3.5×4.5 cm)", widthPx: 350, heightPx: 450 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-rpsc-signature",
    stepNumber: 2,
    title: "RPSC Signature",
    subtitle: "280 × 80 px (7×2 cm) · 20–50 KB JPG",
    preset: sigPreset,
    uploadTitle: "Upload your RPSC Signature",
    downloadFilename: "rpsc-signature-280x80.jpg",
    pixelOptions: [
      { label: "280 × 80 px (Official 7×2 cm)", widthPx: 280, heightPx: 80 },
      { label: "560 × 160 px (2× Ratio)", widthPx: 560, heightPx: 160 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "State PSC", path: "/#state-psc" },
  { name: "RPSC Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent portrait photo in Step 1",
    text: "Use a recent front-facing color photograph against a white or light background, align your face inside the locked 240×320 px frame (70–80% face coverage), and keep Target Size at 70 KB inside 50–100 KB.",
  },
  {
    name: "Download your RPSC photo JPG (50–100 KB)",
    text: "Verify the output badge reads 240×320 px and strictly 50–100 KB (not under 50 KB), then click Download RPSC Photograph JPG.",
  },
  {
    name: "Upload your running-hand signature in Step 2",
    text: "Sign clearly on plain white unruled paper with a black or dark blue ballpoint pen (no CAPITAL letters), crop tightly inside 280×80 px (7×2 cm), tap Brighten White Paper if shadows appear, and verify 20–50 KB.",
  },
  {
    name: "Download your signature JPG and upload inside Rajasthan SSO OTR",
    text: "Confirm the tracker displays 2/2 Ready, download your 20–50 KB signature JPG, and upload both files inside your RPSC OTR profile on sso.rajasthan.gov.in.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai RPSC Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, brightness adjustment, and exact-KB JPEG compression executes strictly inside your own browser memory. Your files never leave your device.",
  },
  {
    question: "What are the official RPSC RAS photo and signature sizes?",
    answer:
      "RPSC RAS & Rajasthan SSO OTR guidelines on rpsc.rajasthan.gov.in specify JPG/JPEG files: Passport Photograph in 50–100 KB (240 × 320 px standard, or 350 × 450 px / 3.5 × 4.5 cm; older cycles noted 20–50 KB) on a plain white/light background, and Signature in 20–50 KB (280 × 80 px / 7 × 2 cm) signed in black or dark blue ballpoint pen on white paper.",
  },
  {
    question: "Does RPSC RAS require uploading a photo or live webcam capture?",
    answer:
      "RPSC RAS applications on sso.rajasthan.gov.in support uploading your scanned 50–100 KB passport photo JPG into your One-Time Registration (OTR) profile, and the SSO OTR portal also offers a Live Webcam Capture option when enabled during registration or verification.",
  },
  {
    question: "Why might my RPSC photo or signature be rejected?",
    answer:
      "Common causes include uploading photos under 50 KB (which triggers 'file too small' errors on SSO OTR) or over 100 KB, signatures outside 20–50 KB or written in ALL CAPITAL letters, dark or shadowed portrait backgrounds, caps or dark glasses, and PNG/WebP screenshots.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "RPSC RAS & State Services — rpsc.rajasthan.gov.in / sso.rajasthan.gov.in (OTR)",
  },
  {
    label: "Photo Mode",
    value: "50–100 KB JPG File Upload in SSO OTR (or optional Live Webcam Capture inside OTR)",
  },
  {
    label: "Photograph Format & Size",
    value: "JPG / JPEG · 50 KB to 100 KB (20–50 KB in older cycles) · 240 × 320 px / 350 × 450 px",
  },
  {
    label: "Photograph Background & Rules",
    value: "Plain white/light background; recent color portrait (70–80% face coverage, no caps/dark glasses)",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG · 20 KB to 50 KB · 280 × 80 px (7.0 × 2.0 cm ratio)",
  },
  {
    label: "Signature Ink & Paper",
    value: "Black or dark blue ballpoint pen on plain white unruled paper (running hand, no CAPITAL letters)",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "UPPSC Photo & Signature Resizer",
    href: "/uppsc-photo-signature-resizer",
    description: "Resize UPPSC OTR, PCS & RO/ARO photo (394×472 px) and signature (472×236 px) JPG.",
  },
  {
    title: "REET Photo & Signature Resizer",
    href: "/reet-photo-signature-resizer",
    description: "Format RBSE REET Level 1 & Level 2 photo and signature files in browser.",
  },
  {
    title: "Rajasthan Police Photo & Signature Resizer",
    href: "/rajasthan-police-photo-signature-resizer",
    description: "Prepare Rajasthan Police Constable SSO OTR photo (50–100 KB) & signature (20–50 KB).",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or document cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function RpscPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        RPSC Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your RPSC RAS &amp; Rajasthan SSO OTR passport photo (240×320 px, 50–100 KB)
        and signature (280×80 px, 20–50 KB) JPG files directly inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize RPSC Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your RPSC RAS and Rajasthan SSO OTR photograph to 50–100 KB and signature to 20–50 KB JPG."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with RPSC. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="RPSC (RAS & SSO OTR) Photo & Signature Rules, Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Candidates applying for{" "}
          <strong>
            Rajasthan Public Service Commission (RPSC) RAS / RTS, Assistant Professor, School
            Lecturer, and Senior Teacher
          </strong>{" "}
          recruitments via{" "}
          <a
            href="https://rpsc.rajasthan.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            rpsc.rajasthan.gov.in
          </a>{" "}
          register through the <strong>Rajasthan SSO One-Time Registration (OTR)</strong>{" "}
          portal (<code>sso.rajasthan.gov.in</code>). Unlike central exams that enforce tiny
          20–50 KB photo caps, the RPSC SSO OTR validator famously rejects photographs smaller
          than 50 KB alongside multi-megabyte originals—making exact kilobyte sizing essential
          before locking your OTR profile.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official RPSC RAS Photograph Rules (240 × 320 px, 50–100 KB)
        </h3>
        <p>
          Per RPSC RAS and Rajasthan SSO OTR guidelines, your uploaded photograph must be a
          recent color passport portrait measuring <strong>240 × 320 pixels</strong> (or{" "}
          <strong>350 × 450 px</strong> / 3.5 × 4.5 cm proportions) saved as a true{" "}
          <strong>JPG/JPEG</strong> strictly between <strong>50 KB and 100 KB</strong>. Stand
          against a <strong>plain white or light-colored background</strong> with balanced front
          illumination so your face fills roughly 70–80% of the frame, both ears remain clearly
          visible, and zero shadows fall behind your head. Caps, hats, dark glasses, and
          beauty filters are disallowed, and add a Name &amp; Date caption only if explicitly
          requested in your active recruitment advertisement.
        </p>
        <p>
          When the SSO OTR dashboard offers an optional <strong>Live Webcam Capture</strong>{" "}
          button instead of a pre-saved file, sit facing a plain white wall in bright daylight
          with glasses removed if they reflect glare, keeping a neutral gaze straight into the
          camera lens.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official RPSC Signature Rules (280 × 80 px, 20–50 KB)
        </h3>
        <p>
          Your RPSC candidate signature must be written personally on clean, unruled white paper
          using a <strong>black or dark blue ballpoint pen</strong>, photographed flat from
          above, and saved as a genuine <strong>JPG/JPEG</strong> measuring{" "}
          <strong>280 × 80 pixels</strong> (matching 7.0 × 2.0 cm box proportions) strictly
          between <strong>20 KB and 50 KB</strong>. Always sign in your normal running
          handwriting—RPSC rejects signatures written in <strong>ALL CAPITAL / BLOCK letters</strong>{" "}
          or scanned with wide blank paper margins that shrink the ink strokes inside the admit
          card box.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Resize RPSC Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare Portrait Photo (Step 1):</strong> Upload your recent portrait in Step
            1, align your face inside the locked <code>240 × 320 px</code> guide (or switch to{" "}
            <code>350 × 450 px</code> if needed), keep Target Size at <strong>70 KB</strong>{" "}
            inside 50–100 KB, and click <em>Download RPSC Photograph JPG</em>.
          </li>
          <li>
            <strong>Prepare Signature (Step 2):</strong> Take a sharp top-down photo of your
            black or dark-blue ink signature on plain white paper, tap{" "}
            <em>Brighten White Paper</em> if indoor light dulled the page, crop tightly inside{" "}
            <code>280 × 80 px</code>, confirm <strong>20–50 KB</strong>, and click{" "}
            <em>Download RPSC Signature JPG</em>.
          </li>
          <li>
            <strong>Verify &amp; Upload in SSO OTR:</strong> Confirm the top readiness tracker
            shows <strong>2/2 Ready</strong> before uploading both JPG files into your RPSC OTR
            profile on <code>sso.rajasthan.gov.in</code>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons RPSC Forms Reject Photo &amp; Signature Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Photo under 50 KB (&ldquo;File too small&rdquo; error):</strong> Using
            20–30 KB photos built for SSC/IBPS triggers instant rejection on RPSC SSO OTR&rsquo;s
            50–100 KB validator.
          </li>
          <li>
            <strong>Signature under 20 KB or in ALL CAPITAL letters:</strong> Over-compressed
            signature thumbnails under 20 KB or block-letter signatures fail OTR scrutiny.
          </li>
          <li>
            <strong>Wide blank borders or ruled notebook lines:</strong> Uncropped margins shrink
            your signature in preview boxes, while ruled lines blur ink contrast.
          </li>
          <li>
            <strong>PNG/WebP screenshots or skewed crops:</strong> Always upload genuine binary{" "}
            <code>.jpg</code> files and inspect the SSO OTR preview at 100% zoom before paying
            your fee.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Pre-Submission Check Before Locking Your RPSC RAS Form
        </h3>
        <p>
          Before paying your RPSC examination fee on <code>sso.rajasthan.gov.in</code>, open
          both downloaded files—<code>rpsc-photo-240x320.jpg</code> (50–100 KB) and{" "}
          <code>rpsc-signature-280x80.jpg</code> (20–50 KB)—to verify crisp contrast, upright
          orientation, and clean white backgrounds. Keep any supporting OTR declaration or
          marksheet PDFs within the portal&rsquo;s 50–400 KB PDF limits using our PDF tools, and
          always double-check your active RPSC notification PDF on{" "}
          <code>rpsc.rajasthan.gov.in</code>. Every crop and exact-KB compression in PhotoBhai
          runs 100% locally inside your browser memory with zero server uploads.
        </p>
      </ExamToolSections>
    </div>
  );
}
