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
      Loading Indian Navy SSR/MR photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "Indian Navy SSR/MR Photo & Signature Resizer";
const PAGE_DESCRIPTION =
  "Resize your Indian Navy SSR and MR photo and signature to the size online for free. Check KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/navy-ssr-mr-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["navy-ssr-mr-photo"];
const sigPreset = EXAM_PRESETS["navy-ssr-mr-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-navy-ssr-mr-photo",
    stepNumber: 1,
    title: "Indian Navy SSR/MR Photograph",
    subtitle: "350 × 450 px (3.5×4.5 cm) · 10–50 KB JPG (or 30–100 KB)",
    preset: photoPreset,
    uploadTitle: "Upload your Navy SSR/MR Slate Photo",
    downloadFilename: "navy-ssr-mr-photo-350x450.jpg",
    pixelOptions: [
      { label: "350 × 450 px (3.5×4.5 cm Standard)", widthPx: 350, heightPx: 450 },
      { label: "200 × 230 px (Compact Portal Box)", widthPx: 200, heightPx: 230 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-navy-ssr-mr-signature",
    stepNumber: 2,
    title: "Indian Navy SSR/MR Signature",
    subtitle: "350 × 150 px (3.5×1.5 cm) · 10–20 KB JPG (up to 50 KB)",
    preset: sigPreset,
    uploadTitle: "Upload your Navy SSR/MR Signature",
    downloadFilename: "navy-ssr-mr-signature-350x150.jpg",
    pixelOptions: [
      { label: "350 × 150 px (3.5×1.5 cm Standard)", widthPx: 350, heightPx: 150 },
      { label: "140 × 60 px (Compact Portal Box)", widthPx: 140, heightPx: 60 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Defence", path: "/#defence" },
  { name: "Indian Navy SSR/MR Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your Navy SSR or MR black-slate portrait in Step 1",
    text: "Use a recent front-facing color photograph on a plain white or light background holding a black slate at your chest with your Full Name (CAPITAL letters) and Date of Photograph written in white chalk. Align inside 350×450 px without clipping the slate and keep Target Size at 35 KB (clears 10–50 KB and 30–100 KB).",
  },
  {
    name: "Download your Indian Navy SSR/MR photo JPG",
    text: "Verify the output badge reads 350×450 px and fits inside 10–50 KB, then click Download Indian Navy SSR/MR Photograph JPG.",
  },
  {
    name: "Upload your running-hand signature in Step 2",
    text: "Sign clearly on plain unruled white paper with black or dark blue ink (no CAPITAL letters), crop tightly inside 350×150 px, click Brighten White Paper if shaded, and confirm 10–20 KB.",
  },
  {
    name: "Download your signature JPG and finish Live Capture on the portal",
    text: "Verify File Readiness Tracker shows 2/2 Ready, download your signature JPG, upload both files on joinindiannavy.gov.in or agniveernavy.cdac.in, and complete live webcam/QR verification.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai Indian Navy SSR/MR Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, brightness boost, and JPEG compression executes purely inside your own browser memory. Your photo and signature never leave your device.",
  },
  {
    question: "What are the official Indian Navy SSR and MR photo and signature sizes?",
    answer:
      "Indian Navy SSR (Senior Secondary Recruit) and MR (Matric Recruit) share identical upload guidelines on joinindiannavy.gov.in / agniveernavy.cdac.in: Passport Photograph in 10–50 KB JPG (30–100 KB in select intakes; 350×450 px) on a plain white/light background holding a white-chalk black slate, and Signature in 10–20 KB JPG (up to 50 KB in select updates; 350×150 px) in black or dark blue ink on white paper.",
  },
  {
    question: "Does Indian Navy SSR/MR require uploading a photo or live webcam capture?",
    answer:
      "Both. SSR and MR applicants upload their pre-taken black-slate color photograph (JPG, 10–50 KB) during registration AND perform an on-portal Live Photo Capture using a computer webcam or mobile camera/QR prompt so live facial features match the uploaded slate photo.",
  },
  {
    question: "Why might my Indian Navy SSR or MR photo or signature be rejected?",
    answer:
      "Common rejection causes include omitting the physical black chalk slate (or digitally pasting fake slate text), photos over 50 KB or signatures over 20 KB, signing in ALL CAPITAL letters, dim backgrounds or ruled paper lines, caps/tinted glasses, and non-JPG screenshots.",
  },
];

const specRows = [
  {
    label: "Portal & Notification",
    value: "Indian Navy SSR & MR — joinindiannavy.gov.in / agniveernavy.cdac.in",
  },
  {
    label: "SSR Entry Photo & Signature Specs",
    value: "Photo: 10–50 KB JPG (30–100 KB select intakes), 350×450 px · Signature: 10–20 KB JPG (up to 50 KB), 350×150 px",
  },
  {
    label: "MR Entry Photo & Signature Specs",
    value: "Identical to SSR: Photo 10–50 KB JPG (350×450 px) · Signature 10–20 KB JPG (350×150 px)",
  },
  {
    label: "Photo Mode & Live Capture",
    value: "File Upload (Chest Black Slate Portrait) + Live Webcam / Mobile QR Capture on portal",
  },
  {
    label: "Background & Slate Rules",
    value: "Plain white/light background (~80% face framing); black slate at chest with NAME (CAPS) & DOP in white chalk",
  },
  {
    label: "Signature Ink & Paper",
    value: "Black or dark blue pen on plain unruled white paper; running handwriting (no CAPITAL letters)",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "Agniveer Navy Photo & Signature Resizer",
    href: "/agniveer-navy-photo-signature-resizer",
    description: "Dedicated Agniveer Navy portal guide and slate photo resizer tool.",
  },
  {
    title: "Agniveer Army Photo & Signature Resizer",
    href: "/agniveer-army-photo-signature-resizer",
    description: "Resize Indian Army Agniveer photo (5–20 KB) & signature (5–10 KB) JPGs.",
  },
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Create white-background 35×45 mm passport photos and 8-photo 4×6 print sheets.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Shrink any image cleanly under 20 KB, 50 KB, 100 KB, or 200 KB locally.",
  },
];

export default function NavySsrMrPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        Indian Navy SSR/MR Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your Indian Navy SSR and MR black-slate passport photo (350×450 px, 10–50 KB) and
        signature (350×150 px, 10–20 KB) JPG files directly inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize Indian Navy SSR and MR Photo and Signature Online"
        howToDescription="Step-by-step guide to resize Indian Navy SSR and MR slate photograph to 10–50 KB and signature to 10–20 KB JPG online."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with the Indian Navy. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="Indian Navy SSR & MR Photo, Slate, Live Capture & Signature Rules"
      >
        <p>
          Candidates applying for <strong>Indian Navy Senior Secondary Recruit (SSR)</strong> or{" "}
          <strong>Matric Recruit (MR)</strong> entries through{" "}
          <a
            href="https://www.joinindiannavy.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            joinindiannavy.gov.in
          </a>{" "}
          (and C-DAC intake portal <code>agniveernavy.cdac.in</code>) follow{" "}
          <strong>identical digital document specifications for both SSR and MR</strong>. Even though
          educational qualification eligibility differs between 10+2 SSR and Class 10 MR, the
          upload gateway enforces the exact same file sizes, pixel ratios, black chalk slate rule,
          and live facial verification check across both entries.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Indian Navy SSR &amp; MR Photograph Rules (10–50 KB JPG + Black Chalk Slate)
        </h3>
        <p>
          Per official Indian Navy recruitment instructions for SSR and MR, upload a recent
          front-facing passport color photograph measuring <strong>3.5 × 4.5 cm</strong> (default{" "}
          <strong>350 × 450 px</strong>) saved strictly in <strong>JPG/JPEG</strong> format between{" "}
          <strong>10 KB and 50 KB</strong> (select C-DAC entry circulars accept 30–100 KB, so Step
          1 defaults to <strong>35 KB</strong> to clear both ranges without re-compressing). Stand
          squarely against a <strong>plain white or light-colored background</strong>—even where older
          regional centers accepted light blue backgrounds, modern Navy circulars strongly recommend
          a clean white/light backdrop so live face matching passes smoothly. Keep roughly 80% of
          the frame centered on your head and shoulders with both ears visible and no caps or tinted
          sunglasses.
        </p>
        <p>
          Every Navy SSR and MR applicant must hold a{" "}
          <strong>physical black slate horizontally in front of the chest</strong> during the
          photo shoot, with your <strong>Full Name (matching Class 10 certificate, in CAPITAL
          letters)</strong> and the <strong>Date of Photograph (DOP)</strong> written legibly in{" "}
          <strong>white chalk</strong>. Avoid app-generated digital text boxes pasted onto plain
          portraits, as scrutiny rejects fake slates. When completing your form online, the portal
          also runs a <strong>Live Capture</strong> webcam or QR camera snapshot to match your face
          in real time against your uploaded slate photo.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Indian Navy SSR &amp; MR Signature Specifications (10–20 KB JPG)
        </h3>
        <p>
          Your signature must be written with a <strong>black or dark blue ink pen</strong> on clean,
          unruled white paper, photographed flat overhead without glare, and saved as a genuine{" "}
          <strong>JPG/JPEG</strong> file at <strong>3.5 × 1.5 cm</strong> (default{" "}
          <strong>350 × 150 px</strong>, or compact <code>140 × 60 px</code>) strictly between{" "}
          <strong>10 KB and 20 KB</strong> (select updated C-DAC drives expand the cap to 50 KB, so{" "}
          <strong>15 KB</strong> passes every portal screen). Always use your normal running
          handwriting—signatures in <strong>ALL CAPITAL / BLOCK letters</strong> or on lined
          notebook sheets risk admit-card mismatches.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Resize Navy SSR/MR Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Resize Slate Photo (Step 1):</strong> Upload your studio photo holding the black
            chalk slate at chest level, align your face and the full slate text cleanly inside{" "}
            <code>350 × 450 px</code>, keep Target Size at <strong>35 KB</strong> (or adjust within
            10–50 KB / 30–100 KB), and download your JPG.
          </li>
          <li>
            <strong>Resize Signature (Step 2):</strong> Upload your overhead signature scan on white
            paper, click <em>Brighten White Paper</em> if shadows tint the paper gray, crop tightly
            inside <code>350 × 150 px</code>, verify <strong>10–20 KB</strong>, and click download.
          </li>
          <li>
            <strong>Verify Tracker &amp; Complete Portal Upload:</strong> Check that the top tracker
            displays <strong>2/2 Ready</strong>, inspect both previews clearly, upload them on the
            Navy portal alongside your SSR or MR application details, and perform Live Capture in even
            front daylight.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons Navy SSR &amp; MR Uploads Get Rejected
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Missing physical slate or cut-off chalk writing:</strong> Tight chin crops that
            slice off the chest slate or handwritten date cause scrutiny holds.
          </li>
          <li>
            <strong>Signature above 20 KB or photo above 50 KB:</strong> Uncompressed smartphone scans
            exceed strict 10–20 KB signature and 10–50 KB photo caps immediately.
          </li>
          <li>
            <strong>Signatures written in ALL CAPITAL letters or ruled paper backgrounds:</strong>{" "}
            Block-letter signing, skewed mobile photos, and dark shadows around ink fail admit card
            checks.
          </li>
          <li>
            <strong>Uploading PNG, WebP, or HEIC screenshots:</strong> Always upload genuine{" "}
            <code>.jpg</code> exports generated cleanly from Step 1 and Step 2.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Stage II &amp; INS Chilka Document Readiness Tip
        </h3>
        <p>
          Whether applying for Indian Navy SSR or MR—and even if applying for both entries during
          the same intake window—save extra physical copies and backups of{" "}
          <code>navy-ssr-mr-photo-350x450.jpg</code> and{" "}
          <code>navy-ssr-mr-signature-350x150.jpg</code>. Identical photographs are verified during
          Stage II PFT, written examination, and INS Chilka induction. All cropping and exact-KB
          compression inside PhotoBhai runs 100% locally in your browser memory with zero file
          uploads.
        </p>
      </ExamToolSections>
    </div>
  );
}
