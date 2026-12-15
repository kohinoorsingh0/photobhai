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
      Loading JEE Main photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "JEE Main Photo & Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your JEE Main photo and signature to the official size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/jee-main-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["jee-main-photo"];
const sigPreset = EXAM_PRESETS["jee-main-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-jee-main-photo",
    stepNumber: 1,
    title: "JEE Main Photograph",
    subtitle: "413 × 531 px (3.5×4.5 cm) · 10–200 KB JPG (white background)",
    preset: photoPreset,
    uploadTitle: "Upload your JEE Main Passport Photo",
    downloadFilename: "jee-main-photo-413x531.jpg",
    pixelOptions: [
      { label: "413 × 531 px (3.5×4.5 cm @ 300 DPI)", widthPx: 413, heightPx: 531 },
      { label: "350 × 450 px (3.5×4.5 cm Compact)", widthPx: 350, heightPx: 450 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-jee-main-signature",
    stepNumber: 2,
    title: "JEE Main Signature",
    subtitle: "350 × 150 px (3.5×1.5 cm) · 10–100 KB JPG (25 KB clears all cycles)",
    preset: sigPreset,
    uploadTitle: "Upload your JEE Main Signature",
    downloadFilename: "jee-main-signature-350x150.jpg",
    pixelOptions: [
      { label: "350 × 150 px (3.5×1.5 cm Standard)", widthPx: 350, heightPx: 150 },
      { label: "420 × 180 px (3.5×1.5 cm Sharp)", widthPx: 420, heightPx: 180 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Entrance", path: "/#entrance" },
  { name: "JEE Main Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your JEE Main passport photo in Step 1",
    text: "Use a recent color passport photograph against a plain white background showing 80% of your face clearly (without a mask) with both ears visible. Align inside 413×531 px and keep Target Size at 65 KB inside 10–200 KB.",
  },
  {
    name: "Download your JEE Main photo JPG",
    text: "Verify the output badge shows 413×531 px inside 10–200 KB JPG, then click Download JEE Main Photograph JPG.",
  },
  {
    name: "Upload your running-hand signature in Step 2",
    text: "Sign clearly using black or dark blue ink on plain white paper (no CAPITAL letters), crop tightly inside 350×150 px, tap Brighten White Paper if shaded, and keep Target Size at 25 KB (clears 10–100 KB, 10–50 KB, and 4–30 KB).",
  },
  {
    name: "Download your signature JPG and finish Live Capture on jeemain.nta.nic.in",
    text: "Confirm File Readiness Tracker displays 2/2 Ready, download your signature JPG, upload both files in your NTA JEE Main application, and complete webcam Live Photo Capture.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai JEE Main Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, white-paper brighten adjustment, and JPEG compression executes completely inside your web browser memory. Nothing is sent to a server.",
  },
  {
    question: "What are the official JEE Main photo and signature sizes?",
    answer:
      "Per the NTA JEE Main Information Bulletin on jeemain.nta.nic.in: Passport Photograph must be JPG/JPEG between 10 KB and 200 KB (select sessions up to 300 KB) at 3.5×4.5 cm on a plain white background with 80% face and ears visible; Signature must be JPG/JPEG between 10 KB and 100 KB (legacy/strict checks 4–30 KB or 10–50 KB) on plain white paper.",
  },
  {
    question: "Does JEE Main require uploading a photo or live webcam capture?",
    answer:
      "Both. JEE Main candidates upload a scanned recent passport color photograph (10–200 KB JPG) during form submission AND complete NTA's integrated Live Photograph Capture via webcam or smartphone camera so identity can be cross-verified against Aadhaar/ID and the uploaded photo.",
  },
  {
    question: "Why might my JEE Main photo or signature be rejected?",
    answer:
      "Common rejection causes include masks or obscured ears covering over 20% of the frame, tinted sunglasses, Polaroid or AI-generated photos, non-white studio backdrops, files outside 10–200 KB (photo) or 10–100 KB (signature), signatures in ALL CAPITAL letters, and non-JPG screenshots.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "NTA JEE Main (B.E./B.Tech, B.Arch, B.Planning) — jeemain.nta.nic.in",
  },
  {
    label: "Photo Mode & Live Capture",
    value: "File Upload (JPG 10–200 KB) + Integrated Webcam / Smartphone Live Photo Capture on portal",
  },
  {
    label: "Photograph Format & Size",
    value: "JPG / JPEG · 10–200 KB (up to 300 KB in select sessions; 65 KB clears all) · 3.5×4.5 cm (413×531 px)",
  },
  {
    label: "Background & Face Rules",
    value: "Plain white background; recent color photo with 80% face & both ears visible (without mask, no Polaroid/AI)",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG · 10–100 KB (25 KB clears 10–100 KB, 10–50 KB & 4–30 KB) · 3.5×1.5 cm (350×150 px)",
  },
  {
    label: "Signature Ink & Naming Rule",
    value: "Black or dark blue pen on plain white paper (running hand, no CAPITAL letters); save cleanly as JPG",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "NEET Photo & Signature Resizer",
    href: "/neet-photo-signature-resizer",
    description: "Prepare NTA NEET UG passport photo, postcard 4×6 photo, signature & hand impressions.",
  },
  {
    title: "CUET UG Photo & Signature Resizer",
    href: "/cuet-ug-photo-signature-resizer",
    description: "Resize NTA CUET UG photograph and signature scans cleanly in your browser.",
  },
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Build white-background 35×45 mm passport photos and 8-photo 4×6 admit-card print sheets.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any scan or photograph under 20 KB, 50 KB, 100 KB, or 200 KB locally.",
  },
];

export default function JeeMainPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        JEE Main Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your NTA JEE Main passport photograph (413×531 px, 10–200 KB) and signature (350×150
        px, 10–100 KB) JPG files to official bulletin limits directly inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize JEE Main Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your NTA JEE Main passport photograph to 10–200 KB and signature to 10–100 KB JPG online."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with NTA / JEE. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="NTA JEE Main Photo, Signature & Live Capture Rules & Rejection Fixes"
      >
        <p>
          Students registering for <strong>JEE Main</strong> (Paper 1 B.E./B.Tech, Paper 2A B.Arch,
          and Paper 2B B.Planning) on the National Testing Agency portal{" "}
          <a
            href="https://jeemain.nta.nic.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            jeemain.nta.nic.in
          </a>{" "}
          must follow session-specific Information Bulletin limits for both file uploads and live
          facial matching. Unlike NEET UG, JEE Main does not ask for thumb/finger impressions or a
          separate 4×6 postcard upload—instead, NTA pairs a clean white-background passport photo
          and signature with integrated Live Photograph Capture on the registration screen.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official NTA JEE Main Photograph Rules (10–200 KB JPG, 80% Face Visible)
        </h3>
        <p>
          According to the official NTA JEE Main Information Bulletin, upload a recent color
          passport photograph (<strong>3.5 × 4.5 cm</strong>, default <strong>413 × 531 px</strong>{" "}
          @ 300 DPI) strictly in <strong>JPG/JPEG</strong> format between{" "}
          <strong>10 KB and 200 KB</strong> (select NTA circulars accept up to 300 KB, so Step 1
          defaults to <strong>65 KB</strong> for crisp facial detail well inside 10–200 KB). Use a{" "}
          <strong>plain white background</strong> with natural lighting and ensure{" "}
          <strong>80% of your face</strong>—without a mask, scarf, or cap—is clearly centered with{" "}
          <strong>both ears visible</strong>.
        </p>
        <p>
          Spectacles are allowed only if you wear them regularly, provided there is zero lens flash
          glare hiding your eyes. NTA explicitly rejects Polaroid prints, heavily filtered mobile
          selfies, and computer-generated or AI-edited portraits. Notice also that JEE Main features{" "}
          <strong>Live Photograph Capture</strong> via computer webcam or smartphone QR/front camera
          during form entry: sit facing bright front light against a light wall so your live webcam
          image matches your uploaded passport photograph cleanly.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official JEE Main Signature Specifications (10–100 KB JPG)
        </h3>
        <p>
          Sign cleanly in running handwriting on a blank, unruled white sheet using a{" "}
          <strong>black or dark blue ink pen</strong>, photograph directly from overhead without
          flash glare or edge shadows, and export as a genuine <strong>JPG/JPEG</strong> matching
          roughly <strong>3.5 × 1.5 cm</strong> (default <strong>350 × 150 px</strong>). Current
          NTA JEE Main Information Bulletins specify <strong>10 KB to 100 KB</strong> for
          signatures, whereas stricter portal checks and earlier cycles validated 10–50 KB or 4–30
          KB. Setting Step 2 Target Size to <strong>25 KB</strong> clears 10–100 KB, 10–50 KB, and
          4–30 KB simultaneously. Never sign in all-capital block letters, draw decorative borders,
          or crop halfway through your loops.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Resize JEE Main Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Resize Passport Photo (Step 1):</strong> Upload your white-background portrait,
            align your eyes and ears neatly inside the face guide at <code>413 × 531 px</code> so
            shoulders remain balanced without clipping, keep Target Size at <strong>65 KB</strong>{" "}
            (clears 10–200 KB and 10–300 KB cleanly), and click{" "}
            <em>Download JEE Main Photograph JPG</em>.
          </li>
          <li>
            <strong>Resize Signature (Step 2):</strong> Upload your black or dark-blue ink signature
            scan, tap <em>Brighten White Paper</em> if phone lighting looks grayish or uneven, crop
            snugly inside <code>350 × 150 px</code>, confirm Target Size at{" "}
            <strong>25 KB</strong>, and download the signature JPG.
          </li>
          <li>
            <strong>Verify Tracker &amp; Submit on NTA Portal:</strong> Confirm{" "}
            <strong>2/2 Ready</strong>, inspect both downloaded files clearly on your device
            (classic NTA naming instructions recommend simple names such as{" "}
            <code>Photograph.jpg</code> and <code>Signature.jpg</code>), upload them on{" "}
            <code>jeemain.nta.nic.in</code>, and finish webcam facial capture.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons JEE Main Applications Get Rejected or Hold Correction Notices
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Hidden ears, glasses glare, or low face coverage:</strong> Failing the 80% face
            and visible-ears standard or wearing tinted sunglasses causes NTA discrepancy alerts
            before admit card release and blocks entry verification.
          </li>
          <li>
            <strong>Polaroid scans, AI filters, or dark backgrounds:</strong> Any patterned wall,
            vintage filter, or digitally swapped studio suit may be flagged against live webcam
            verification on the portal.
          </li>
          <li>
            <strong>Signature in ALL CAPITAL letters or blurry ink:</strong> Signing in block
            capitals, photographing angled desk shadows, or cropping too loosely over 100 KB fails
            scrutiny and risks correction window delays.
          </li>
          <li>
            <strong>Unsupported PNG, WebP, or HEIC formats:</strong> Smartphone screenshots renamed
            to <code>.jpg</code> fail portal MIME checks—always export genuine JPEG files.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Exam Center &amp; JoSAA Counselling Copy Reminder
        </h3>
        <p>
          Keep at least 8–10 printed passport copies and digital backups of{" "}
          <code>jee-main-photo-413x531.jpg</code> saved safely after Session 1 registration: you
          must paste the exact same photograph on your NTA attendance sheet at the exam hall, carry
          extra prints during both January and April sessions, and reuse the same portrait during
          JEE Advanced and JoSAA/CSAB seat-allocation verification. Before paying fees, inspect the
          application confirmation preview carefully. Every crop and exact-KB compression on
          PhotoBhai runs 100% inside your own browser memory with zero server uploads.
        </p>
      </ExamToolSections>
    </div>
  );
}
