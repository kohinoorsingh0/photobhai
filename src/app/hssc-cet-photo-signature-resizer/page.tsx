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
      Loading HSSC CET photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "HSSC CET Photo & Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your HSSC CET Group C and D photo and signature online for free, with name and date stamp on the photo. No signup, files never leave your browser.";
const PAGE_SLUG = "/hssc-cet-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["hssc-cet-photo"];
const sigPreset = EXAM_PRESETS["hssc-cet-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-hssc-photo",
    stepNumber: 1,
    title: "HSSC CET Photo + Name & Date Stamp",
    subtitle: "350 × 450 px · 20–50 KB JPG (white background)",
    preset: photoPreset,
    uploadTitle: "Upload your HSSC CET Passport Photo",
    downloadFilename: "hssc-cet-photo-stamped.jpg",
    showFaceGuide: true,
    showNameDateControls: true,
  },
  {
    slotId: "slot-hssc-signature",
    stepNumber: 2,
    title: "HSSC CET Signature",
    subtitle: "350 × 150 px · 10–20 KB JPG (black/blue ink)",
    preset: sigPreset,
    uploadTitle: "Upload your HSSC CET Signature",
    downloadFilename: "hssc-cet-signature-10-20kb.jpg",
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "State PSC", path: "/#state-psc" },
  { name: "HSSC CET Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your colour passport photo",
    text: "Choose a recent front-facing photo taken against a plain white or light background and align your face inside the 350×450 px guide.",
  },
  {
    name: "Enter your Name and Date of Photo (DOP)",
    text: "Type your full name and the date the photo was taken, then adjust the stamp font size and choose bottom or top position.",
  },
  {
    name: "Verify KB size against your active HSSC CET notification",
    text: "Use 20–50 KB by default or adjust the target KB box to match the exact limit shown on your onetimeregn.haryana.gov.in notice, then download the stamped JPG.",
  },
  {
    name: "Crop and download your HSSC CET signature",
    text: "Upload your running-hand black or blue ink signature in Section 2, keep it within 10–20 KB at 350×150 px, and download the JPG.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. Both the HSSC CET photo + name-and-date stamper and the signature resizer are 100% free with unlimited downloads and no signup.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Cropping, drawing the name-and-date strip, and binary-search JPEG compression all run completely inside your browser. Your photos never leave your device.",
  },
  {
    question: "What is the official HSSC CET photo size?",
    answer:
      "HSSC CET Group C and D guidelines commonly ask for a recent 3.5 × 4.5 cm (approx. 350 × 450 px) colour JPG photo on a plain white/light background within 20–50 KB, carrying your Name and Date of Photo clearly printed on it.",
  },
  {
    question: "Why do different sites show different KB limits?",
    answer:
      "HSSC has updated its One-Time Registration and CET portal validators across recruitment cycles, so blogs quote 10–40 KB, 10–100 KB, 50–100 KB, and 20–50 KB. Always read your active notification PDF and use the numeric KB input above to match that exact limit.",
  },
  {
    question: "How do I add the name and date stamp?",
    answer:
      "After uploading your photo in Section 1, type your Candidate Name and Date of Photo (DOP) into the stamp fields, pick bottom or top placement, adjust the font size slider so the text stays crisp without covering your chin, and download the finished JPG.",
  },
];

const specRows = [
  { label: "Exam / Portal", value: "HSSC CET Group C & Group D (hssc.gov.in / onetimeregn.haryana.gov.in)" },
  { label: "Photograph Dimensions", value: "3.5 × 4.5 cm (approx. 350 × 450 px), JPG/JPEG" },
  {
    label: "Photograph File Size",
    value: "20–50 KB common (blogs also cite 10–40, 10–100, 50–100 KB — check active notice)",
  },
  { label: "Name & Date Stamp", value: "Candidate Name + Date on which photo was taken (recent DOP)" },
  { label: "Signature Dimensions & Size", value: "350 × 150 px (3.5 × 1.5 cm) · 10–20 KB JPG/JPEG" },
  { label: "Ink & Background", value: "Photo on plain white/light wall; Signature in black/blue ink on white paper" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "Add Name & Date on Photo",
    href: "/add-name-date-on-photo",
    description: "Standalone tool to stamp candidate name and date of photo on any passport image.",
  },
  {
    title: "SSC Signature Resizer",
    href: "/ssc-signature-resizer",
    description: "Crop SSC CGL, CHSL, MTS & GD signatures to 140×60 px and 10–20 KB JPG.",
  },
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Create 35×45 mm (413×531 px) passport photos and 8-photo 4×6 print sheets.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or document to exact 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function HsscCetResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      {/* Mandatory KB Conflict Warning */}
      <div
        role="note"
        data-testid="kb-conflict-warning"
        className="mb-4 rounded-xl border-2 border-[#0F1530] bg-[#C8F542] px-4 py-3 text-sm font-semibold text-[#0F1530]"
      >
        <p className="font-extrabold">
          HSSC CET Photo KB Conflict (10–40 KB vs 10–100 KB vs 50–100 KB vs 20–50 KB):
        </p>
        <p className="mt-1">
          Alag-alag websites HSSC CET photo ke liye 10–40 KB, 10–100 KB, 50–100 KB ya
          20–50 KB batati hain. Apne notification mein diya KB hi use karo — aap neeche
          Target KB box se apni exact limit set kar sakte hain.
        </p>
      </div>

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        HSSC CET Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your HSSC CET Group C and Group D photograph with a customizable Name
        &amp; Date (DOP) strip and prepare your signature JPG inside your browser.
      </p>

      {/* 2-File Interactive Tool at Top */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={photoPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Make HSSC CET Photo with Name & Date and Signature"
        howToDescription="Step-by-step instructions to stamp Name and Date of Photo (DOP) and resize HSSC CET Group C and D photo and signature files locally."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with HSSC. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="HSSC CET Group C & D Photo, Name-Date Stamp & Signature Guide"
      >
        <p>
          Applying for Haryana Staff Selection Commission (<strong>HSSC</strong>) CET
          Group C and Group D recruitments through{" "}
          <a
            href="https://www.hssc.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            hssc.gov.in
          </a>{" "}
          and the Haryana One-Time Registration portal requires two clean JPEG uploads:
          your recent passport-size photograph and your handwritten signature. What sets
          HSSC applications apart from many other state forms is the strict{" "}
          <strong>Name and Date on Photo</strong> requirement—candidates must display
          their name and the recent date on which the photograph was taken directly on
          the image.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. How to Add the Name and Date Stamp on Your HSSC CET Photo
        </h3>
        <p>
          In the past, candidates had to hold a physical slate or ask a local photo
          studio to edit text onto their portrait. With PhotoBhai, you can add a clean,
          readable white strip directly onto your photo in seconds:
        </p>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Upload your colour photo in Section 1:</strong> Pick a front-facing
            portrait clicked against a plain white or light wall.
          </li>
          <li>
            <strong>Position your face cleanly:</strong> Drag and zoom inside the
            350 × 450 px frame so your head and shoulders stay clear above the bottom
            area where the white stamp band appears.
          </li>
          <li>
            <strong>Customize the stamp text, font size, and position:</strong> Enter
            your full name (matching your Aadhaar/10th certificate) and the Date of
            Photo (for example, <code>DOP: 03-12-2026</code>). Use the{" "}
            <em>Stamp Font Size</em> slider so your full name fits on one crisp line
            without shrinking, and keep <em>Bottom</em> selected (or switch to{" "}
            <em>Top</em> if needed).
          </li>
          <li>
            <strong>Match your notification&apos;s KB target:</strong> Keep the default
            35 KB (inside 20–50 KB) or type any custom KB target specified by your
            current HSSC CET advertisement, then click <em>Download HSSC CET Photo JPG</em>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. HSSC CET Photo &amp; Signature Rules (Group C &amp; D)
        </h3>
        <p>
          Your photograph must be a recent colour image showing a clear front view with
          both ears visible, neutral facial expression, and no dark glasses, caps, or
          heavy filters. Avoid pure white shirts against a white wall so your shoulders
          remain distinguishable. Check the date on the stamp—it must reflect a recent
          photo taken within the validity window stated in your active HSSC notice.
        </p>
        <p>
          For the <strong>signature</strong> in Section 2, sign on plain white unruled
          paper using a <strong>black or dark blue pen</strong> in normal running
          handwriting. Crop neatly inside the 350 × 150 px horizontal frame and keep the
          output between <strong>10 KB and 20 KB</strong> (which satisfies both strict
          10–20 KB validators and 10–30 KB portal cycles).
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Why Different Sites List Different HSSC KB Limits
        </h3>
        <p>
          If you search online for HSSC CET photo size, you will see conflicting numbers
          across guide websites: <strong>10–40 KB</strong>, <strong>10–100 KB</strong>,{" "}
          <strong>50–100 KB</strong>, and <strong>20–50 KB</strong>. This happens
          because HSSC has revised its OTR and Group C/D portal instructions across
          different recruitment cycles, and older articles stay un-updated. Never rely
          blindly on a blog post—always open your latest official HSSC advertisement or
          check the live error hint on the upload screen, and set that exact KB number
          in PhotoBhai&apos;s Target Size input before downloading.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons HSSC CET Forms Reject Photo &amp; Signature Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Missing Name or Date of Photo:</strong> Submitting a plain portrait
            without the candidate&apos;s name and DOP violates Haryana CET guidelines.
          </li>
          <li>
            <strong>Stamp covering the chin or collar awkwardly:</strong> Always leave
            enough headroom/space when zooming so the white bottom strip sits cleanly
            below your neck/upper chest without cutting across your face.
          </li>
          <li>
            <strong>Old photo date or mismatched name spelling:</strong> Make sure the
            name on the stamp matches your application form spelling and the date is
            recent.
          </li>
          <li>
            <strong>Signature in ALL CAPITAL letters or blurry scan:</strong> Sign in
            running hand on white paper without shadows or ruled lines, and tap{" "}
            <em>Brighten White Paper</em> if indoor lighting made the background grey.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Final Checklist for HSSC OTR &amp; CET Group C/D Verification
        </h3>
        <p>
          Before submitting your Haryana CET form on{" "}
          <strong>onetimeregn.haryana.gov.in</strong>, check the Readiness Tracker at
          the top of this page until both Photo and Signature show{" "}
          <strong>Ready</strong>. Open the downloaded stamped photo in your phone
          gallery to confirm your face is bright, your Name and DOP text sit cleanly
          inside the white strip without clipping any letters, and your signature looks
          sharp and horizontal. Keep copies of both JPG files saved safely because you
          will need matching photographs at later scrutiny and skill-test stages. Since
          PhotoBhai processes every crop, stamp, and compression step inside your own
          browser, your personal portrait and signature are never uploaded to any
          external server.
        </p>
      </ExamToolSections>
    </div>
  );
}
