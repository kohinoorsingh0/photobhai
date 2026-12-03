import dynamic from "next/dynamic";
import type { Metadata } from "next";
import ExamToolSections, {
  ExamBreadcrumb,
  type RelatedToolLink,
} from "@/components/ExamToolSections";
import { EXAM_PRESETS } from "@/lib/presets";
import { toolMetadata, type BreadcrumbItem, type FaqItem, type HowToStep } from "@/lib/seo";

const CompressPdfTool = dynamic(() => import("@/components/CompressPdfTool"), {
  loading: () => (
    <div className="rounded-2xl border border-[#0F1530]/15 bg-white p-8 text-center text-sm text-[#1F2937]">
      Loading PDF size reducer…
    </div>
  ),
});

const PAGE_TITLE = "Compress PDF to 200 KB Online — Free Tool";
const PAGE_DESCRIPTION =
  "Compress a PDF to 200 KB online for free for exam certificates and documents. Check the new size before you download. No signup, files stay in your browser.";
const PAGE_SLUG = "/compress-pdf-to-200kb";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const preset = EXAM_PRESETS["compress-pdf-200kb"];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "PDF Tools", path: "/#pdf-tools" },
  { name: "Compress PDF to 200 KB", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Select your target PDF limit (100 KB, 200 KB, or 300 KB)",
    text: "Keep 200 KB selected by default or choose 100 KB or 300 KB depending on the document upload limit in your exam notice.",
  },
  {
    name: "Upload your certificate or marksheet PDF",
    text: "Select or drag-and-drop your PDF file. PhotoBhai lazy-loads pdf-lib locally inside your browser without sending the file to any server.",
  },
  {
    name: "Compare original vs re-saved size honestly",
    text: "Check the Original Size and New Size cards. If structural re-saving reaches your target KB, click Download Re-Saved PDF; if the file stays above target, follow the tip to shrink source images first.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai Compress PDF to 200 KB is completely free with no watermarks, no daily limits, and no signup.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Your PDF is parsed, copied, and re-saved with compressed object streams completely inside your browser memory using client-side pdf-lib.",
  },
  {
    question: "Will my PDF lose quality?",
    answer:
      "Re-saving a PDF restructures metadata, removes unused objects, and enables PDF object streams without degrading your embedded text or vector crispness. Check the New Size card before downloading to verify how much your specific PDF shrank.",
  },
  {
    question: "What if my PDF stays above 200 KB?",
    answer:
      "If your PDF contains large uncompressed camera photos or multi-page high-DPI scans, structural re-saving alone cannot drop it under 200 KB, and PhotoBhai displays an honest warning instead of faking success. In that case, compress the source page images first using Compress Image to 20 KB / 100 KB and combine them with Image to PDF.",
  },
  {
    question: "Which exams need a 200 KB PDF?",
    answer:
      "Many Indian exam and counselling portals set PDF caps between 50 KB and 300 KB—including NTA NEET/CUET category or PwD certificates (often 50–300 KB), UPSC DAF/OTR documents, SSC/State PSC verification uploads, and scholarship portals (frequently 100–200 KB).",
  },
];

const specRows = [
  { label: "Target Limit Presets", value: "200 KB (default), 100 KB, and 300 KB" },
  { label: "Method", value: "Client-side PDF re-save (unused object cleanup + object streams via pdf-lib)" },
  { label: "Typical Portal Limits", value: "50 KB – 300 KB for caste, EWS, PwD, and marksheet PDFs" },
  { label: "Input / Output Format", value: "PDF (.pdf) — unencrypted documents" },
  { label: "Privacy", value: "100% browser-only — certificates never leave your device" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "Image to PDF",
    href: "/image-to-pdf",
    description: "Build a compact A4 PDF directly from JPG, PNG, or WebP document photos.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Shrink heavy scanned certificate images under 20, 50, 100, or 200 KB first.",
  },
  {
    title: "NEET Photo & Signature Resizer",
    href: "/neet-photo-signature-resizer",
    description: "Prepare NEET UG passport photo (10–200 KB), signature, and hand impressions.",
  },
  {
    title: "SSC Signature Resizer",
    href: "/ssc-signature-resizer",
    description: "Crop SSC CGL, CHSL, MTS & GD signatures to 140×60 px and 10–20 KB JPG.",
  },
];

export default function CompressPdfTo200KbPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        Compress PDF to 200 KB Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Re-save certificate and marksheet PDFs inside your browser to reduce file size
        and verify whether your document meets 100 KB, 200 KB, or 300 KB portal limits.
      </p>

      {/* Interactive Tool at Top */}
      <div className="mt-5">
        <CompressPdfTool />
      </div>

      <ExamToolSections
        preset={preset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Compress a Certificate PDF to 200 KB in Your Browser"
        howToDescription="Step-by-step guide to re-save an exam certificate or marksheet PDF locally and check whether it fits under 100 KB, 200 KB, or 300 KB."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with NTA, SSC, UPSC, or any exam board. Always verify exact PDF KB limits in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="Exam Form PDF Size Limits & Honest PDF Compression Guide (50–300 KB)"
      >
        <p>
          When applying for competitive exams, college counselling, or government
          scholarships in India, you often have to upload scanned copies of your caste
          certificate, EWS/income certificate, PwD certificate, Class 10 marksheet, or
          degree in <strong>PDF format</strong>. Unlike photo and signature slots
          that accept JPG files under 20–50 KB, certificate upload boxes on portals run
          by NTA (NEET UG, CUET), SSC, UPSC, and State PSCs commonly enforce PDF size
          limits between <strong>50 KB and 300 KB</strong>, with{" "}
          <strong>200 KB</strong> being one of the strictest and most common caps.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Why Exam Portals Enforce 50–300 KB PDF Limits
        </h3>
        <p>
          During peak application windows, recruitment boards handle lakhs of candidate
          uploads simultaneously. Allowing unoptimized 5 MB scanner PDFs would slow down
          application verification and admit card generation. Portals therefore place a
          200 KB or 300 KB ceiling on PDF uploads—large enough to read crisp text and
          registration numbers on a 1–2 page certificate, yet light enough for fast
          portal storage.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. How Certificate PDF Re-Saving Works (Zero Server Uploads)
        </h3>
        <p>
          When you drop a PDF into PhotoBhai above, the page lazy-loads{" "}
          <code>pdf-lib</code> directly inside your browser. Instead of uploading your
          private certificate to a remote server, PhotoBhai creates a clean PDF
          document, copies only the active pages (leaving behind orphaned edit history,
          duplicate fonts, and bloated uncompressed metadata), and writes the output
          using compressed PDF object streams. You immediately see the{" "}
          <strong>Original Size</strong> beside the <strong>New Size</strong> so you
          know the exact byte count before downloading.
        </p>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Select 100 KB, 200 KB, or 300 KB:</strong> Pick the ceiling stated
            in your active recruitment or counselling brochure.
          </li>
          <li>
            <strong>Upload your PDF:</strong> Tap <em>Choose PDF</em> or drag your file
            into the box. Processing takes less than a second on most single-page
            documents.
          </li>
          <li>
            <strong>Verify the New Size card:</strong> If the re-saved file shows a
            green badge (for example, <em>Within 200 KB target</em>), click{" "}
            <em>Download Re-Saved PDF</em> and upload it to your form.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. When PDF Re-Saving Cannot Reach 200 KB (Honest Limits)
        </h3>
        <p>
          Some PDFs shrink dramatically when re-saved—for instance, PDFs exported by
          older desktop scanner software or multi-edit office tools that embed megabytes
          of unreferenced objects and uncompressed cross-reference tables. However,{" "}
          <strong>if your PDF already consists of a huge 1 MB or 3 MB camera photo</strong>{" "}
          embedded as a single JPEG stream inside the page, lossless PDF re-saving
          alone cannot shrink that underlying photo below 200 KB without resampling the
          image pixels themselves.
        </p>
        <p>
          Unlike tools that pretend your file succeeded or silently corrupt fonts,
          PhotoBhai tells you plainly whenever the re-saved output stays above your
          chosen target: <em>&ldquo;This PDF could not be reduced to 200 KB — try a
          smaller source file.&rdquo;</em>
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Best Workaround If Your Scan Stays Over 200 KB
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Step A — Compress the original photo first:</strong> If you still
            have the JPG/PNG photo of your certificate on your phone, open{" "}
            <a
              href="/compress-image-to-20kb"
              className="underline font-semibold text-[#0F1530]"
            >
              Compress Image to 20 KB
            </a>{" "}
            and select <strong>100 KB</strong> (for 1–2 pages) or{" "}
            <strong>50 KB</strong> (for 3–4 pages).
          </li>
          <li>
            <strong>Step B — Rebuild into a clean A4 PDF:</strong> Drop those smaller
            JPGs into{" "}
            <a
              href="/image-to-pdf"
              className="underline font-semibold text-[#0F1530]"
            >
              Image to PDF
            </a>{" "}
            with <em>Compact Exam PDF</em> selected. Because the embedded image is
            already ~100 KB, the resulting A4 PDF typically lands well under 200 KB
            with sharp, readable certificate text.
          </li>
          <li>
            <strong>Step C — Avoid password-locked PDFs:</strong> Encrypted Aadhaar
            e-letters or locked bank statements should be unlocked or printed to a fresh
            image before compressing for exam uploads.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Scanner DPI Settings &amp; Document Privacy
        </h3>
        <p>
          If you are scanning paper certificates at a cyber cafe or home printer before
          uploading them to an exam portal, ask for <strong>150 DPI</strong> (dots per
          inch) rather than 600 DPI. Scanning at 600 DPI creates giant multi-megabyte
          files meant for poster printing, whereas 150 DPI keeps every stamp, QR code,
          and registration number crisp while naturally producing compact files that
          stay close to the 100–200 KB range.
        </p>
        <p>
          Always keep filenames simple with letters and numbers (for example,{" "}
          <code>caste-certificate.pdf</code>) and open the downloaded file once to
          confirm every page reads clearly before submitting. You can also test
          switching between the 100 KB, 200 KB, and 300 KB buttons above without
          re-uploading your file if your portal allows a slightly higher cap. Because
          PhotoBhai processes every PDF locally inside your browser using lazy-loaded{" "}
          <code>pdf-lib</code>, your income certificates, marksheets, and identity
          records never leave your phone or computer.
        </p>
      </ExamToolSections>
    </div>
  );
}
