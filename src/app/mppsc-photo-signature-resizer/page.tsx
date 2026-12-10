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
      Loading MPPSC photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "MPPSC Photo & Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your MPPSC photo and signature to the official size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/mppsc-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["mppsc-photo"];
const sigPreset = EXAM_PRESETS["mppsc-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-mppsc-photo",
    stepNumber: 1,
    title: "MPPSC Photograph (+ Name & Date Stamp)",
    subtitle: "350 × 450 px (3.5×4.5 cm) · 20–100 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your MPPSC Passport Photo",
    downloadFilename: "mppsc-photo-350x450.jpg",
    pixelOptions: [
      { label: "350 × 450 px (3.5×4.5 cm Standard)", widthPx: 350, heightPx: 450 },
      { label: "275 × 354 px (200 DPI MPOnline)", widthPx: 275, heightPx: 354 },
      { label: "413 × 531 px (300 DPI Print)", widthPx: 413, heightPx: 531 },
    ],
    showFaceGuide: true,
    showNameDateControls: true,
  },
  {
    slotId: "slot-mppsc-signature",
    stepNumber: 2,
    title: "MPPSC Signature",
    subtitle: "350 × 150 px (3.5×1.5 cm) · 10–100 KB JPG",
    preset: sigPreset,
    uploadTitle: "Upload your MPPSC Signature",
    downloadFilename: "mppsc-signature-350x150.jpg",
    pixelOptions: [
      { label: "350 × 150 px (3.5×1.5 cm Standard)", widthPx: 350, heightPx: 150 },
      { label: "275 × 118 px (200 DPI MPOnline)", widthPx: 275, heightPx: 118 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "State PSC", path: "/#state-psc" },
  { name: "MPPSC Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent portrait and optionally stamp Name & Date in Step 1",
    text: "Use a recent front-facing color photograph against a white or light background, align your face inside 350×450 px (3.5×4.5 cm), toggle Name & Date Stamp on if requested by your active MPPSC notification, and keep Target Size around 50 KB inside 20–100 KB.",
  },
  {
    name: "Download your MPPSC photo JPG (20–100 KB)",
    text: "Verify the output badge reads 350×450 px and strictly 20–100 KB, then click Download MPPSC Photograph JPG.",
  },
  {
    name: "Upload your running-hand signature in Step 2",
    text: "Sign cleanly on plain white unruled paper with a black or dark blue ballpoint pen (no CAPITAL letters), crop tightly inside 350×150 px (3.5×1.5 cm), tap Brighten White Paper if shadows appear, and verify 10–100 KB (35 KB default).",
  },
  {
    name: "Download your signature JPG and upload on mppsc.mp.gov.in / mponline.gov.in",
    text: "Confirm the tracker displays 2/2 Ready, download your signature JPG, and upload both files inside your MPPSC State Service / Forest Service MPOnline application.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai MPPSC Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, Name & Date stamp, brightness adjustment, and exact-KB JPEG compression runs strictly inside your own browser memory. Your files never leave your device.",
  },
  {
    question: "What are the official MPPSC State Service photo and signature sizes?",
    answer:
      "MPPSC State Service (SSE) and Forest Service forms on mppsc.mp.gov.in / mponline.gov.in specify JPG/JPEG files: Passport Photograph at 3.5 cm × 4.5 cm (350×450 px or 275×354 px) strictly between 20–100 KB (up to 200 KB in select cycles) on a white or light background, and Signature at 3.5 cm × 1.5 cm (350×150 px or 275×118 px) between 10–100 KB (20–100 KB safe) signed in black or dark blue ink on white paper.",
  },
  {
    question: "Does MPPSC require uploading a photo, a Name & Date stamp, or live webcam capture?",
    answer:
      "MPPSC applications via MPOnline require uploading your scanned 20–100 KB passport photo JPG and 10–100 KB signature JPG (though select newer Madhya Pradesh portal modules may also include a live webcam option). Check your active SSE rulebook to see if Candidate Name and Date of Photo are required at the bottom of the portrait, and toggle Step 1's Name & Date Stamp on or off accordingly.",
  },
  {
    question: "Why might my MPPSC photo or signature be rejected?",
    answer:
      "Common causes include files even 1 KB below 20 KB or above 100 KB, missing Name & Date strip when required by the SSE rulebook, signatures written in ALL CAPITAL letters or blurred by indoor paper shadows, caps or dark glasses on the photo, and PNG/WebP screenshots.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "MPPSC State Service (SSE) & Forest Service (SFS) — mppsc.mp.gov.in / mponline.gov.in",
  },
  {
    label: "Photo Mode",
    value: "20–100 KB JPG File Upload (optional Live Capture if prompted in select modules)",
  },
  {
    label: "Photograph Format & Size",
    value: "JPG / JPEG · 20 KB to 100 KB (up to 200 KB in select cycles) · 350×450 px / 275×354 px (3.5×4.5 cm)",
  },
  {
    label: "Photograph Background & Stamp",
    value: "Plain white/light background (70–80% face); add Name & Date strip when SSE notice requires",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG · 10 KB to 100 KB (20–100 KB safe) · 350×150 px / 275×118 px (3.5×1.5 cm)",
  },
  {
    label: "Supporting Docs (if asked)",
    value: "MP Domicile / Caste / Bank Passbook scans: 20–200 KB JPG",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "UPPSC Photo & Signature Resizer",
    href: "/uppsc-photo-signature-resizer",
    description: "Resize UPPSC OTR, PCS & RO/ARO photo (394×472 px) and signature (472×236 px) JPG.",
  },
  {
    title: "MP Police Photo & Signature Resizer",
    href: "/mp-police-photo-signature-resizer",
    description: "Format MPESB MP Police photo with Name & Date stamp and signature JPGs.",
  },
  {
    title: "BPSC Photo & Signature Resizer",
    href: "/bpsc-photo-signature-resizer",
    description: "Prepare BPSC CCE photo (live/250×250) and English + Hindi signatures (220×100).",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or scan cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function MppscPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        MPPSC Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your MPPSC State Service passport photo (350×450 px, 20–100 KB with optional
        Name &amp; Date stamp) and signature (350×150 px, 10–100 KB) JPG files in your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize MPPSC Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your MPPSC State Service photograph to 20–100 KB and signature to 10–100 KB JPG."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with MPPSC. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="MPPSC State Service Photo & Signature Rules, Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Aspirants applying for the{" "}
          <strong>
            Madhya Pradesh Public Service Commission (MPPSC) State Service Examination (SSE),
            State Forest Service (SFS), and Assistant Professor / Medical Officer
          </strong>{" "}
          recruitments via{" "}
          <a
            href="https://mppsc.mp.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            mppsc.mp.gov.in
          </a>{" "}
          submit their online forms through the MPOnline portal (<code>mponline.gov.in</code>).
          Unlike MPESB (which mandates a combined 3-in-1 Profile Panjiyan sheet), MPPSC
          validates your uploaded passport photograph and signature separately using strict
          automated server script checks—rejecting any file that falls even 1 KB outside the
          allowed range.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official MPPSC Photograph Rules (3.5 × 4.5 cm, 20–100 KB)
        </h3>
        <p>
          Per MPPSC State Service and MPOnline instructions, your photograph must be a recent
          color passport portrait measuring <strong>3.5 cm × 4.5 cm</strong> (default{" "}
          <strong>350 × 450 pixels</strong>, with <code>275 × 354 px</code> @ 200 DPI and{" "}
          <code>413 × 531 px</code> @ 300 DPI options built into Step 1) exported as a true{" "}
          <strong>JPG/JPEG</strong> file between <strong>20 KB and 100 KB</strong> (while
          select recruitment bulletins allow up to 200 KB, targeting <strong>50 KB</strong>{" "}
          clears every MPPSC upload validator). Stand against a{" "}
          <strong>plain white or light-colored background</strong> with roughly 70–80% face
          coverage, no caps or dark glasses, and eyes unobstructed by hair or flash glare.
        </p>
        <p>
          Several MPPSC advertisement rulebooks specify printing the{" "}
          <strong>Candidate&rsquo;s Name and Date of Photo (DOP)</strong> on a clean white
          strip at the bottom of the photo, whereas other cycles accept a plain portrait—use
          Step 1&rsquo;s built-in <em>Name &amp; Date Stamp</em> toggle to include or omit the
          Name + DOP strip based on your active SSE circular. If a newer MPOnline module also
          activates a live webcam check, sit facing a well-lit white wall.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official MPPSC Signature Rules (3.5 × 1.5 cm, 10–100 KB)
        </h3>
        <p>
          Your MPPSC candidate signature must be written by you personally on clean, unruled
          white paper using a <strong>black or dark blue ballpoint pen</strong>, scanned or
          photographed flat from above, and saved as a genuine <strong>JPG/JPEG</strong>{" "}
          measuring <strong>3.5 cm × 1.5 cm</strong> (default <strong>350 × 150 pixels</strong>{" "}
          or <code>275 × 118 px</code>) between <strong>10 KB and 100 KB</strong> (keeping
          around <strong>35 KB</strong> comfortably passes both 10–100 KB and 20–100 KB
          portals). Always sign in your normal running handwriting—avoid{" "}
          <strong>ALL CAPITAL / BLOCK letters</strong> and keep the crop tight around your
          signature without cutting off loops.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Step-by-Step: Resize MPPSC Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare Passport Photo (Step 1):</strong> Upload your recent portrait in Step
            1, align your face inside <code>350 × 450 px</code>, toggle the Name &amp; Date
            Stamp on or off to match your SSE notification, keep Target Size around{" "}
            <strong>50 KB</strong> inside 20–100 KB, and click{" "}
            <em>Download MPPSC Photograph JPG</em>.
          </li>
          <li>
            <strong>Prepare Signature (Step 2):</strong> Take a glare-free top-down photo of your
            black or dark-blue ink signature on white paper, tap <em>Brighten White Paper</em> if
            indoor shadows dimmed the page, crop tightly inside <code>350 × 150 px</code>,
            confirm <strong>10–100 KB</strong>, and click <em>Download MPPSC Signature JPG</em>.
          </li>
          <li>
            <strong>Verify &amp; Upload on MPOnline:</strong> Ensure the top tracker reads{" "}
            <strong>2/2 Ready</strong> before uploading both JPGs (plus any 20–200 KB domicile
            or caste certificate scans) onto <code>mponline.gov.in</code>.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Common Reasons MPPSC Applications Reject Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Files under 20 KB or over 100 KB:</strong> Even 1 KB outside the MPOnline
            bracket triggers immediate script rejection during form validation.
          </li>
          <li>
            <strong>Missing Name &amp; Date strip when required by SSE rulebook:</strong> Always
            verify whether your active advertisement requires Name + DOP on the portrait.
          </li>
          <li>
            <strong>Signature in ALL CAPITAL letters or wide grey margins:</strong> Block
            script, lined notebook paper, or dark shadows behind your signature fail scrutiny.
          </li>
          <li>
            <strong>PNG, WebP, or HEIC screenshots:</strong> Always upload genuine binary{" "}
            <code>.jpg</code> files and inspect the final MPOnline preview before fee payment.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Pre-Submission Check Before Locking Your MPPSC SSE Form
        </h3>
        <p>
          Before paying the MPOnline application fee on <code>mppsc.mp.gov.in</code>, open both
          downloaded files—<code>mppsc-photo-350x450.jpg</code> (20–100 KB) and{" "}
          <code>mppsc-signature-350x150.jpg</code> (10–100 KB)—to verify crisp facial edges,
          legible ink strokes, and clean white backgrounds. Keep a backup copy of both files
          alongside your application number for Prelims, Mains, and Interview verification. Every
          crop, Name &amp; Date stamp, and exact-KB compression in PhotoBhai runs 100% locally in
          your browser memory with zero server uploads.
        </p>
      </ExamToolSections>
    </div>
  );
}
