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
      Loading CTET photo &amp; signature resizer…
    </div>
  ),
});

const PAGE_TITLE = "CTET Photo & Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your CTET photo and signature to the official size online for free. Check exact KB and pixels in the guide. No signup, files stay in your browser.";
const PAGE_SLUG = "/ctet-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["ctet-photo"];
const sigPreset = EXAM_PRESETS["ctet-signature"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-ctet-photo",
    stepNumber: 1,
    title: "CTET Passport Photo",
    subtitle: "3.5 × 4.5 cm (350×450 px) · 10–100 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload your CTET Passport Photo",
    downloadFilename: "ctet-photo-350x450.jpg",
    pixelOptions: [
      { label: "350 × 450 px (Standard 3.5×4.5 cm)", widthPx: 350, heightPx: 450 },
      { label: "413 × 531 px (300 DPI Print)", widthPx: 413, heightPx: 531 },
      { label: "270 × 350 px (Compact)", widthPx: 270, heightPx: 350 },
    ],
    showFaceGuide: true,
  },
  {
    slotId: "slot-ctet-signature",
    stepNumber: 2,
    title: "CTET Signature",
    subtitle: "3.5 × 1.5 cm (350×150 px) · 3–30 KB JPG",
    preset: sigPreset,
    uploadTitle: "Upload your CTET Signature",
    downloadFilename: "ctet-signature-350x150.jpg",
    pixelOptions: [
      { label: "350 × 150 px (Standard 3.5×1.5 cm)", widthPx: 350, heightPx: 150 },
      { label: "413 × 177 px (300 DPI)", widthPx: 413, heightPx: 177 },
      { label: "210 × 90 px (Compact)", widthPx: 210, heightPx: 90 },
    ],
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Teaching", path: "/#teaching" },
  { name: "CTET Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your recent portrait photo in Step 1",
    text: "Select a recent color passport photograph taken on a white or light background, align your face inside the locked 3.5 × 4.5 cm frame (350×450 px default), and keep Target Size between 10 KB and 100 KB.",
  },
  {
    name: "Download your CTET photo JPG (10–100 KB)",
    text: "Verify the output badge reads 350×450 px and strictly 10–100 KB, then click Download CTET Passport Photo JPG.",
  },
  {
    name: "Upload your black or blue ink signature in Step 2",
    text: "Sign naturally on plain white unruled paper in running handwriting (no CAPITAL letters), crop cleanly inside 350×150 px (3.5 × 1.5 cm), tap Brighten White Paper if shadows appear, and verify 3–30 KB.",
  },
  {
    name: "Download your signature JPG and upload both on ctet.nic.in",
    text: "Check that the readiness bar displays 2/2 Ready, download your 3–30 KB signature JPG, and upload both files inside your CTET Paper I or Paper II application.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai CTET Photo & Signature Resizer is 100% free with unlimited downloads, zero watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, brightness adjustment, and exact-KB JPEG compression runs strictly inside your own browser memory. Your files never leave your device.",
  },
  {
    question: "What are the official CTET photo and signature sizes?",
    answer:
      "According to the CBSE CTET Information Bulletin on ctet.nic.in, both files must be JPG/JPEG: Photograph at 3.5 cm × 4.5 cm in 10–100 KB on a white or light background, and Signature at 3.5 cm × 1.5 cm in 3–30 KB written on white paper with black or blue ink.",
  },
  {
    question: "Are the photo and signature specifications different for Paper I and Paper II?",
    answer:
      "No. CBSE CTET uses the exact same scanned photograph (3.5 × 4.5 cm, 10–100 KB JPG) and signature (3.5 × 1.5 cm, 3–30 KB JPG) specifications whether you apply for Paper I, Paper II, or both papers together.",
  },
  {
    question: "Why might my CTET photo or signature be rejected?",
    answer:
      "Common rejection reasons include photos outside 10–100 KB or signatures outside 3–30 KB, signatures written in ALL CAPITAL letters, dark or patterned portrait backgrounds, caps or sunglasses, and non-JPG screenshots.",
  },
];

const specRows = [
  {
    label: "Exam / Portal",
    value: "CBSE CTET (Paper I — Primary & Paper II — Elementary) — ctet.nic.in",
  },
  {
    label: "Paper I vs Paper II",
    value: "Identical specifications for Paper I, Paper II, or combined Paper I & II forms",
  },
  {
    label: "Photograph Format & Size",
    value: "JPG / JPEG · 10 KB to 100 KB · 3.5 cm × 4.5 cm (350×450 px / 413×531 px)",
  },
  {
    label: "Photograph Background",
    value: "Plain white or light-colored background; recent straight-facing color portrait",
  },
  {
    label: "Signature Format & Size",
    value: "JPG / JPEG · 3 KB to 30 KB · 3.5 cm × 1.5 cm (350×150 px / 413×177 px)",
  },
  {
    label: "Signature Ink & Style",
    value: "Black or blue ink pen on plain unruled white paper; running handwriting (no caps)",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "UPTET Photo & Signature Resizer",
    href: "/uptet-photo-signature-resizer",
    description: "Resize UPTET photo (5–20 KB) and signature (2–10 KB) JPG files in browser.",
  },
  {
    title: "REET Photo & Signature Resizer",
    href: "/reet-photo-signature-resizer",
    description: "Format Rajasthan REET Level 1 & Level 2 photo and signature cleanly online.",
  },
  {
    title: "NEET Photo & Signature Resizer",
    href: "/neet-photo-signature-resizer",
    description: "Prepare NTA NEET UG passport photo, signature & hand impressions.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any exam photo or scan cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function CtetPhotoSignatureResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        CTET Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Resize your CBSE CTET Paper I &amp; Paper II passport photo (3.5×4.5 cm, 10–100 KB)
        and signature (3.5×1.5 cm, 3–30 KB) JPG files directly inside your browser.
      </p>

      {/* Two-file Photo + Signature Tool */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={sigPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize CTET Photo and Signature Online"
        howToDescription="Step-by-step instructions to resize your CBSE CTET Paper I and Paper II photograph to 10–100 KB and signature to 3–30 KB JPG."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with CBSE / CTET. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="CTET Photo & Signature Rules (Paper I & II), Step-by-Step Guide & Rejection Fixes"
      >
        <p>
          Aspirants registering for the{" "}
          <strong>
            Central Teacher Eligibility Test (CTET) conducted by CBSE for Paper I (Classes
            I–V) and Paper II (Classes VI–VIII)
          </strong>{" "}
          on{" "}
          <a
            href="https://ctet.nic.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            ctet.nic.in
          </a>{" "}
          must upload scanned photograph and signature files that match the official CTET
          Information Bulletin specifications. Whether you are applying for Paper I alone,
          Paper II alone, or both Paper I and Paper II in a single registration form, CBSE
          applies the exact same physical dimensions, kilobyte boundaries, and JPG/JPEG file
          format checks before generating your confirmation page and admit card.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official CTET Photograph Rules (3.5 × 4.5 cm, 10–100 KB)
        </h3>
        <p>
          Per the CBSE CTET Information Bulletin, your uploaded photograph must be a recent
          color passport-style portrait measuring{" "}
          <strong>3.5 cm (width) × 4.5 cm (height)</strong>—matching{" "}
          <strong>350 × 450 pixels</strong> (or <strong>413 × 531 px</strong> at 300 DPI)—and
          exported in <strong>JPG/JPEG</strong> format strictly between{" "}
          <strong>10 KB and 100 KB</strong>. Use a plain white or light-colored background
          with balanced frontal lighting so there are no dark shadows across your face or behind
          your head. Look straight into the camera lens with both ears clearly visible, a
          relaxed neutral expression, and zero obstructions: caps, hats, scarves covering the
          face, and dark or tinted glasses are not permitted. If you wear prescription glasses,
          ensure both eyes remain sharp with no flash reflection on the lenses.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Official CTET Signature Rules (3.5 × 1.5 cm, 3–30 KB)
        </h3>
        <p>
          Your candidate signature must be written by you personally on clean, unruled white
          paper using either a <strong>black or blue ink pen</strong>, scanned or photographed
          flat from directly above, and saved as a genuine <strong>JPG/JPEG</strong> measuring{" "}
          <strong>3.5 cm × 1.5 cm</strong> (default <strong>350 × 150 pixels</strong>) strictly
          between <strong>3 KB and 30 KB</strong>. CBSE requires your natural running
          handwriting—signatures written in <strong>ALL CAPITAL / BLOCK letters</strong> or
          drawn digitally with a finger or mouse are treated as invalid. Keep your specimen
          identical to the signature you will write on the CTET attendance sheet inside the
          examination hall.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Paper I vs Paper II: Do CTET Upload Specs Change?
        </h3>
        <p>
          Candidates often ask whether appearing for both Paper I and Paper II requires two
          different photo or signature sizes. The answer is <strong>no</strong>: CBSE CTET
          collects a single registration profile per candidate where one{" "}
          <code>3.5 × 4.5 cm</code> (10–100 KB JPG) photograph and one{" "}
          <code>3.5 × 1.5 cm</code> (3–30 KB JPG) signature cover Paper I, Paper II, or the
          combined Paper I &amp; II option. If CBSE opens an image correction window after form
          submission, any flagged photo or signature can be re-uploaded using these same
          dimensions.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Step-by-Step: Resize CTET Photo &amp; Signature in Browser
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Prepare Passport Photo (Step 1):</strong> Upload your recent portrait in Step
            1, align your head and shoulders inside the locked <code>350 × 450 px</code>{" "}
            (3.5 × 4.5 cm) frame guide, keep Target Size around <strong>50 KB</strong> inside
            10–100 KB, and click <em>Download CTET Passport Photo JPG</em>.
          </li>
          <li>
            <strong>Prepare Signature (Step 2):</strong> Take an even, glare-free top-down
            photo of your signature on white unruled paper, tap <em>Brighten White Paper</em>{" "}
            to clean grey indoor shadows, crop tightly inside <code>350 × 150 px</code>{" "}
            (3.5 × 1.5 cm), confirm <strong>3–30 KB</strong>, and click{" "}
            <em>Download CTET Signature JPG</em>.
          </li>
          <li>
            <strong>Verify &amp; Upload on ctet.nic.in:</strong> Ensure the top tracker reads{" "}
            <strong>2/2 Ready</strong> before switching to the CBSE CTET portal so both files
            pass the instant upload validator on the first attempt.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Common Reasons CTET Applications Flag or Reject Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>KB limits exceeded or too small:</strong> Uncompressed phone portraits jump
            past 100 KB, while heavily cropped signatures can fall below 3 KB or exceed 30 KB on{" "}
            <code>ctet.nic.in</code>.
          </li>
          <li>
            <strong>Signature written in ALL CAPITAL letters or on ruled paper:</strong> Block
            lettering or notebook lines across the signature box frequently trigger image
            discrepancy notices during CBSE verification.
          </li>
          <li>
            <strong>Blurred, sideways, or cropped face:</strong> Cropping without locked
            3.5:4.5 proportions stretches facial features or cuts off the top of your head or
            ears.
          </li>
          <li>
            <strong>PNG/WebP screenshots or swapped files:</strong> Renaming a PNG screenshot
            to <code>.jpg</code> or uploading the photo inside the signature box leads to
            automatic rejection.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          6. Final Check Before Submitting Your CTET Form
        </h3>
        <p>
          Before clicking final submit on <code>ctet.nic.in</code>, open both downloaded
          files—<code>ctet-photo-350x450.jpg</code> (10–100 KB) and{" "}
          <code>ctet-signature-350x150.jpg</code> (3–30 KB)—to inspect sharpness, upright
          orientation, and clean white background contrast. Confirm the portal preview displays
          your face and signature clearly without distortion, and always cross-check the latest
          CTET Information Bulletin PDF for any cycle-specific updates. Everything in PhotoBhai
          processes 100% locally inside your browser memory with zero server uploads, keeping
          your personal photos strictly private on your own device.
        </p>
      </ExamToolSections>
    </div>
  );
}
