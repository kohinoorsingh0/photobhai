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
      Loading REET photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "REET Photo & Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your REET photo and signature to the official size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/reet-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["reet-photo"];
const sigPreset = EXAM_PRESETS["reet-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-reet-photo",
    stepNumber: 1,
    title: "REET Passport Photo",
    subtitle: "3.5 × 4.5 cm (350×450 px) · 20–50 / 100 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your REET Passport Photo",
    downloadFilename: "reet-photo-350x450.jpg",
    pixelOptions: [
      { label: "350 × 450 px (Standard 3.5×4.5 cm)", widthPx: 350, heightPx: 450 },
      { label: "270 × 350 px (Compact 3.5×4.5 cm)", widthPx: 270, heightPx: 350 },
      { label: "413 × 531 px (300 DPI Print)", widthPx: 413, heightPx: 531 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-reet-signature",
    stepNumber: 2,
    title: "REET Signature",
    subtitle: "3.5 × 1.5 cm (280×120 px) · 20–50 KB JPG",
    preset: sigPreset,
    uploadTitle: "Upload your REET Signature",
    downloadFilename: "reet-signature-280x120.jpg",
    pixelOptions: [
      { label: "280 × 120 px (Standard 3.5×1.5 cm)", widthPx: 280, heightPx: 120 },
      { label: "350 × 150 px (Crisp 3.5×1.5 cm)", widthPx: 350, heightPx: 150 },
      { label: "140 × 60 px (Compact)", widthPx: 140, heightPx: 60 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Teaching", path: "/#teaching" },
  { name: "REET Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent passport photo in Step 1",
    text: "Use a recent color portrait taken against a white or light background, center your face inside the locked 3.5 × 4.5 cm frame (350×450 px default), and keep Target Size inside 20–50 KB (or 50–100 KB if specified in your cycle).",
  },
  {
    name: "Download your REET photo JPG",
    text: "Verify the output badge reads 350×450 px and strictly meets your target KB range, then click Download REET Passport Photo JPG.",
  },
  {
    name: "Upload your running-hand signature in Step 2",
    text: "Sign clearly on unruled white paper with black or dark blue ink (no CAPITAL letters), crop tightly inside 280×120 px (3.5 × 1.5 cm), tap Brighten White Paper if indoor shadows darken the paper, and verify 20–50 KB.",
  },
  {
    name: "Download your signature JPG and upload both on the RBSE REET portal",
    text: "Confirm the readiness tracker displays 2/2 Ready, download your signature JPG, and upload both files cleanly on rajeduboard.rajasthan.gov.in.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai REET Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, brightness adjustment, and exact-KB JPEG compression runs strictly inside your own browser memory. Your files never leave your device.",
  },
  {
    question: "What are the official REET photo and signature sizes?",
    answer:
      "RBSE REET notifications on rajeduboard.rajasthan.gov.in require JPG/JPEG files: Passport Photo at ~3.5 cm × 4.5 cm (350×450 px) in 20–50 KB (up to 100 KB on select cycles) on a white or light background, and Signature at ~3.5 cm × 1.5 cm (280×120 px) in 20–50 KB (10–50 KB accepted on some portals) written on white paper in black or dark blue ink.",
  },
  {
    question: "Are the photo and signature specifications different for REET Level 1 and Level 2?",
    answer:
      "No. Board of Secondary Education, Rajasthan (BSER / RBSE) uses the exact same photograph and signature dimensions, KB range, and JPG format rules whether you apply for REET Level 1 (Classes I–V), Level 2 (Classes VI–VIII), or both levels together.",
  },
  {
    question: "Why might my REET photo or signature be rejected?",
    answer:
      "Common causes include files outside the 20–50 KB / 100 KB limits, signatures written in ALL CAPITAL letters, shadowed or colored photo backgrounds, caps or dark sunglasses, and PNG/WebP screenshots renamed to JPG.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "RBSE / BSER REET (Level 1 & Level 2) — rajeduboard.rajasthan.gov.in / Rajasthan SSO",
  },
  {
    label: "Level 1 vs Level 2",
    value: "Identical upload dimensions and KB limits for Level 1, Level 2, or both levels",
  },
  {
    label: "Photograph Format & Size",
    value: "JPG / JPEG · 20 KB to 50 KB standard (up to 100 KB on select cycles) · 3.5 × 4.5 cm",
  },
  {
    label: "Photograph Background",
    value: "Plain white or light-colored background; recent front-facing color portrait (last 6 months)",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG · 20 KB to 50 KB (10–50 KB accepted in select notices) · 3.5 × 1.5 cm",
  },
  {
    label: "Signature Ink & Rules",
    value: "Black or dark blue ink on plain unruled white paper; running handwriting (no caps)",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "CTET Photo & Signature Resizer",
    href: "/ctet-photo-signature-resizer",
    description: "Resize CBSE CTET Paper I & II photo (10–100 KB) & signature (3–30 KB) JPG.",
  },
  {
    title: "Rajasthan Police Photo & Signature Resizer",
    href: "/rajasthan-police-photo-signature-resizer",
    description: "Format Rajasthan Police Constable photo & signature files for SSO portal.",
  },
  {
    title: "RSSB CET Photo & Signature Resizer",
    href: "/rssb-cet-photo-signature-resizer",
    description: "Prepare Rajasthan RSSB / RSMSSB CET photo and signature to official KB limits.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or scan cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function ReetPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        REET Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your RBSE REET Level 1 &amp; Level 2 passport photo (3.5×4.5 cm, 20–50 / 100 KB)
        and signature (3.5×1.5 cm, 20–50 KB) JPG files directly inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize REET Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your RBSE REET Level 1 and Level 2 photograph and signature JPG files to official portal specifications."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with Rajasthan Board / REET. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="REET Photo & Signature Rules (Level 1 & Level 2), Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Teaching candidates applying for the{" "}
          <strong>
            Rajasthan Eligibility Examination for Teachers (REET — Level 1 for Primary Classes
            I–V and Level 2 for Upper Primary Classes VI–VIII)
          </strong>{" "}
          conducted by the Board of Secondary Education, Rajasthan (BSER / RBSE) via{" "}
          <a
            href="https://rajeduboard.rajasthan.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            rajeduboard.rajasthan.gov.in
          </a>{" "}
          and the Rajasthan SSO portal must upload properly formatted passport photo and
          signature files. Before fee confirmation and admit card generation, the REET upload
          engine checks every image for genuine JPG/JPEG formatting, locked aspect ratios, and
          exact kilobyte ranges.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official REET Photograph Rules (3.5 × 4.5 cm, 20–50 KB / Up to 100 KB)
        </h3>
        <p>
          Per RBSE REET application guidelines, your uploaded photograph must be a recent color
          passport-style portrait taken within the last six months, matching{" "}
          <strong>3.5 cm × 4.5 cm</strong> proportions (default{" "}
          <strong>350 × 450 pixels</strong>) and saved as a <strong>JPG/JPEG</strong> file.
          Classic RBSE REET bulletins enforce <strong>20 KB to 50 KB</strong>, while certain
          cycles and integrated Rajasthan SSO portals permit up to{" "}
          <strong>100 KB</strong> (or <strong>50–100 KB</strong> in select notices). Targeting
          around <strong>40 KB</strong> satisfies standard 20–50 KB and 20–100 KB checks at once,
          and you can slide Target Size up to 60–80 KB if your cycle specifies a 50 KB floor.
        </p>
        <p>
          Always click your photo against a plain white or light-colored background with even
          front lighting. Look straight into the camera with a neutral expression so your face
          fills roughly 70–80% of the frame with both ears clearly visible. Caps, hats, and dark
          sunglasses are strictly disallowed (religious headwear is allowed only if it leaves your
          full face visible), and only add a name-and-date strip if explicitly requested in your
          active REET notification PDF.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official REET Signature Rules (3.5 × 1.5 cm, 20–50 KB)
        </h3>
        <p>
          Your REET signature must be written by you personally on clean, unruled white paper
          using a <strong>black or dark blue ink pen</strong>, photographed flat under bright
          light, and exported as a true <strong>JPG/JPEG</strong> matching{" "}
          <strong>3.5 cm × 1.5 cm</strong> (default <strong>280 × 120 pixels</strong>) inside{" "}
          <strong>20 KB to 50 KB</strong> (some portal cycles accept down to 10 KB, so targeting{" "}
          <strong>30 KB</strong> clears both ranges). Always sign in your normal running
          handwriting—RBSE rejects signatures written in <strong>ALL CAPITAL / BLOCK letters</strong>{" "}
          or copied from digital whiteboards. Keep this exact signature consistent across your
          REET application, OMR attendance sheet, and Mains / document verification.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. REET Level 1 vs Level 2: Are Specs Different?
        </h3>
        <p>
          Applicants registering for both Primary (Level 1) and Upper Primary (Level 2) do not
          need separate image sizes. RBSE uses the exact same <code>3.5 × 4.5 cm</code>{" "}
          photograph and <code>3.5 × 1.5 cm</code> signature parameters across Level 1, Level 2,
          and combined Level 1 &amp; 2 applications. If your cycle also asks for supporting
          certificate scans such as Class 10 marksheet or category proof, those are normally
          uploaded separately in PDF or JPG within 50–300 KB.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Step-by-Step: Resize REET Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Resize Photograph (Step 1):</strong> Upload your portrait photo, align your
            head inside the locked <code>350 × 450 px</code> guide, set Target Size to{" "}
            <strong>40 KB</strong> (or 60–75 KB if your active notice sets a 50 KB minimum), and
            click <em>Download REET Passport Photo JPG</em>.
          </li>
          <li>
            <strong>Resize Signature (Step 2):</strong> Upload a clear top-down capture of your
            black or dark-blue ink signature on plain white paper, tap{" "}
            <em>Brighten White Paper</em> if shadows dimmed the paper, crop tightly inside{" "}
            <code>280 × 120 px</code>, verify <strong>20–50 KB</strong>, and click{" "}
            <em>Download REET Signature JPG</em>.
          </li>
          <li>
            <strong>Check Tracker &amp; Upload:</strong> Confirm the readiness bar displays{" "}
            <strong>2/2 Ready</strong> before uploading both JPG files onto the RBSE REET portal.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Common Reasons REET Forms Reject Photo &amp; Signature Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>File size outside 20–50 KB / 100 KB bounds:</strong> Raw smartphone photos
            exceed megabytes, while tiny thumbnail downloads drop under 20 KB and trigger instant
            server rejection.
          </li>
          <li>
            <strong>Signature in CAPITAL letters or on lined paper:</strong> All-caps block
            signatures or ruled notebook lines fail scrutiny during form verification.
          </li>
          <li>
            <strong>Grey paper shadows or excessive empty borders:</strong> Leaving large white
            margins shrinks your signature inside the preview box and blurs the ink strokes.
          </li>
          <li>
            <strong>PNG/WebP screenshots or swapped slots:</strong> Renaming a screenshot to{" "}
            <code>.jpg</code> or uploading the photo in the signature slot causes rejection.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          6. Pre-Submission Check on rajeduboard.rajasthan.gov.in
        </h3>
        <p>
          Before paying your REET examination fee, inspect both downloaded files—
          <code>reet-photo-350x450.jpg</code> and <code>reet-signature-280x120.jpg</code>—in
          your folder and check the live preview screen inside the RBSE application portal. Verify
          that neither image is rotated sideways, cropped across the forehead, or illegible, and
          always double-check the active REET notification PDF for any cycle-specific changes
          such as live webcam capture or date stamps. All cropping, whitening, and exact-KB
          compression execute 100% locally in your browser with zero server uploads.
        </p>
      </ExamToolSections>
    </div>
  );
}
