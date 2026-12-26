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
  "PhotoBhai is built by Kohinoor in Karnal, Haryana to help candidates resize exam photos and signatures 100% in the browser with zero server uploads.";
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
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-10 space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd(breadcrumbs)),
        }}
      />

      <ExamBreadcrumb items={breadcrumbs} />

      <div className="rounded-2xl border border-[#0F1530]/10 bg-white p-6 shadow-sm sm:p-8">
        <span className="inline-block rounded-full bg-[#C8F542] px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-[#0F1530]">
          100% Browser-Only · Built in Karnal, Haryana
        </span>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
          About PhotoBhai
        </h1>

        <div className="mt-5 space-y-6 text-sm sm:text-base leading-relaxed text-[#1F2937]">
          <section className="space-y-2">
            <h2 className="text-lg font-extrabold text-[#0F1530] sm:text-xl">
              Who Made PhotoBhai &amp; Why
            </h2>
            <p>
              <strong>PhotoBhai</strong> was created by <strong>Kohinoor</strong>, a BCA Web
              Development student from <strong>Karnal, Haryana</strong>. While watching friends and
              exam aspirants around him fill out competitive exam forms, he saw the same frustration
              again and again: qualified candidates either got applications rejected over tiny KB or
              pixel mismatches, or had to pay cyber cafes just to resize a white-paper signature
              down to 10–20 KB.
            </p>
            <p>
              PhotoBhai solves that problem directly in the browser—for free, without signup,
              watermarks, or studio charges.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-extrabold text-[#0F1530] sm:text-xl">
              How It Works &amp; Why Browser-Only Matters for Privacy
            </h2>
            <p>
              Every tool on PhotoBhai runs <strong>100% inside your own web browser</strong> using
              standard HTML5 Canvas and client-side PDF processing. When you pick a file, all
              cropping, white-background brightening, Name &amp; Date stamping, and exact-KB JPEG
              compression happen right inside your phone or laptop memory.
            </p>
            <p>
              Your photographs, handwritten signatures, thumb impressions, and marksheet PDFs{" "}
              <strong>never upload to any remote server</strong>. Because exam uploads carry
              sensitive personal identity records used alongside Aadhaar and biometric hall checks,
              keeping every file strictly on your own device prevents unwanted storage, third-party
              access, or data leaks.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-extrabold text-[#0F1530] sm:text-xl">
              What PhotoBhai Offers
            </h2>
            <p>
              The site includes <strong>55 free browser tools</strong> tailored for SSC, UPSC,
              Railway (RRB), Banking (IBPS, SBI, RBI, LIC, NABARD), State Police, Teaching (CTET,
              REET, DSSSB, KVS, NVS), State PSC, Defence (Agniveer &amp; AFCAT), and Entrance (NEET,
              JEE Main, CUET UG) portals—alongside utility tools for 35×45 mm passport print sheets,
              PDF compression, and step-by-step{" "}
              <Link href="/blog" className="font-bold text-[#0F1530] underline">
                Exam Photo &amp; Signature Guides
              </Link>
              .
            </p>
          </section>

          <section className="space-y-2 rounded-xl border border-[#0F1530]/12 bg-[#FFF8EC] p-4 sm:p-5">
            <h2 className="text-base font-extrabold text-[#0F1530] sm:text-lg">
              Notification Accuracy &amp; Verification Note
            </h2>
            <p className="text-sm leading-relaxed text-[#1F2937]">
              Preset pixel and KB rules across PhotoBhai are verified against official exam
              notifications, and every exam tool page clearly lists its official source website and
              last-checked date (as well as live webcam capture alerts where boards no longer accept
              uploaded studio photos). Because examination boards occasionally revise document limits
              between cycles, candidates should always verify the exact specification table inside
              their active official notification PDF before final submission.
            </p>
          </section>

          <section className="space-y-3 pt-1">
            <h2 className="text-lg font-extrabold text-[#0F1530] sm:text-xl">
              Spotted an Outdated Spec?
            </h2>
            <p>
              If an exam board updates its KB limit, pixel ratio, or live-capture rule in a new
              circular, please report the correction on our{" "}
              <Link href="/contact" className="font-bold text-[#0F1530] underline">
                Contact page
              </Link>{" "}
              with a link to the official notice so the preset can be checked and updated cleanly.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center rounded-xl bg-[#C8F542] px-4 py-2 text-sm font-extrabold text-[#0F1530] hover:brightness-95"
              >
                Browse All 55 Tools →
              </Link>
              <Link
                href="/blog"
                className="inline-flex min-h-[44px] items-center rounded-xl border border-[#0F1530]/20 bg-[#FFF8EC] px-4 py-2 text-sm font-extrabold text-[#0F1530] hover:border-[#0F1530]"
              >
                Read Exam Guides
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
