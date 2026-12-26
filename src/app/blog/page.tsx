import type { Metadata } from "next";
import Link from "next/link";
import { formatArticleDate } from "@/components/ArticleLayout";
import { ExamBreadcrumb } from "@/components/ExamToolSections";
import { SITE_PAGES } from "@/lib/pages";
import {
  breadcrumbJsonLd,
  serializeJsonLd,
  toolMetadata,
  type BreadcrumbItem,
} from "@/lib/seo";

const PAGE_TITLE = "Exam Photo & Signature Guides";
const PAGE_DESCRIPTION =
  "Read free exam photo and signature guides to avoid SSC, UPSC, RRB, IBPS, and NEET form rejection. Check exact KB, pixels, and portal upload rules.";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: "/blog",
});

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Guides", path: "/blog" },
];

const articles = SITE_PAGES.filter(
  (page) => page.group === "blog" && page.slug !== "/blog"
);

export default function BlogIndexPage() {
  const breadcrumbSchema = breadcrumbJsonLd(breadcrumbs);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />

      <div>
        <ExamBreadcrumb items={breadcrumbs} />
        <section className="rounded-2xl border border-[#0F1530]/10 bg-white p-5 shadow-sm sm:p-7">
          <span className="inline-block rounded-full bg-[#C8F542] px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-[#0F1530]">
            Candidate Upload Guides
          </span>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-4xl">
            Exam Photo &amp; Signature Guides
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base leading-relaxed text-[#1F2937]">
            Practical step-by-step guides to help candidates follow official KB, pixel,
            background, and live-capture specifications so their exam forms never face
            upload rejection.
          </p>
        </section>
      </div>

      {articles.length === 0 ? (
        <section className="rounded-2xl border border-[#0F1530]/12 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-extrabold text-[#0F1530]">
            Exam Photo &amp; Signature Guides Coming Soon
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#1F2937]">
            Detailed upload checklists, common rejection fixes, and official specification
            breakdowns for SSC, RRB, IBPS, UPSC, Police, Defence, and NTA forms are being
            published here. Meanwhile, you can use any of our free browser-only resizers on
            the homepage.
          </p>
          <div className="mt-4">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center rounded-xl bg-[#C8F542] px-4 py-2 text-sm font-extrabold text-[#0F1530] hover:brightness-95"
            >
              Browse All 55 Tools →
            </Link>
          </div>
        </section>
      ) : (
        <section aria-labelledby="all-guides-heading">
          <h2
            id="all-guides-heading"
            className="mb-3 text-xl font-extrabold text-[#0F1530] sm:text-2xl"
          >
            All Photo &amp; Signature Guides
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={article.slug}
                className="group flex min-h-[156px] flex-col justify-between rounded-2xl border border-[#0F1530]/12 bg-white p-4 shadow-sm transition hover:border-[#0F1530] hover:shadow-md"
              >
                <div>
                  {article.publishedAt ? (
                    <time
                      dateTime={article.publishedAt}
                      className="inline-block rounded-full bg-[#C8F542] px-2.5 py-0.5 text-[11px] font-extrabold text-[#0F1530]"
                    >
                      {formatArticleDate(article.publishedAt)}
                    </time>
                  ) : null}
                  <h3
                    className={
                      article.publishedAt
                        ? "mt-2.5 text-base font-extrabold text-[#0F1530] group-hover:underline"
                        : "text-base font-extrabold text-[#0F1530] group-hover:underline"
                    }
                  >
                    {article.label}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#1F2937]">
                    {article.description}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-end text-xs font-extrabold text-[#0F1530]">
                  <span className="rounded-lg bg-[#FFF8EC] px-2.5 py-1 group-hover:bg-[#C8F542]">
                    Read guide →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
