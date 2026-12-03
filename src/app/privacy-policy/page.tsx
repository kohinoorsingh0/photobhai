import type { Metadata } from "next";
import Link from "next/link";
import { ExamBreadcrumb } from "@/components/ExamToolSections";
import {
  breadcrumbJsonLd,
  serializeJsonLd,
  toolMetadata,
  type BreadcrumbItem,
} from "@/lib/seo";

const PAGE_TITLE = "Privacy Policy — PhotoBhai";
const PAGE_DESCRIPTION =
  "Read the PhotoBhai privacy policy. All photo, signature, and PDF tools run locally in your browser. Your files are never uploaded, stored, or shared online.";
const PAGE_SLUG = "/privacy-policy";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Privacy Policy", path: PAGE_SLUG },
];

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs font-semibold text-[#1F2937]/75">
          Last updated: 2026-12-03
        </p>

        <div className="mt-5 space-y-5 text-sm sm:text-base leading-relaxed text-[#1F2937]">
          <section>
            <h2 className="text-lg font-bold text-[#0F1530]">
              1. Your Photos, Signatures &amp; PDFs Never Leave Your Device
            </h2>
            <p className="mt-1.5">
              PhotoBhai is built as a 100% client-side web application. When you crop a
              passport photo, resize a signature, stamp your name and date, convert
              images to PDF, or re-save a PDF, all processing takes place locally inside
              your web browser. We do not upload, transmit, view, store, or back up any
              image, PDF, or salary input on any server.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0F1530]">
              2. Account &amp; Personal Information
            </h2>
            <p className="mt-1.5">
              PhotoBhai has no user accounts, no login system, and no database. We do not
              ask for your name, phone number, Aadhaar, or exam registration details to
              use any tool on this website.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0F1530]">
              3. Contact Form Messages
            </h2>
            <p className="mt-1.5">
              Our{" "}
              <Link href="/contact" className="font-bold text-[#0F1530] underline">
                Contact page
              </Link>{" "}
              opens a standard <code>mailto:</code> link in your own email app. We do
              not store contact submissions in a website database. If you choose to
              email us, we receive only the name, email address, and message you send so
              we can reply to your query.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0F1530]">
              4. Cookies, Analytics &amp; Advertising
            </h2>
            <p className="mt-1.5">
              Currently, PhotoBhai does not set tracking cookies, run third-party
              analytics, or display advertisements. If analytics or advertising services
              (such as Google AdSense) are added in the future to keep the site free,
              those services may use standard cookies or device identifiers subject to
              Google&apos;s privacy policies, and this Privacy Policy will be updated
              before any such scripts are enabled.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0F1530]">
              5. External Links
            </h2>
            <p className="mt-1.5">
              Tool pages include direct links to official examination portals (such as
              SSC, RRB, IBPS, UPSC, NTA, and state boards) so you can verify official
              notices. Once you leave PhotoBhai, those external websites operate under
              their own privacy policies.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
