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
      Loading RBI Grade B photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "RBI Grade B Photo & Signature Resizer";
const PAGE_DESCRIPTION =
  "Resize your RBI Grade B photo and signature to the official size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/rbi-grade-b-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["rbi-grade-b-photo"];
const sigPreset = EXAM_PRESETS["rbi-grade-b-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-rbi-grade-b-photo",
    stepNumber: 1,
    title: "RBI Grade B Photograph",
    subtitle: "200 × 230 px (4.5×3.5 cm) · 20–50 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your RBI Grade B Passport Photo",
    downloadFilename: "rbi-grade-b-photo-200x230.jpg",
    pixelOptions: [
      { label: "200 × 230 px (Official)", widthPx: 200, heightPx: 230 },
      { label: "400 × 460 px (High Res)", widthPx: 400, heightPx: 460 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-rbi-grade-b-signature",
    stepNumber: 2,
    title: "RBI Grade B Signature",
    subtitle: "140 × 60 px · 10–20 KB JPG (black ink)",
    preset: sigPreset,
    uploadTitle: "Upload your RBI Grade B Signature",
    downloadFilename: "rbi-grade-b-signature-140x60.jpg",
    pixelOptions: [
      { label: "140 × 60 px (Official)", widthPx: 140, heightPx: 60 },
      { label: "280 × 120 px (2× Ratio)", widthPx: 280, heightPx: 120 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Banking", path: "/#banking" },
  { name: "RBI Grade B Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent portrait photo in Step 1",
    text: "Use a recent front-facing color photograph against a white or light background, center your face inside the locked 200×230 px (4.5×3.5 cm) frame, and keep Target Size between 20 KB and 50 KB.",
  },
  {
    name: "Download your RBI Grade B photo JPG (20–50 KB)",
    text: "Check that the output shows 200×230 px and strictly 20–50 KB, then click Download RBI Grade B Photo JPG.",
  },
  {
    name: "Upload your black-ink signature in Step 2",
    text: "Sign cleanly on plain white paper with black ink (no CAPITAL letters), crop inside 140×60 px, tap Brighten White Paper if indoor light left shadows, and verify 10–20 KB.",
  },
  {
    name: "Download your signature JPG and complete live capture on rbi.org.in",
    text: "Confirm the tracker displays 2/2 Ready, download your 10–20 KB signature JPG, upload both files, and complete webcam/QR live photo capture inside the RBI Grade B portal.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai RBI Grade B Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, brightness adjustment, and exact-KB JPEG compression runs strictly inside your own browser memory. Your files never leave your device.",
  },
  {
    question: "What are the official RBI Grade B photo and signature sizes?",
    answer:
      "Official RBI Grade B notifications on rbi.org.in require JPG/JPEG files: Passport Photograph at 200 × 230 px (4.5 × 3.5 cm) in 20–50 KB on a plain white/light background, and Candidate Signature at 140 × 60 px in 10–20 KB signed in black ink on white paper.",
  },
  {
    question: "Does RBI Grade B require uploading a photo or live webcam capture?",
    answer:
      "Both: RBI Grade B Officer registration requires uploading your scanned 200×230 px (20–50 KB) portrait JPG AND completing a live photograph capture via your laptop webcam or mobile QR scan inside the portal.",
  },
  {
    question: "Why might my RBI Grade B photo or signature be rejected?",
    answer:
      "Common causes include signatures written in ALL CAPITAL letters, photos outside 20–50 KB or signatures outside 10–20 KB, dark or shadowed portrait backgrounds, caps or dark sunglasses, and PNG/WebP screenshots.",
  },
];

const specRows = [
  { label: "Exam / Portal", value: "RBI Officers in Grade 'B' (DR — General, DEPR, DSIM) — rbi.org.in / IBPS portal" },
  { label: "Photo Mode", value: "200×230 px (20–50 KB) File Upload + mandatory Live Webcam / QR Phone Capture in portal" },
  { label: "Photograph Format & Size", value: "JPG / JPEG · 20 KB to 50 KB · 200 × 230 px preferred (4.5 cm × 3.5 cm)" },
  { label: "Photograph Background", value: "Light-colored, preferably plain white background; recent straight-facing colour portrait" },
  { label: "Signature Format & Size", value: "JPG / JPEG · 10 KB to 20 KB · 140 × 60 px preferred · Black ink on white paper" },
  { label: "Additional Grade B Docs", value: "Left Thumb (240×240 px, 20–50 KB) & Handwritten Declaration (50–100 KB) when prompted" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "RBI Assistant Photo & Signature Resizer",
    href: "/rbi-assistant-photo-signature-resizer",
    description: "Resize RBI Assistant photo (200×230 px) and signature (140×60 px) JPG files.",
  },
  {
    title: "IBPS & SBI Signature Resizer",
    href: "/ibps-sbi-signature-resizer",
    description: "Format Left Thumb Impression (20–50 KB) & Handwritten Declaration (50–100 KB).",
  },
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Create clean white-background passport photos and 8-photo 4×6 print sheets.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or document cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function RbiGradeBPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        RBI Grade B Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your RBI Grade B Officer passport photo (200×230 px, 20–50 KB) and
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
        howToName="How to Resize RBI Grade B Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your RBI Officers in Grade 'B' (DR General, DEPR, DSIM) photograph to 20–50 KB and signature to 10–20 KB JPG."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with RBI. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="RBI Grade B Photo & Signature Rules, Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Postgraduates and graduates applying for{" "}
          <strong>
            Reserve Bank of India Officers in Grade &lsquo;B&rsquo; (Direct Recruitment —
            General, DEPR, and DSIM)
          </strong>{" "}
          through{" "}
          <a
            href="https://www.rbi.org.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            rbi.org.in
          </a>{" "}
          complete their registration on the IBPS-powered RBI application engine. Every
          uploaded asset is checked strictly for binary JPG formatting, exact kilobyte
          limits, and aspect alignment before Phase I admit cards are generated. Alongside
          uploading your passport portrait and handwritten signature, recent RBI Grade B
          registration cycles also mandate a live webcam or mobile QR photograph capture
          step during form submission.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official RBI Grade B Photograph Rules (200 × 230 px, 20–50 KB + Live Capture)
        </h3>
        <p>
          As detailed in the official RBI Grade B advertisement annexures, your scanned
          photograph must be a recent passport-style color portrait measuring{" "}
          <strong>200 × 230 pixels</strong> (matching <strong>4.5 cm × 3.5 cm</strong>)
          saved in <strong>JPG/JPEG</strong> format strictly between{" "}
          <strong>20 KB and 50 KB</strong>. Use a plain white or light-colored background
          with even front illumination and zero shadows behind your head or ears. Look
          straight into the camera with a relaxed expression and no caps, hats, or dark
          glasses (if you wear prescription spectacles, avoid harsh flash reflections).
        </p>
        <p>
          When the registration portal opens the live photograph capture module, either
          enable your laptop webcam via <em>Capture Photo</em> or scan the portal QR code on
          your smartphone camera in the exact same bright lighting and plain background so
          live verification matches your uploaded 200 × 230 px portrait cleanly.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official RBI Grade B Signature Rules (140 × 60 px, 10–20 KB)
        </h3>
        <p>
          Your candidate signature must be written by you personally on clean, unruled white
          paper using a <strong>black ink pen</strong>, scanned cleanly, and exported as a
          true <strong>JPG/JPEG</strong> sized to <strong>140 × 60 pixels</strong> and
          strictly between <strong>10 KB and 20 KB</strong>. Always sign in running or
          natural handwriting—RBI explicitly warns that signatures written in{" "}
          <strong>CAPITAL / BLOCK letters</strong> will not be accepted. Make sure your
          uploaded specimen matches the exact signature you will sign during Phase I,
          Phase II, and Interview document verification.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Resize RBI Grade B Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare Portrait Photo (Step 1):</strong> Upload your passport photo,
            align your face inside the locked <code>200 × 230 px</code> guide, keep Target
            Size around <strong>35 KB</strong> inside 20–50 KB, and click{" "}
            <em>Download RBI Grade B Photo JPG</em>.
          </li>
          <li>
            <strong>Prepare Signature (Step 2):</strong> Take a straight, glare-free top-down
            photo of your black-ink white-paper signature, tap <em>Brighten White Paper</em>{" "}
            if indoor light dimmed the paper, crop tightly inside <code>140 × 60 px</code>,
            confirm <strong>10–20 KB</strong>, and click{" "}
            <em>Download RBI Grade B Signature JPG</em>.
          </li>
          <li>
            <strong>Additional Grade B Uploads:</strong> If your active RBI Grade B cycle
            also requests Left Thumb Impression (<code>240 × 240 px</code>, 20–50 KB) and
            Handwritten Declaration (50–100 KB English in black ink), use our dedicated
            3-file IBPS &amp; SBI resizer linked below.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons RBI Grade B Applications Reject Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Signature written in CAPITAL / BLOCK letters:</strong> Even sharp
            140 × 60 px black-on-white scans fail verification when letters are written in
            all-caps block script.
          </li>
          <li>
            <strong>Files exceeding 50 KB (photo) or 20 KB (signature):</strong> Raw phone
            camera photos sit in megabytes and trigger immediate portal upload errors on{" "}
            <code>rbi.org.in</code>.
          </li>
          <li>
            <strong>Mismatched aspect ratios or blurred crops:</strong> Cropping without
            locked proportions stretches facial geometry or clips signature loops.
          </li>
          <li>
            <strong>PNG/WebP screenshots or lined paper:</strong> Export genuine binary JPGs
            on plain unruled white paper before starting your Grade B submission.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Pre-Submission Audit for General, DEPR &amp; DSIM Applicants
        </h3>
        <p>
          Whether you are applying for Grade &lsquo;B&rsquo; (DR) General, DEPR, or DSIM on{" "}
          <code>rbi.org.in</code>, run a quick check before clicking final submit. Confirm
          the top readiness tracker reads <strong>2/2 Ready</strong>, and open both{" "}
          <code>rbi-grade-b-photo-200x230.jpg</code> (20–50 KB at 200 × 230 px) and{" "}
          <code>rbi-grade-b-signature-140x60.jpg</code> (10–20 KB at 140 × 60 px) inside
          your phone gallery or laptop folder to verify crisp edges, clean white paper
          contrast, zero ruled lines, and zero pixel blur. Keep your webcam or mobile QR
          camera ready in even daylight so your live capture matches your uploaded portrait,
          and always double-check the active notification PDF for any cycle updates. Save a
          backup copy alongside your registration password so your files stay handy for
          Phase I, Phase II, and Interview calls. Every crop, brightness fix, and exact-KB
          compression executes 100% locally inside your browser with zero server uploads,
          keeping your personal files strictly on your own device.
        </p>
      </ExamToolSections>
    </div>
  );
}
