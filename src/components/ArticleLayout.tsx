import Link from "next/link";
import { ExamBreadcrumb, type RelatedToolLink } from "@/components/ExamToolSections";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  serializeJsonLd,
  type BreadcrumbItem,
  type FaqItem,
} from "@/lib/seo";

interface ArticleLayoutProps {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  faqs: FaqItem[];
  relatedTools: RelatedToolLink[];
  children: React.ReactNode;
}

export function formatArticleDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export default function ArticleLayout({
  title,
  description,
  slug,
  publishedAt,
  faqs,
  relatedTools,
  children,
}: ArticleLayoutProps) {
  const breadcrumbs: BreadcrumbItem[] = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/blog" },
    { name: title, path: slug },
  ];

  const articleSchema = articleJsonLd({
    headline: title,
    description,
    slug,
    datePublished: publishedAt,
  });
  const faqSchema = faqJsonLd(faqs);
  const breadcrumbSchema = breadcrumbJsonLd(breadcrumbs);
  const displayDate = formatArticleDate(publishedAt);

  return (
    <div className="mx-auto max-w-[720px] px-4 py-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />

      <ExamBreadcrumb items={breadcrumbs} />

      <article className="rounded-2xl border border-[#0F1530]/12 bg-white p-5 shadow-sm sm:p-8">
        <header className="border-b border-[#0F1530]/10 pb-4">
          <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-[#0F1530] sm:text-3xl">
            {title}
          </h1>
          <p className="mt-2.5 text-sm font-medium text-[#1F2937]/85">
            By <span className="font-bold text-[#0F1530]">Kohinoor</span> ·{" "}
            <time dateTime={publishedAt}>{displayDate}</time>
          </p>
        </header>

        <div className="mt-6 space-y-4 text-base leading-7 text-[#1F2937] [&_h2]:pt-4 [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:text-[#0F1530] [&_h3]:pt-3 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-[#0F1530] [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-2 [&_a]:font-semibold [&_a]:text-[#0F1530] [&_a]:underline [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm [&_th]:bg-[#FFF8EC] [&_th]:text-left [&_th]:p-2.5 [&_th]:font-bold [&_th]:text-[#0F1530] [&_th]:border [&_th]:border-[#0F1530]/15 [&_td]:p-2.5 [&_td]:border [&_td]:border-[#0F1530]/15">
          {children}
        </div>
      </article>

      {faqs.length > 0 ? (
        <section
          aria-labelledby="article-faq-heading"
          className="mt-8 rounded-2xl border border-[#0F1530]/12 bg-white p-5 shadow-sm sm:p-6"
        >
          <h2
            id="article-faq-heading"
            className="text-xl font-extrabold text-[#0F1530]"
          >
            Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-3">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-xl border border-[#0F1530]/10 bg-[#FFF8EC]/60 p-4"
              >
                <h3 className="text-sm font-extrabold text-[#0F1530] sm:text-base">
                  {faq.question}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#1F2937]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {relatedTools.length > 0 ? (
        <section
          aria-labelledby="article-related-tools-heading"
          className="mt-8 rounded-2xl border border-[#0F1530]/12 bg-white p-5 shadow-sm sm:p-6"
        >
          <h2
            id="article-related-tools-heading"
            className="text-lg font-extrabold text-[#0F1530] sm:text-xl"
          >
            Related Tools
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {relatedTools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group flex flex-col justify-between rounded-xl border border-[#0F1530]/12 bg-[#FFF8EC]/60 p-4 transition hover:border-[#0F1530] hover:bg-white"
              >
                <div>
                  <h3 className="text-sm font-extrabold text-[#0F1530] group-hover:underline">
                    {tool.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#1F2937]">
                    {tool.description}
                  </p>
                </div>
                <span className="mt-3 inline-block self-end rounded-lg bg-white px-2.5 py-1 text-xs font-extrabold text-[#0F1530] group-hover:bg-[#C8F542]">
                  Open Tool →
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <div className="mt-8">
        <Link
          href="/blog"
          className="inline-flex min-h-[44px] items-center rounded-xl bg-[#C8F542] px-4 py-2 text-sm font-extrabold text-[#0F1530] shadow-sm transition hover:brightness-95"
        >
          ← Back to all Guides
        </Link>
      </div>
    </div>
  );
}
