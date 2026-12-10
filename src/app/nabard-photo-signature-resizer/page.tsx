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
      Loading NABARD photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "NABARD Photo & Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your NABARD photo and signature to the official size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/nabard-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["nabard-photo"];
const sigPreset = EXAM_PRESETS["nabard-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-nabard-photo",
    stepNumber: 1,
    title: "NABARD Photograph",
    subtitle: "200 × 230 px (4.5×3.5 cm) · 20–50 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your NABARD Passport Photo",
    downloadFilename: "nabard-photo-200x230.jpg",
    pixelOptions: [
      { label: "200 × 230 px (Official)", widthPx: 200, heightPx: 230 },
      { label: "400 × 460 px (High Res)", widthPx: 400, heightPx: 460 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-nabard-signature",
    stepNumber: 2,
    title: "NABARD Signature",
    subtitle: "140 × 60 px · 10–20 KB JPG (black ink)",
    preset: sigPreset,
    uploadTitle: "Upload your NABARD Signature",
    downloadFilename: "nabard-signature-140x60.jpg",
    pixelOptions: [
      { label: "140 × 60 px (Official)", widthPx: 140, heightPx: 60 },
      { label: "280 × 120 px (2× Ratio)", widthPx: 280, heightPx: 120 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Banking", path: "/#banking" },
  { name: "NABARD Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent portrait photo in Step 1",
    text: "Choose a recent front-facing color passport photograph against a white or light background, center your face inside the locked 200×230 px (4.5×3.5 cm) frame, and keep Target Size between 20 KB and 50 KB.",
  },
  {
    name: "Download your NABARD photo JPG (20–50 KB)",
    text: "Confirm the live badge reads 200×230 px and strictly 20–50 KB, then click Download NABARD Photo JPG.",
  },
  {
    name: "Upload your black-ink signature in Step 2",
    text: "Sign naturally on unruled white paper with black ink (no CAPITAL letters), frame cleanly inside 140×60 px, tap Brighten White Paper if needed to remove grey shadows, and verify 10–20 KB.",
  },
  {
    name: "Download your signature JPG and complete live capture on nabard.org",
    text: "Verify the tracker displays 2/2 Ready, download your 10–20 KB signature JPG, upload both files on the NABARD portal, and complete webcam or QR live photo capture.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai NABARD Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, brightness adjustment, and exact-KB JPEG compression runs strictly inside your own browser memory. Your files never leave your device.",
  },
  {
    question: "What are the official NABARD photo and signature sizes?",
    answer:
      "Official NABARD Grade A & Grade B notifications on nabard.org require JPG/JPEG files: Photograph at 200 × 230 px (4.5 × 3.5 cm) in 20–50 KB on a plain white or light background, and Signature at 140 × 60 px in 10–20 KB written in black ink on white paper.",
  },
  {
    question: "Does NABARD require uploading a photo or live webcam capture?",
    answer:
      "Both: NABARD Grade A and Grade B online registration requires uploading your scanned 200×230 px (20–50 KB) portrait JPG AND capturing a live photograph using your computer webcam or mobile QR scan inside the application portal.",
  },
  {
    question: "Why might my NABARD photo or signature be rejected?",
    answer:
      "Common causes include signatures written in CAPITAL/BLOCK letters, files outside 20–50 KB (photo) or 10–20 KB (signature), blue ink instead of black ink on the signature, dark or shadowed portrait backgrounds, caps or dark sunglasses, and PNG/WebP screenshots.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "NABARD Grade A (Assistant Manager) & Grade B (Manager) — nabard.org (IBPS portal)",
  },
  {
    label: "Photo Mode",
    value: "200×230 px (20–50 KB) File Upload + Live Webcam / Mobile QR Capture in portal",
  },
  {
    label: "Photograph Format & Size",
    value: "JPG / JPEG · 20 KB to 50 KB · 200 × 230 px preferred (4.5 cm × 3.5 cm)",
  },
  {
    label: "Photograph Background",
    value: "Light-colored, preferably plain white background; recent straight-facing color portrait",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG · 10 KB to 20 KB · 140 × 60 px preferred · Black ink on white paper",
  },
  {
    label: "Additional NABARD Docs",
    value: "Left Thumb (240×240 px, 20–50 KB) & Handwritten Declaration (800×400 px, 50–100 KB)",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "RBI Grade B Photo & Signature Resizer",
    href: "/rbi-grade-b-photo-signature-resizer",
    description: "Resize RBI Grade B photo (200×230 px) and signature (140×60 px) JPG files.",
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

export default function NabardPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        NABARD Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your NABARD Grade A &amp; Grade B passport photo (200×230 px, 20–50 KB) and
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
        howToName="How to Resize NABARD Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your NABARD Grade A and Grade B photograph to 20–50 KB and signature to 10–20 KB JPG."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with NABARD. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="NABARD Photo & Signature Rules, Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Graduates and postgraduates applying for the{" "}
          <strong>
            National Bank for Agriculture and Rural Development (NABARD) Grade &lsquo;A&rsquo;
            (Assistant Manager — RDBS, Rajbhasha, Legal) and Grade &lsquo;B&rsquo; (Manager)
          </strong>{" "}
          recruitment through{" "}
          <a
            href="https://www.nabard.org"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            nabard.org
          </a>{" "}
          submit their forms on the IBPS-hosted application portal. The upload validator checks
          every image strictly for true JPG/JPEG encoding, exact kilobyte boundaries, and
          expected aspect ratios before Phase I Prelims admit cards are issued. Along with your
          scanned passport photo and signature, NABARD registration also requires a live
          photograph capture step via webcam or smartphone QR scan.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official NABARD Photograph Rules (200 × 230 px, 20–50 KB + Live Capture)
        </h3>
        <p>
          As stated in the official NABARD Grade A and Grade B advertisement annexures, your
          uploaded photograph must be a recent passport-style color portrait measuring{" "}
          <strong>200 × 230 pixels</strong> (corresponding to <strong>4.5 cm × 3.5 cm</strong>)
          saved in <strong>JPG/JPEG</strong> format strictly between{" "}
          <strong>20 KB and 50 KB</strong>. Stand in front of a light-colored, preferably plain
          white background with balanced front lighting so no harsh shadow falls behind your
          head or shoulders. Look directly at the camera with both ears visible and a neutral
          expression. Caps, hats, and dark sunglasses are strictly disallowed (religious
          headwear is permitted only if your full face remains unobstructed), and prescription
          spectacles must show zero flash glare over your eyes.
        </p>
        <p>
          During form entry, the portal also presents a mandatory{" "}
          <strong>Live Photograph Capture</strong> widget. You can either click{" "}
          <em>Capture Photo</em> on a laptop webcam or select <em>Click here to Scan</em> to
          open the QR link on your smartphone camera. Use the same well-lit plain background for
          your live capture so automated facial comparison matches your uploaded 200 × 230 px
          portrait smoothly.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official NABARD Signature Rules (140 × 60 px, 10–20 KB)
        </h3>
        <p>
          Your candidate signature must be written by you personally on clean, unruled white
          paper using a <strong>black ink pen</strong>, photographed or scanned evenly, and
          exported as a genuine <strong>JPG/JPEG</strong> sized to{" "}
          <strong>140 × 60 pixels</strong> and strictly between{" "}
          <strong>10 KB and 20 KB</strong>. Always sign in your normal running handwriting—NABARD
          notifications explicitly warn that signatures written in{" "}
          <strong>CAPITAL / BLOCK letters</strong> will not be accepted. Make sure this uploaded
          specimen matches the signature you will reproduce at the Prelims, Mains, and
          Interview verification desks.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Resize NABARD Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Resize Photograph (Step 1):</strong> Upload your color portrait in the Step 1
            card, align your face inside the locked <code>200 × 230 px</code> frame guide, leave
            Target Size around <strong>35 KB</strong> inside 20–50 KB, and click{" "}
            <em>Download NABARD Photo JPG</em>.
          </li>
          <li>
            <strong>Resize Signature (Step 2):</strong> Take a straight, shadow-free top-down
            photo of your black-ink white-paper signature, tap <em>Brighten White Paper</em> if
            indoor lighting darkened the paper, crop tightly inside <code>140 × 60 px</code>,
            confirm <strong>10–20 KB</strong>, and click <em>Download NABARD Signature JPG</em>.
          </li>
          <li>
            <strong>Prepare Thumb &amp; Declaration Separately:</strong> NABARD Grade A &amp; B
            applications also ask for a Left Thumb Impression (<code>240 × 240 px</code>, 20–50
            KB JPG in black or blue ink) and a Handwritten Declaration (<code>800 × 400 px</code>,
            50–100 KB JPG written in English in black ink without capital letters). Format both
            using our 3-file IBPS &amp; SBI tool linked below.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons NABARD Applications Reject Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Signature written in CAPITAL / BLOCK letters:</strong> Even crisp
            140 × 60 px scans fail scrutiny or trigger disqualification when written in all-caps
            block script instead of running handwriting.
          </li>
          <li>
            <strong>File size outside 20–50 KB (photo) or 10–20 KB (signature):</strong> Raw
            phone camera files exceed several megabytes, while over-compressed thumbnails drop
            below 10 KB or 20 KB and get blocked by the upload checker.
          </li>
          <li>
            <strong>Blue ink or lined paper on signature:</strong> NABARD strictly specifies
            black ink on plain white paper; ruled notebook lines or faint gel ink cause blurry
            low-contrast crops.
          </li>
          <li>
            <strong>Swapping photo and signature slots or uploading PNG/WebP:</strong> Uploading
            the photograph into the signature field or renaming a PNG screenshot to{" "}
            <code>.jpg</code> triggers rejection during verification.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Pre-Submission Check for NABARD Grade A &amp; Grade B Candidates
        </h3>
        <p>
          Before locking your final NABARD submission on <code>nabard.org</code>, confirm the
          readiness tracker above displays <strong>2/2 Ready</strong>. Inspect both downloaded
          files—<code>nabard-photo-200x230.jpg</code> (20–50 KB at 200 × 230 px) and{" "}
          <code>nabard-signature-140x60.jpg</code> (10–20 KB at 140 × 60 px)—to verify clean
          white contrast, sharp facial features, zero pixel stretching, and legible black ink.
          Double-check the live preview inside the NABARD application form after uploading so
          neither image looks sideways or clipped, and verify any cycle-specific annexure rules
          in your active recruitment PDF. All cropping, brightening, and exact-KB JPEG
          compression run 100% locally inside your browser memory, so your personal documents
          never touch any external server.
        </p>
      </ExamToolSections>
    </div>
  );
}
