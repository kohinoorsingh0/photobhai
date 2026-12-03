import type { Metadata } from "next";
import Link from "next/link";
import { ExamBreadcrumb } from "@/components/ExamToolSections";
import {
  breadcrumbJsonLd,
  serializeJsonLd,
  toolMetadata,
  type BreadcrumbItem,
} from "@/lib/seo";

const PAGE_TITLE = "About PhotoBhai — Browser-Only Exam Tools";
const PAGE_DESCRIPTION =
  "Learn how PhotoBhai helps Indian exam applicants resize signatures, photos, and PDFs 100% inside the browser with zero server uploads and no signup required.";
const PAGE_SLUG = "/about";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "About", path: PAGE_SLUG },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd(breadcrumbs)),
        }}
      />

      <ExamBreadcrumb items={breadcrumbs} />

      <div className="rounded-2xl border border-[#0F1530]/10 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
          About PhotoBhai
        </h1>

        <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-[#1F2937]">
          <p>
            <strong>PhotoBhai</strong> is a free, browser-based utility built for
            students and job applicants filling out Indian competitive examination and
            government recruitment forms. Every portal—whether SSC, RRB, IBPS, SBI,
            UPSC, NTA NEET, Bihar Police, UP Police, or HSSC CET—enforces strict pixel
            dimensions and narrow KB file-size ranges. Submitting an image that is even
            one kilobyte too large or too small can block your form right before a
            deadline.
          </p>
          <p>
            Instead of forcing you to install heavy apps or upload personal photos and
            signatures onto unknown remote servers,{" "}
            <strong>every single tool on PhotoBhai runs 100% inside your browser</strong>{" "}
            using standard HTML5 Canvas and client-side PDF libraries. When you select
            a photo, handwritten signature, thumb impression, or certificate PDF, the
            file stays in your own phone or computer memory from start to finish. There
            is no backend server, no database, no login, and no personal data
            collection.
          </p>
          <p>
            PhotoBhai focuses on practical, exam-specific rules checked directly against
            official recruitment notices. For example, portals like SSC, RRB, and UP
            Police now capture photographs live via webcam inside their own forms and
            require only a clean signature file—so our pages highlight that upfront
            instead of misleading you. Where different websites publish conflicting
            pixel or KB numbers, we state the conflict clearly and remind you to verify
            your exact notification PDF before submitting.
          </p>
          <p>
            All tools are provided completely free with no watermarks. If you notice an
            updated specification in a new official notification, please let us know on
            our{" "}
            <Link
              href="/contact"
              className="font-bold text-[#0F1530] underline"
            >
              Contact page
            </Link>{" "}
            so we can verify and update the preset promptly.
          </p>
        </div>
      </div>
    </div>
  );
}
