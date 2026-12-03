import Link from "next/link";
import type { ExamPreset } from "@/lib/presets";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  howToJsonLd,
  serializeJsonLd,
  type BreadcrumbItem,
  type FaqItem,
  type HowToStep,
} from "@/lib/seo";

export interface RelatedToolLink {
  title: string;
  href: string;
  description: string;
}

interface ExamToolSectionsProps {
  preset: ExamPreset;
  breadcrumbs: BreadcrumbItem[];
  faqs: FaqItem[];
  howToName?: string;
  howToDescription?: string;
  howToSteps?: HowToStep[];
  disclaimer: string;
  relatedTools: RelatedToolLink[];
  specRows: Array<{ label: string; value: string }>;
  specHeading?: string;
  guideHeading: string;
  children: React.ReactNode;
}

export function ExamBreadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-3 text-xs sm:text-sm text-[#1F2937]">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              {idx > 0 && <span aria-hidden="true">/</span>}
              {isLast ? (
                <span className="font-semibold text-[#0F1530]">{item.name}</span>
              ) : (
                <Link
                  href={item.path}
                  className="underline decoration-[#0F1530]/30 underline-offset-2 hover:text-[#0F1530]"
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default function ExamToolSections({
  preset,
  breadcrumbs,
  faqs,
  howToName,
  howToDescription,
  howToSteps,
  disclaimer,
  relatedTools,
  specRows,
  specHeading,
  guideHeading,
  children,
}: ExamToolSectionsProps) {
  const faqSchema = faqJsonLd(faqs);
  const breadcrumbSchema = breadcrumbJsonLd(breadcrumbs);
  const howToSchema =
    howToName && howToDescription && howToSteps && howToSteps.length > 0
      ? howToJsonLd({
          name: howToName,
          description: howToDescription,
          steps: howToSteps,
        })
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      {howToSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(howToSchema) }}
        />
      )}

      {/* Spec Table */}
      <section className="mt-8 rounded-2xl border border-[#0F1530]/10 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-[#0F1530] sm:text-xl">
            {specHeading ?? `Official ${preset.examBody} Specification Summary`}
          </h2>
          <div className="text-xs text-[#1F2937]">
            <span>Last checked: </span>
            <time dateTime={preset.lastChecked} className="font-semibold text-[#0F1530]">
              {preset.lastChecked}
            </time>
            {" · "}
            <a
              href={preset.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0F1530] underline"
            >
              Official {preset.examBody} Portal
            </a>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#0F1530]/15 bg-[#FFF8EC]">
                <th className="px-3 py-2.5 font-bold text-[#0F1530]">Requirement</th>
                <th className="px-3 py-2.5 font-bold text-[#0F1530]">Official Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0F1530]/10">
              {specRows.map((row) => (
                <tr key={row.label}>
                  <td className="px-3 py-2.5 font-medium text-[#0F1530]">{row.label}</td>
                  <td className="px-3 py-2.5 text-[#1F2937]">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {preset.conflict && (
          <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-[#1F2937]">
            <p className="font-bold text-[#0F1530]">
              Notice Variation Alert ({preset.conflict.field})
            </p>
            <p className="mt-1">{preset.conflict.summary}</p>
            <ul className="mt-2 list-disc pl-5 space-y-1">
              {preset.conflict.variants.map((v) => (
                <li key={v.label}>
                  <span className="font-semibold">{v.label}:</span> {v.value}
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="mt-4 rounded-xl bg-[#FFF8EC] px-4 py-3 text-xs font-medium text-[#1F2937] border border-[#0F1530]/10">
          {disclaimer}
        </p>
      </section>

      {/* Guide Content (700–1,000 words) */}
      <article className="mt-8 rounded-2xl border border-[#0F1530]/10 bg-white p-5 shadow-sm sm:p-8">
        <h2 className="text-xl font-extrabold text-[#0F1530] sm:text-2xl">
          {guideHeading}
        </h2>
        <div className="mt-4 space-y-4 text-sm sm:text-base leading-relaxed text-[#1F2937]">
          {children}
        </div>
      </article>

      {/* 5 FAQs */}
      <section className="mt-8 rounded-2xl border border-[#0F1530]/10 bg-white p-5 shadow-sm sm:p-8">
        <h2 className="text-xl font-extrabold text-[#0F1530] sm:text-2xl">
          Frequently Asked Questions
        </h2>
        <div className="mt-4 space-y-3">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-xl border border-[#0F1530]/10 bg-[#FFF8EC]/60 p-4"
            >
              <h3 className="text-base font-bold text-[#0F1530]">{faq.question}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#1F2937]">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Tools */}
      <section className="mt-8 rounded-2xl border border-[#0F1530]/10 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-extrabold text-[#0F1530] sm:text-xl">
          Related Exam Document Tools
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {relatedTools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="flex min-h-[44px] flex-col justify-between rounded-xl border border-[#0F1530]/15 bg-[#FFF8EC]/50 p-4 transition hover:border-[#0F1530] hover:bg-[#C8F542]/20"
            >
              <span className="font-bold text-[#0F1530]">{tool.title}</span>
              <span className="mt-1 text-xs text-[#1F2937]">{tool.description}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
