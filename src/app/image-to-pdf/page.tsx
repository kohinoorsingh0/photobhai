import dynamic from "next/dynamic";
import type { Metadata } from "next";
import ExamToolSections, {
  ExamBreadcrumb,
  type RelatedToolLink,
} from "@/components/ExamToolSections";
import { EXAM_PRESETS } from "@/lib/presets";
import { toolMetadata, type BreadcrumbItem, type FaqItem, type HowToStep } from "@/lib/seo";

const ImageToPdfTool = dynamic(() => import("@/components/ImageToPdfTool"), {
  loading: () => (
    <div className="rounded-2xl border border-[#0F1530]/15 bg-white p-8 text-center text-sm text-[#1F2937]">
      Loading Image to PDF converter…
    </div>
  ),
});

const PAGE_TITLE = "Image to PDF Converter Online — Free & Fast";
const PAGE_DESCRIPTION =
  "Convert JPG and PNG images to PDF online for free. Combine many images into one A4 PDF in seconds. No signup, your files never leave your browser. Try it now.";
const PAGE_SLUG = "/image-to-pdf";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const preset = EXAM_PRESETS["image-to-pdf"];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "PDF Tools", path: "/#pdf-tools" },
  { name: "Image to PDF", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Select one or more JPG, PNG, or WebP images",
    text: "Tap Choose Images or drag your certificate, marksheet, or ID photos into the upload box. You can add more images anytime.",
  },
  {
    name: "Arrange the page order",
    text: "Use the Up and Down buttons (or drag items on desktop) to set Page 1, Page 2, and so on in the exact sequence your form requires.",
  },
  {
    name: "Choose Compact Exam PDF or High Clarity Print",
    text: "Keep Compact Exam PDF selected for smaller exam portal uploads, or choose High Clarity Print if no strict KB limit applies.",
  },
  {
    name: "Convert and download your A4 PDF",
    text: "Tap Convert Images to A4 PDF. Each image fits neatly inside an A4 page (210×297 mm) and downloads straight to your device.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai Image to PDF Converter is 100% free with unlimited pages, no watermarks, and no registration.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Images are converted and assembled into a PDF inside your browser using client-side jsPDF. Your documents never leave your phone or laptop.",
  },
  {
    question: "How many images can I combine?",
    answer:
      "You can combine multiple JPG, PNG, and WebP pages—such as Class 10 marksheet, Class 12 certificate, caste/EWS certificate, and photo ID—into a single multi-page PDF without artificial page caps.",
  },
  {
    question: "Will the PDF be A4 size?",
    answer:
      "Yes. Every image is centered and scaled proportionally inside standard ISO A4 dimensions (210 × 297 mm portrait or 297 × 210 mm landscape for wide scans) with clean white margins.",
  },
  {
    question: "Can I use this for exam document uploads?",
    answer:
      "Yes. It is designed specifically for UPSC, SSC, State PSC, NEET, and college counselling document uploads. If your portal enforces a strict KB limit like 200 KB or 300 KB, check the downloaded PDF size and run it through our Compress PDF to 200 KB tool if needed.",
  },
];

const specRows = [
  { label: "Supported Inputs", value: "JPG, JPEG, PNG, WebP (single or multiple pages)" },
  { label: "Output Format", value: "Standard PDF (.pdf)" },
  { label: "Page Size", value: "ISO A4 (210 × 297 mm portrait / 297 × 210 mm landscape auto-fit)" },
  { label: "Background Handling", value: "Clean white (#FFFFFF) canvas fill for transparent PNGs" },
  { label: "Privacy", value: "100% client-side jsPDF generation — zero server uploads" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "Compress PDF to 200 KB",
    href: "/compress-pdf-to-200kb",
    description: "Reduce multi-page PDF documents under 200 KB for strict government portal uploads.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress individual JPG/PNG photos to 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Crop 35×45 mm (413×531 px) passport photos and export an 8-photo 4×6 print sheet.",
  },
  {
    title: "White Background Photo Maker",
    href: "/white-background-photo-maker",
    description: "Brighten background and adjust contrast on dull smartphone document or portrait photos.",
  },
];

export default function ImageToPdfPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        Image to PDF Converter Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Combine one or many JPG, PNG, and WebP photos into a clean A4 PDF directly
        inside your browser—free, fast, and private.
      </p>

      {/* Interactive Tool at Top */}
      <div className="mt-5">
        <ImageToPdfTool />
      </div>

      <ExamToolSections
        preset={preset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Convert JPG and PNG Images to an A4 PDF"
        howToDescription="Step-by-step guide to upload multiple exam document photos, arrange their order, and export one A4 PDF inside your browser."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with any exam authority. Always verify the maximum PDF KB limit and required page order in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="How to Convert Exam Document Photos into an A4 PDF"
      >
        <p>
          Almost every government exam portal, counselling registration, scholarship
          form, and university admission system asks candidates to merge phone photos of
          their Class 10 marksheet, Class 12 certificate, graduation degree, caste or
          EWS certificate, and photo ID into a single <strong>PDF file</strong>.
          Uploading raw phone photos separately causes form errors, and installing
          heavy scanner apps often adds unwanted watermarks across your certificates.
          PhotoBhai&apos;s Image to PDF Converter combines your JPG, PNG, and WebP
          images into one crisp A4 PDF right inside your browser without uploading
          sensitive documents to any server.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Step-by-Step: Make an Exam Document PDF
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Capture clear photos in daylight:</strong> Place each certificate
            or marksheet flat on a contrasting table near window light and shoot
            straight from above without flash glare.
          </li>
          <li>
            <strong>Upload all pages together (or add more):</strong> Tap{" "}
            <em>Choose Images</em> above and select your files. Even if you forgot one
            page, tap <em>+ Add More Images</em> at the top right without starting over.
          </li>
          <li>
            <strong>Reorder pages cleanly:</strong> Check the numbered page badges (1,
            2, 3…) and use the <code>↑</code> and <code>↓</code> buttons on mobile—or
            drag rows on desktop—so front and back sides of an ID or multi-page
            marksheets appear in the right reading order.
          </li>
          <li>
            <strong>Generate and inspect your A4 PDF:</strong> Click{" "}
            <em>Convert Images to A4 PDF</em>. The status bar immediately prints the
            exact page count and downloaded file size in KB.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. How to Change Page Order Without Re-Uploading
        </h3>
        <p>
          When you select multiple files from a phone gallery at once, Android and iOS
          sometimes sort them by timestamp in reverse order. Instead of deleting and
          re-selecting files one by one, use the large 44px Up (<code>↑</code>) and
          Down (<code>↓</code>) buttons beside each thumbnail to move any certificate
          up or down instantly, or tap <code>✕</code> to drop an accidental duplicate
          photo before building the PDF.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. What &ldquo;A4 Fit&rdquo; Means and Why Portals Prefer It
        </h3>
        <p>
          Smartphone photos come in tall 16:9 or 4:3 screen ratios, while office
          scanners output standard <strong>ISO A4 (210 × 297 mm)</strong> pages. If an
          image-to-PDF tool simply pastes raw pixel widths into a PDF, Page 1 can appear
          tiny while Page 2 appears three times wider when a verification officer opens
          it. PhotoBhai automatically scales every image proportionally onto uniform A4
          pages with a balanced 8 mm white margin—choosing portrait A4 for vertical
          certificates and landscape A4 for wide horizontal scans—so nothing gets
          cropped or stretched.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. How to Check PDF Size (and Shrink Under 200 KB or 300 KB)
        </h3>
        <p>
          Most Indian exam portals (including UPSC DAF, State PSC, NTA counselling,
          and banking document verification) cap PDF uploads at <strong>200 KB</strong>,{" "}
          <strong>300 KB</strong>, or <strong>500 KB</strong>. As soon as your PDF
          downloads, PhotoBhai shows the exact KB size right above the green button.
          Because we also cap oversized 12-megapixel phone images neatly before
          embedding them, a 1-to-2 page PDF created in <em>Compact Exam PDF</em> mode
          often lands cleanly under 200–300 KB on the first try.
        </p>
        <p>
          If you combined 4 or more dense pages and your downloaded PDF weighs 450 KB
          while your portal demands 200 KB or less, open our{" "}
          <a
            href="/compress-pdf-to-200kb"
            className="underline font-semibold text-[#0F1530]"
          >
            Compress PDF to 200 KB
          </a>{" "}
          tool right after downloading to compact the PDF structure locally in seconds.
          Because both tools run 100% inside your browser using lazy-loaded{" "}
          <code>jsPDF</code> and <code>pdf-lib</code>, your marksheets and identity
          cards stay private on your own device from start to finish.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Common Exam PDF Upload Errors &amp; Quick Fixes
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Transparent PNG turning black:</strong> Some mobile screenshot
            editors export transparent PNGs that turn solid black inside PDF viewers.
            PhotoBhai always fills a crisp white background under every page before
            embedding it into your A4 PDF.
          </li>
          <li>
            <strong>Sideways or upside-down scans:</strong> Smartphone photos taken
            sideways rely on EXIF rotation tags that older government portals ignore.
            Drawing each photo onto an HTML5 Canvas bakes the correct upright
            orientation permanently into the PDF page.
          </li>
          <li>
            <strong>File name rejection on older portals:</strong> Avoid spaces or
            special characters like <code>#</code> or <code>&amp;</code> when renaming
            your downloaded PDF before upload—simple names such as{" "}
            <code>marksheet.pdf</code> or <code>certificate.pdf</code> upload smoothly
            on every portal.
          </li>
          <li>
            <strong>Exceeding strict KB limits:</strong> If you combine many pages,
            switch to <em>Compact Exam PDF</em> mode or pass the finished file through
            our 200 KB PDF compressor before final submission.
          </li>
        </ul>
      </ExamToolSections>
    </div>
  );
}
