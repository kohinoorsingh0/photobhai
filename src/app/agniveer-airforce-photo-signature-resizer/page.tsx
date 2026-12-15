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
      Loading Agniveer Air Force photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "Agniveer Air Force Photo & Signature Resizer";
const PAGE_DESCRIPTION =
  "Resize your Agniveer Air Force photo and signature to the size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/agniveer-airforce-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["agniveer-airforce-photo"];
const sigPreset = EXAM_PRESETS["agniveer-airforce-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-agniveer-airforce-photo",
    stepNumber: 1,
    title: "Agniveer Air Force Photograph",
    subtitle: "413 × 531 px (3.5×4.5 cm) · 100–200 KB JPG (or 10–50 KB)",
    preset: photoPreset,
    uploadTitle: "Upload your Agniveervayu Slate Photo",
    downloadFilename: "agniveer-airforce-photo-413x531.jpg",
    pixelOptions: [
      { label: "413 × 531 px (3.5×4.5 cm @ 300 DPI)", widthPx: 413, heightPx: 531 },
      { label: "350 × 450 px (3.5×4.5 cm Compact)", widthPx: 350, heightPx: 450 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-agniveer-airforce-signature",
    stepNumber: 2,
    title: "Agniveer Air Force Signature",
    subtitle: "420 × 180 px (3.5×1.5 cm) · 80–150 KB JPG (or 10–50 KB)",
    preset: sigPreset,
    uploadTitle: "Upload your Agniveervayu Signature",
    downloadFilename: "agniveer-airforce-signature-420x180.jpg",
    pixelOptions: [
      { label: "420 × 180 px (3.5×1.5 cm Wide)", widthPx: 420, heightPx: 180 },
      { label: "350 × 150 px (3.5×1.5 cm Standard)", widthPx: 350, heightPx: 150 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Defence", path: "/#defence" },
  { name: "Agniveer Air Force Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your chest-slate Agniveervayu portrait photo in Step 1",
    text: "Use a recent front-facing color photograph (within 1 month) against a light blue or plain white background holding a physical black slate in front of your chest with your NAME (CAPITAL letters) and Date of Photograph written in white chalk. Align cleanly inside 413×531 px and keep Target Size at 130 KB for 100–200 KB (or slide to 35 KB for 10–50 KB intakes).",
  },
  {
    name: "Download your Agniveer Air Force photo JPG",
    text: "Check that the badge confirms 413×531 px and sits inside your active C-DAC intake KB range, then click Download Agniveer Air Force Photograph JPG.",
  },
  {
    name: "Upload your running-hand signature in Step 2",
    text: "Sign with black or blue ink on plain unruled white paper (running script, no CAPITAL letters), crop cleanly inside 420×180 px, brighten paper if shaded, and match 80–150 KB (or slide to 30 KB for 10–50 KB cycles).",
  },
  {
    name: "Download your signature JPG and finish webcam verification on agnipathvayu.cdac.in",
    text: "Confirm File Readiness Tracker shows 2/2 Ready, download your signature JPG, upload both files on agnipathvayu.cdac.in, and complete the live webcam face match.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai Agniveer Air Force Photo & Signature Resizer is completely free with unlimited downloads, no watermarks, and no signup required.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. All image cropping, brightness adjustments, and JPEG compression happen 100% locally in your web browser memory. Your photo and signature never leave your device.",
  },
  {
    question: "What are the official Agniveer Air Force photo and signature sizes?",
    answer:
      "Indian Air Force Agniveervayu guidelines on agnipathvayu.cdac.in require JPG/JPEG files: Passport Photograph in 100–200 KB in recent C-DAC intakes (or 10–50 KB in earlier notices) at 3.5×4.5 cm ratio on a light blue or white background holding a black slate with white-chalk Name and DOP; and Candidate Signature in 80–150 KB (or 10–50 KB in earlier cycles) in black/blue ink on plain white paper.",
  },
  {
    question: "Does Agniveer Air Force require uploading a photo or live webcam capture?",
    answer:
      "Both. On agnipathvayu.cdac.in, candidates must upload their recent passport-size color slate photograph AND perform a mandatory real-time Live Image Capture via webcam during registration so the portal matches your live face against the uploaded slate photo.",
  },
  {
    question: "Why might my Agniveer Air Force photo or signature be rejected?",
    answer:
      "Frequent rejection causes include missing a physical black slate held at the chest, digitally typing Name/DOP onto the photo instead of using real white chalk, photos or signatures outside the intake KB range (100–200 KB / 80–150 KB or 10–50 KB), signing in ALL CAPITAL letters, dark backgrounds, or uploading PNG/WebP screenshots.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "Indian Air Force Agniveervayu — agnipathvayu.cdac.in",
  },
  {
    label: "Photo Capture Mode",
    value: "File Upload (Physical Black Slate Photo) + Mandatory Live Webcam Capture on C-DAC portal",
  },
  {
    label: "Photograph Format & Size",
    value: "JPG / JPEG · 100–200 KB (recent intakes) or 10–50 KB (classic intakes) · 3.5×4.5 cm (413×531 px)",
  },
  {
    label: "Slate & Background Rules",
    value: "Light background (light blue/white), taken within 1 month; hold black slate with white-chalk NAME (CAPS) & DOP",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG · 80–150 KB (recent intakes) or 10–50 KB (classic intakes) · 3.5×1.5 cm (420×180 px)",
  },
  {
    label: "Other Portal Uploads",
    value: "Left-Hand Thumb Impression (50–100 KB / 10–50 KB) + Parent Signature (80–150 KB, if under 18)",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "Agniveer Army Photo & Signature Resizer",
    href: "/agniveer-army-photo-signature-resizer",
    description: "Resize Indian Army Agniveer photo (5–20 KB) & signature (5–10 KB) JPGs.",
  },
  {
    title: "AFCAT Photo & Signature Resizer",
    href: "/afcat-photo-signature-resizer",
    description: "Prepare Indian Air Force AFCAT application photograph and signature scans.",
  },
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Create white-background 35×45 mm passport photos and 8-photo 4×6 print sheets.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or scan cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function AgniveerAirforcePhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        Agniveer Air Force Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your Indian Air Force Agniveervayu chest-slate photograph (413×531 px, 100–200 KB or
        10–50 KB) and signature (420×180 px, 80–150 KB or 10–50 KB) JPG files locally in your
        browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize Agniveer Air Force Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your Indian Air Force Agniveervayu slate photograph and signature JPG files inside your browser."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with the Indian Air Force. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="Agniveer Air Force (Agniveervayu) Slate Photo, Live Capture & Signature Rules"
      >
        <p>
          Candidates applying for <strong>Indian Air Force Agniveervayu</strong> intakes through
          the official Central Airmen Selection Board (CASB / C-DAC) portal{" "}
          <a
            href="https://agnipathvayu.cdac.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            agnipathvayu.cdac.in
          </a>{" "}
          must follow documentation rules that differ significantly from Army and Navy Agniveer
          portals. While older cycles used 10–50 KB caps, recent Agniveervayu intake notifications
          specify higher ranges of <strong>100–200 KB</strong> for photographs and{" "}
          <strong>80–150 KB</strong> for signatures, alongside a strict physical black slate portrait
          and a live webcam facial verification step.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official Agniveer Air Force Photograph Rules (Physical Black Slate + 100–200 KB)
        </h3>
        <p>
          Per IAF Agniveervayu guidelines, upload a recent un-attested color passport-size photograph
          taken not more than <strong>one month</strong> prior to registration against a{" "}
          <strong>light background</strong> (plain white or light blue), facing straight ahead
          without headgear (turban exceptions apply only to Sikh candidates) or tinted glasses.
          Recent intake notifications enforce <strong>100 KB to 200 KB</strong> in{" "}
          <strong>JPG/JPEG</strong> format (whereas classic/select notices accept 10–50 KB), so Step
          1 above defaults to <strong>413 × 531 px</strong> (exact 3.5 × 4.5 cm @ 300 DPI) at{" "}
          <strong>130 KB</strong>—and lets you slide Target Size down to 35 KB whenever your
          active dashboard asks for 10–50 KB.
        </p>
        <p>
          Crucially, the photograph must show you holding a{" "}
          <strong>black slate in front of your chest</strong> with your{" "}
          <strong>Full Name (matching your Class 10 matriculation certificate)</strong> and{" "}
          <strong>Date of Photograph (DOP)</strong> written legibly in{" "}
          <strong>white chalk in CAPITAL letters</strong>. Do not add text digitally via mobile
          apps or photo editors—C-DAC scrutiny rejects computer-typed slate overlays. Also note that
          during registration on <code>agnipathvayu.cdac.in</code>, a real-time{" "}
          <strong>Live Webcam Capture</strong> matches your face directly against your uploaded
          slate photograph before final submission.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official Agniveervayu Signature, Under-18 &amp; Thumb Impression Rules
        </h3>
        <p>
          Sign cleanly in running handwriting using <strong>black or blue ink</strong> on plain
          unruled white paper, crop tightly without shadows, and save as a true{" "}
          <strong>JPG/JPEG</strong>. Recent Agniveervayu intake bulletins require signatures between{" "}
          <strong>80 KB and 150 KB</strong> (while classic cycles specify 10–50 KB), so Step 2
          defaults to <strong>420 × 180 px</strong> at <strong>100 KB</strong> and stays
          adjustable down to 30 KB. Never sign in all-capital block letters. In addition to your own
          signature, applicants under 18 years of age on the form date must prepare a{" "}
          <strong>Parent/Guardian signature</strong> (80–150 KB JPG), and all candidates upload a{" "}
          <strong>Left-Hand Thumb Impression (LHTI)</strong> (50–100 KB or 10–50 KB JPG).
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Resize Agniveer Air Force Photo &amp; Signature Online
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare Slate Photograph (Step 1):</strong> Upload your studio photo holding
            the white-chalk black slate at chest height. Frame both your face and slate clearly
            inside <code>413 × 531 px</code>, confirm Target Size matches your live notice (130 KB
            for 100–200 KB, or slide to 35 KB for 10–50 KB), and download the JPG.
          </li>
          <li>
            <strong>Prepare Signature (Step 2):</strong> Upload an overhead photo of your black or
            blue ink signature on white paper, click <em>Brighten White Paper</em> to remove gray
            camera cast, align inside <code>420 × 180 px</code>, match 80–150 KB (or 10–50 KB), and
            download the signature JPG.
          </li>
          <li>
            <strong>Check Tracker &amp; Complete Portal Upload:</strong> Wait for{" "}
            <strong>2/2 Ready</strong>, inspect both files on your phone/PC, upload them to{" "}
            <code>agnipathvayu.cdac.in</code>, and finish live webcam verification in bright, even
            front lighting.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons Agniveer Air Force Forms Reject Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Computer-edited slate text or missing slate:</strong> Typing your name onto a
            normal photo instead of holding a real black chalk slate triggers rejection at review or
            document check.
          </li>
          <li>
            <strong>Uploading outside intake KB limits:</strong> Submitting a 30 KB image where
            100–200 KB is mandated (or exceeding 50 KB on classic intakes) fails C-DAC validation.
          </li>
          <li>
            <strong>Signature in ALL CAPITAL letters or dim paper scans:</strong> Signatures written
            in block letters, on lined pages, or with heavy shadows get flagged during scrutiny.
          </li>
          <li>
            <strong>Webcam mismatch or incorrect file extension:</strong> Large beard/glasses changes
            between your slate photo and live webcam shot, or renamed PNG screenshots, block
            submission.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Final Pre-Submit Check for Agniveervayu Applicants
        </h3>
        <p>
          Before paying the examination fee on <code>agnipathvayu.cdac.in</code>, open{" "}
          <code>agniveer-airforce-photo-413x531.jpg</code> and{" "}
          <code>agniveer-airforce-signature-420x180.jpg</code> to confirm crisp slate chalk text,
          neutral posture, natural ink contrast, and exact KB compliance with your active intake
          notification PDF. Keep physical copies of the exact same slate photo for Phase II testing
          and enrollment verification. Every edit on PhotoBhai runs inside your own browser with
          zero server storage.
        </p>
      </ExamToolSections>
    </div>
  );
}
