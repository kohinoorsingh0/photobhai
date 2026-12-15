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
      Loading CUET UG photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "CUET UG Photo & Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your CUET UG photo and signature to the official size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/cuet-ug-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["cuet-ug-photo"];
const sigPreset = EXAM_PRESETS["cuet-ug-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-cuet-ug-photo",
    stepNumber: 1,
    title: "CUET UG Photograph",
    subtitle: "350 × 450 px (or 200×230 px) · 10–200 KB JPG (white background)",
    preset: photoPreset,
    uploadTitle: "Upload your CUET UG Passport Photo",
    downloadFilename: "cuet-ug-photo-350x450.jpg",
    pixelOptions: [
      { label: "350 × 450 px (3.5×4.5 cm Standard)", widthPx: 350, heightPx: 450 },
      { label: "200 × 230 px (Compact NTA Preset)", widthPx: 200, heightPx: 230 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-cuet-ug-signature",
    stepNumber: 2,
    title: "CUET UG Signature",
    subtitle: "350 × 150 px (or 140×60 px) · 10–50 KB JPG (25 KB clears 4–30 KB too)",
    preset: sigPreset,
    uploadTitle: "Upload your CUET UG Signature",
    downloadFilename: "cuet-ug-signature-350x150.jpg",
    pixelOptions: [
      { label: "350 × 150 px (3.5×1.5 cm Standard)", widthPx: 350, heightPx: 150 },
      { label: "140 × 60 px (Compact NTA Box)", widthPx: 140, heightPx: 60 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Entrance", path: "/#entrance" },
  { name: "CUET UG Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your CUET UG passport photograph in Step 1",
    text: "Upload a recent color or crisp portrait against a plain white or light background showing 80% of your face (without a mask) and both ears visible. Align cleanly inside 350×450 px and keep Target Size around 50 KB inside 10–200 KB.",
  },
  {
    name: "Download your CUET UG photo JPG",
    text: "Check that the output badge confirms 350×450 px inside 10–200 KB JPG, then click Download CUET UG Photograph JPG.",
  },
  {
    name: "Upload your running-hand signature in Step 2",
    text: "Sign clearly using black or blue ink on plain white paper (no BLOCK/CAPITAL letters), crop tightly inside 350×150 px, brighten paper if dim, and verify Target Size at 25 KB inside 10–50 KB.",
  },
  {
    name: "Download your signature JPG and complete Live Photo Capture on cuet.nta.nic.in",
    text: "Confirm File Readiness Tracker displays 2/2 Ready, download your signature JPG, upload both files on cuet.nta.nic.in, and perform the live webcam snapshot carefully (it cannot be edited once captured).",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai CUET UG Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, paper brighten adjustment, and exact-KB JPEG compression runs strictly inside your browser memory. Your documents never touch any server.",
  },
  {
    question: "What are the official CUET UG photo and signature sizes?",
    answer:
      "According to the NTA CUET (UG) Information Bulletin on cuet.nta.nic.in: Photograph must be JPG/JPEG between 10 KB and 200 KB on a white or light background with 80% face and both ears visible without a mask; Signature must be JPG/JPEG between 10 KB and 50 KB (4–30 KB on legacy editions) in black or blue ink on plain white paper.",
  },
  {
    question: "Does CUET UG require uploading a photo or live webcam capture?",
    answer:
      "Both. Alongside uploading your scanned passport photo (10–200 KB JPG), cuet.nta.nic.in requires capturing a live photograph directly via computer webcam or device camera during form submission. Remember that the live webcam photo cannot be manually edited after capture.",
  },
  {
    question: "Why might my CUET UG photo or signature be rejected?",
    answer:
      "Common rejection reasons include CUET signatures over 50 KB (which fails the stricter 10–50 KB cap even though JEE/NEET allow 100 KB), signatures written in BLOCK CAPITAL letters, photos covering less than 80% face or hiding ears, goggles/caps, heavy shadows, and non-JPG screenshots.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "NTA CUET (UG) — Central & State University Admissions (cuet.nta.nic.in)",
  },
  {
    label: "Photo Capture Mode",
    value: "File Upload (10–200 KB JPG) + Mandatory Non-Editable Live Webcam Capture on portal",
  },
  {
    label: "Photograph Format & Size",
    value: "JPG / JPEG · 10–200 KB · Standard passport layout (350×450 px / 200×230 px)",
  },
  {
    label: "Background & Face Standard",
    value: "White or plain light background (color or B&W); 80% face visibility with ears clear & zero mask/goggles",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG · 10–50 KB current bulletin (4–30 KB legacy; 25 KB clears both) · 350×150 px / 140×60 px",
  },
  {
    label: "Other Portal Docs (If Applicable)",
    value: "PwD / UDID Certificate: 50–300 KB PDF · Non-Aadhaar/DigiLocker ID Proof: 10–200 KB JPG",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "JEE Main Photo & Signature Resizer",
    href: "/jee-main-photo-signature-resizer",
    description: "Resize NTA JEE Main photo (10–200 KB) & signature (10–100 / 10–50 KB) JPGs.",
  },
  {
    title: "NEET Photo & Signature Resizer",
    href: "/neet-photo-signature-resizer",
    description: "Prepare NTA NEET UG passport photo, 4×6 postcard photo, signature & hand impressions.",
  },
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Create white-background 35×45 mm passport photos and 8-photo 4×6 print sheets.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Shrink any photo or signature cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function CuetUgPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        CUET UG Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your NTA CUET (UG) passport photograph (10–200 KB JPG) and signature (10–50 KB JPG)
        cleanly to exact Information Bulletin limits inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize CUET UG Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize NTA CUET (UG) passport photograph to 10–200 KB and signature to 10–50 KB JPG locally."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with NTA / CUET. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="NTA CUET (UG) Photo, Signature & Live Capture Rules & Rejection Fixes"
      >
        <p>
          Class 12 students and applicants applying through the National Testing Agency portal{" "}
          <a
            href="https://cuet.nta.nic.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            cuet.nta.nic.in
          </a>{" "}
          for Common University Entrance Test (<strong>CUET UG</strong>) admissions must pay close
          attention to CUET-specific upload thresholds. While CUET UG shares the{" "}
          <strong>10–200 KB</strong> photograph rule with other NTA tests, its signature limit is
          tighter—<strong>10–50 KB</strong> (versus up to 100 KB on JEE Main or NEET)—and its live
          webcam capture cannot be manually retouched after being snapped.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official CUET UG Photograph Rules (10–200 KB JPG, 80% Face + Live Snapshot)
        </h3>
        <p>
          Per the NTA CUET (UG) Information Bulletin, upload a recent passport-size photograph
          (color or clear black-and-white accepted, though fresh color portraits are universally
          recommended) saved strictly in <strong>JPG/JPEG</strong> format between{" "}
          <strong>10 KB and 200 KB</strong>. Step 1 defaults to <strong>350 × 450 px</strong>{" "}
          (matching standard 3.5 × 4.5 cm aspect ratio, with a compact <code>200 × 230 px</code>{" "}
          option in the dropdown) targeting <strong>50 KB</strong> so facial features remain razor
          sharp inside 10–200 KB.
        </p>
        <p>
          Stand in front of a <strong>white or plain light-colored background</strong> without a
          mask, cap, or tinted goggles so <strong>80% of your face</strong> and{" "}
          <strong>both ears</strong> are clearly visible. When completing registration on{" "}
          <code>cuet.nta.nic.in</code>, the form also requires a mandatory{" "}
          <strong>Live Photograph Capture</strong> via computer webcam or device camera: once
          taken, this live snapshot cannot be cropped or edited manually, so sit under even front
          daylight against a clean wall before clicking capture.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official CUET UG Signature &amp; Supporting Document Rules (10–50 KB JPG)
        </h3>
        <p>
          Write your signature naturally in running handwriting using a{" "}
          <strong>black or blue ink pen</strong> on unruled white paper, shoot it flat from above
          without smartphone flash glare or edge shadows, and export as a genuine{" "}
          <strong>JPG/JPEG</strong> strictly inside <strong>10 KB to 50 KB</strong> (note that
          legacy CUET bulletins accepted 4–30 KB, so Step 2 targets <strong>25 KB</strong> inside{" "}
          <code>350 × 150 px</code> or compact <code>140 × 60 px</code> to clear both ranges
          effortlessly). Signatures printed in <strong>BLOCK / ALL CAPITAL letters</strong> or
          copied digitally are invalid and risk rejection during university counselling. Candidates
          applying without Aadhaar/DigiLocker verification may also upload a 10–200 KB JPG ID
          proof, and PwD applicants prepare a 50–300 KB PDF UDID certificate.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Resize CUET UG Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare Passport Photo (Step 1):</strong> Upload your white or light-wall
            portrait, align your face and ears cleanly inside the framing guide at{" "}
            <code>350 × 450 px</code> (or switch to <code>200 × 230 px</code> if prompted), keep
            Target Size at <strong>50 KB</strong> inside 10–200 KB, and click{" "}
            <em>Download CUET UG Photograph JPG</em>.
          </li>
          <li>
            <strong>Prepare Signature (Step 2):</strong> Upload your overhead ink-on-white-paper
            signature, tap <em>Brighten White Paper</em> if indoor desk lighting looks dim or gray,
            trim excess empty margins inside <code>350 × 150 px</code>, verify Target Size sits
            around <strong>25 KB</strong> (clears 10–50 KB and 4–30 KB), and download the JPG.
          </li>
          <li>
            <strong>Verify Tracker &amp; Complete Portal Submission:</strong> Confirm{" "}
            <strong>2/2 Ready</strong>, inspect both downloaded files clearly on your screen,
            upload them on <code>cuet.nta.nic.in</code>, take a well-lit live webcam photo without
            obstructions, and double-check your application summary before fee payment.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons CUET UG Uploads Are Rejected or Trigger Correction Prompts
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Uploading a signature larger than 50 KB:</strong> Compressing to 60–90 KB works
            on JEE Main or NEET UG forms, yet exceeds CUET UG&apos;s stricter 50 KB signature cap
            immediately upon upload.
          </li>
          <li>
            <strong>Signature written in BLOCK / CAPITAL letters:</strong> Writing your full name in
            printed uppercase letters or signing on lined notebook sheets leads to admit-card and
            university counselling discrepancies.
          </li>
          <li>
            <strong>Unclear webcam live photo or hidden ears/face:</strong> Wearing glasses with
            lens flash reflections, dark hoodies, caps, or poorly lit backgrounds fails NTA facial
            matching against your passport portrait.
          </li>
          <li>
            <strong>PNG, WebP, or HEIC screenshots:</strong> Always export genuine binary{" "}
            <code>.jpg</code> files rather than renaming phone screenshots.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. University Counselling &amp; Admit Card Readiness Tip
        </h3>
        <p>
          Keep spare printed passport copies and saved digital backups of{" "}
          <code>cuet-ug-photo-350x450.jpg</code> and <code>cuet-ug-signature-350x150.jpg</code>{" "}
          after registering: Delhi University CSAS, BHU, and participating central/state
          universities cross-check the exact uploaded photograph during physical document
          verification and classroom attendance. Every crop and exact-KB compression on PhotoBhai
          stays 100% inside your own browser memory with zero external server uploads.
        </p>
      </ExamToolSections>
    </div>
  );
}
