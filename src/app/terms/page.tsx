import type { Metadata } from "next";
import { ExamBreadcrumb } from "@/components/ExamToolSections";
import {
  breadcrumbJsonLd,
  serializeJsonLd,
  toolMetadata,
  type BreadcrumbItem,
} from "@/lib/seo";

const PAGE_TITLE = "Terms of Use — PhotoBhai";
const PAGE_DESCRIPTION =
  "Read the PhotoBhai terms of use. All exam photo, signature, and PDF tools are free as-is. Always verify dimensions and KB limits in your official notice.";
const PAGE_SLUG = "/terms";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Terms of Use", path: PAGE_SLUG },
];

export default function TermsPage() {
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
          Terms of Use
        </h1>
        <p className="mt-2 text-xs font-semibold text-[#1F2937]/75">
          Last updated: 2026-12-03
        </p>

        <div className="mt-5 space-y-5 text-sm sm:text-base leading-relaxed text-[#1F2937]">
          <section>
            <h2 className="text-lg font-bold text-[#0F1530]">
              1. Non-Affiliation Disclaimer
            </h2>
            <p className="mt-1.5 font-semibold text-[#0F1530]">
              PhotoBhai is not affiliated with SSC / UPSC / RRB / NTA or any exam body.
            </p>
            <p className="mt-1.5">
              All exam names, acronyms, and portal references on this site are used
              strictly for informational guidance so applicants can prepare properly
              sized files.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0F1530]">
              2. Free, As-Is Service
            </h2>
            <p className="mt-1.5">
              All image resizers, PDF converters, and calculators on PhotoBhai are
              provided free of charge on an &ldquo;as-is&rdquo; and
              &ldquo;as-available&rdquo; basis without warranties of any kind.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0F1530]">
              3. Applicant Responsibility
            </h2>
            <p className="mt-1.5">
              Official exam specifications (pixel dimensions, KB limits, name/date
              stamps, and live-capture rules) can change between recruitment cycles. You
              are solely responsible for verifying the exact requirements in your
              official notification PDF and inspecting your downloaded file before
              submitting any application.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0F1530]">
              4. Estimate-Only Calculators
            </h2>
            <p className="mt-1.5">
              The 8th Pay Commission Salary Calculator provides hypothetical scenario
              estimates only and does not represent official government pay fixation.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
