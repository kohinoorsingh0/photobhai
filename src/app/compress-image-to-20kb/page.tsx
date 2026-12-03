import dynamic from "next/dynamic";
import type { Metadata } from "next";
import ExamToolSections, {
  ExamBreadcrumb,
  type RelatedToolLink,
} from "@/components/ExamToolSections";
import { EXAM_PRESETS } from "@/lib/presets";
import { toolMetadata, type BreadcrumbItem, type FaqItem, type HowToStep } from "@/lib/seo";

const CompressImageTool = dynamic(() => import("@/components/CompressImageTool"), {
  loading: () => (
    <div className="rounded-2xl border border-[#0F1530]/15 bg-white p-8 text-center text-sm text-[#1F2937]">
      Loading exact-KB image compressor…
    </div>
  ),
});

const PAGE_TITLE = "Compress Image to 20 KB Online — Free Tool";
const PAGE_DESCRIPTION =
  "Compress any image to exactly 20 KB online for free. Make 50 KB, 100 KB and 200 KB versions too. No signup, your files never leave your browser. Try it now.";
const PAGE_SLUG = "/compress-image-to-20kb";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const preset = EXAM_PRESETS["compress-20kb"];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Photo Tools", path: "/#photo-tools" },
  { name: "Compress Image to 20 KB", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Pick your target KB size (20, 50, 100, or 200 KB)",
    text: "Keep 20 KB selected by default or tap 50 KB, 100 KB, or 200 KB (or type a custom KB limit) matching your application portal.",
  },
  {
    name: "Upload any JPG, PNG, or WebP image",
    text: "Choose or drag-and-drop your photo, signature, or scanned document. Everything runs locally in your browser without server uploads.",
  },
  {
    name: "Review original vs compressed size and % saved",
    text: "Binary-search JPEG compression adjusts quality (and scales large photos down only if required) so the final file stays strictly at or under your KB cap.",
  },
  {
    name: "Download the compressed JPG",
    text: "Tap Download 20 KB JPG (or your selected KB target) and upload the ready file to your exam or job portal.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai's exact-KB image compressor is completely free to use with unlimited files, no registration, and no watermarks.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. All JPEG quality binary search and canvas resizing runs inside your browser on your phone or computer. Your photos and documents never touch any server.",
  },
  {
    question: "Will my photo lose quality at 20 KB?",
    answer:
      "PhotoBhai uses binary-search JPEG optimization to keep the highest possible quality that still fits under 20 KB. For small passport photos and signatures (such as 140×60 or 276×354 px), 20 KB remains very sharp; for huge 12 MP camera photos, dimensions are scaled smoothly so text and faces stay clear.",
  },
  {
    question: "Can I compress to 50 KB, 100 KB or 200 KB too?",
    answer:
      "Yes. Right at the top of the tool you can switch in one tap between 20 KB, 50 KB, 100 KB, and 200 KB—or enter any custom KB target—on the same page without opening separate tools.",
  },
  {
    question: "Which exams need a 20 KB photo?",
    answer:
      "Many Indian exam and recruitment portals use 20 KB or 10–20 KB limits: SSC signatures require 10–20 KB, IBPS and SBI signatures require 10–20 KB, Bihar Police photos and signatures require 15–25 KB (20 KB sits right in the middle), and several state job portals cap passport photos at 20–50 KB.",
  },
];

const specRows = [
  { label: "20 KB Target", value: "SSC signature (10–20 KB), IBPS signature (10–20 KB), Bihar Police (15–25 KB)" },
  { label: "50 KB Target", value: "IBPS/SBI photo (20–50 KB), RRB signature (30–49 KB), UPSC photo/sig (20–300 KB / <50 KB)" },
  { label: "100 KB Target", value: "NEET/CUET signatures & small document scans (often ≤100 KB)" },
  { label: "200 KB Target", value: "NEET passport photo (10–200 KB), certificate/ID card JPG scans" },
  { label: "Supported Inputs", value: "JPG, JPEG, PNG, WebP (converted to clean JPG on white fill)" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "SSC Signature Resizer",
    href: "/ssc-signature-resizer",
    description: "Crop 140×60 px SSC CGL, CHSL, MTS & GD signatures within 10–20 KB JPG.",
  },
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Crop 35×45 mm (413×531 px) passport photos and export an 8-photo 4×6 print sheet.",
  },
  {
    title: "White Background Photo Maker",
    href: "/white-background-photo-maker",
    description: "Brighten background and adjust contrast on dull smartphone passport photos.",
  },
  {
    title: "Image to PDF",
    href: "/image-to-pdf",
    description: "Convert compressed JPG/PNG certificates or marksheets into one clean PDF.",
  },
];

export default function CompressImage20KbPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        Compress Image to Exactly 20 KB Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Shrink any JPG, PNG, or WebP photo or signature strictly under 20 KB—or switch
        to 50 KB, 100 KB, or 200 KB in one tap—without uploading your file.
      </p>

      {/* Interactive Tool at Top */}
      <div className="mt-5">
        <CompressImageTool />
      </div>

      <ExamToolSections
        preset={preset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Compress an Image to 20 KB, 50 KB, 100 KB, or 200 KB"
        howToDescription="Step-by-step instructions to reduce image file size accurately under 20 KB, 50 KB, 100 KB, or 200 KB inside your browser."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with SSC, IBPS, RRB, UPSC, NTA, or any recruitment portal. Always verify exact KB and pixel requirements in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="How Exact-KB Compression Works (20 KB vs 50 KB vs 100 KB vs 200 KB)"
      >
        <p>
          Modern smartphone cameras capture photos that easily weigh 3 MB to 8 MB
          (3,000–8,000 KB). Yet Indian government exam portals, scholarship forms,
          banking applications, and job boards enforce strict upload caps like{" "}
          <strong>20 KB</strong>, <strong>50 KB</strong>, <strong>100 KB</strong>, or{" "}
          <strong>200 KB</strong>. Using a random compressor that only offers
          &ldquo;Low / Medium / High&rdquo; presets leaves you guessing: a photo comes
          out at 24 KB when the limit is 20 KB, forcing you to compress twice and lose
          detail. PhotoBhai solves this using <strong>binary-search JPEG compression</strong>{" "}
          inside your browser so your image lands right below your chosen KB limit on the
          first attempt.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Why Exact KB Matters for Exam Forms &amp; Job Portals
        </h3>
        <p>
          Automated form validators check file size in bytes before your image even
          reaches a human reviewer. If a signature slot says &ldquo;maximum 20 KB&rdquo;
          and your JPG is 20.4 KB, the upload button throws a red error immediately. On
          the other hand, squeezing an image blindly down to 4 KB makes signatures
          pixelated and triggers minimum-size rejections on portals like Bihar Police
          (15–25 KB) or IBPS (10–20 KB for signatures, 20–50 KB for photos). Reaching 1–2
          KB below the target ceiling preserves maximum visual clarity while guaranteeing
          the validator accepts your file.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. How Quality Stays Sharp at Low KB Targets
        </h3>
        <p>
          Instead of picking one fixed low JPEG quality like 20% for every photo,
          PhotoBhai tests multiple quality levels between 5% and 98% in a fast 14-step
          binary search on an HTML5 Canvas. That finds the <strong>highest possible
          JPEG quality</strong> whose encoded byte size stays under your target KB.
        </p>
        <p>
          If you upload a very large 12-megapixel camera image and ask for{" "}
          <strong>20 KB</strong>, no single quality setting at 4000×3000 px can fit
          into 20 KB cleanly. In that case, PhotoBhai automatically scales the canvas
          down smoothly until JPEG quality and pixel resolution balance cleanly—keeping
          faces, eyes, and handwriting crisp without ugly block artifacts. Also, if your
          input was a transparent PNG, PhotoBhai fills a solid white background first so
          transparent regions never turn black when converted to JPG.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. When to Choose 20 KB vs 50 KB vs 100 KB vs 200 KB
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>20 KB (default):</strong> Ideal for handwritten signatures on SSC
            CGL/CHSL/MTS/GD (10–20 KB), IBPS &amp; SBI Clerk/PO signatures (10–20 KB),
            and Bihar Police photo/signature uploads (15–25 KB, where 18–20 KB sits
            safely in the center).
          </li>
          <li>
            <strong>50 KB:</strong> Best for passport-size photographs on IBPS/SBI
            banking portals (20–50 KB), UP Police photo/signature limits, and RRB
            signatures (30–49 KB — choose custom <code>45 KB</code> for RRB!).
          </li>
          <li>
            <strong>100 KB:</strong> Great for left-thumb impressions, handwritten
            declarations, small scanned certificates, or State PSC photo uploads that
            allow up to 100 KB with crisp detail.
          </li>
          <li>
            <strong>200 KB:</strong> Recommended for NEET UG passport/postcard
            photographs (10–200 KB), Aadhaar/ID card JPG uploads, and mark-sheet scans
            where small printed numbers and QR codes must remain readable.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Tips Before Compressing Your Exam Photo or Document
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Crop away empty margins first:</strong> Removing extra background
            wall or desk around a signature or certificate lets the actual text use
            more of your 20 KB or 50 KB budget.
          </li>
          <li>
            <strong>Check whether fixed pixels are required:</strong> This tool keeps
            your original aspect ratio and reduces KB size. If an exam also enforces an
            exact pixel frame (like 140×60 px for SSC or 35×45 mm for passport), use
            the dedicated exam resizer linked below.
          </li>
          <li>
            <strong>Convert PNG/WebP screenshots safely:</strong> Phone screenshots and
            WhatsApp forwards often save as <code>.png</code> or <code>.webp</code>,
            which government portals reject even when the file size is under 20 KB.
            PhotoBhai automatically renders onto a clean white background and exports a
            genuine <code>.jpg</code> file compatible with every Indian recruitment
            website.
          </li>
          <li>
            <strong>Verify the output in the summary card:</strong> Always confirm the
            Compressed Size reads strictly below your portal&apos;s maximum KB limit
            and glance at the preview image to ensure text or facial features remain
            clear before downloading.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Privacy First: Zero Server Uploads
        </h3>
        <p>
          Admit cards, Aadhaar scans, marksheets, and passport photos contain sensitive
          personal data. Unlike server-side compressors that upload your image to an
          external cloud bucket before shrinking it, PhotoBhai performs every canvas
          resize and JPEG quality pass locally inside your device&apos;s own browser
          memory. You can keep switching between 20 KB, 50 KB, 100 KB, and 200 KB as
          many times as needed with instant previews and zero network transfer.
        </p>
      </ExamToolSections>
    </div>
  );
}
