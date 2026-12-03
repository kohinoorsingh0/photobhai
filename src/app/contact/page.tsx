import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { ExamBreadcrumb } from "@/components/ExamToolSections";
import {
  breadcrumbJsonLd,
  serializeJsonLd,
  toolMetadata,
  type BreadcrumbItem,
} from "@/lib/seo";

const PAGE_TITLE = "Contact PhotoBhai — Report an Issue";
const PAGE_DESCRIPTION =
  "Contact PhotoBhai to report an outdated exam specification, broken link, or bug. Send a quick message directly from your email app with no account required.";
const PAGE_SLUG = "/contact";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Contact", path: PAGE_SLUG },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd(breadcrumbs)),
        }}
      />

      <ExamBreadcrumb items={breadcrumbs} />

      <div className="rounded-2xl border border-[#0F1530]/10 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
          Contact PhotoBhai
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
          Found an updated exam notification rule, a typo, or a bug on mobile? Fill out
          the form below—submitting opens your default email app directly with no
          server storage.
        </p>

        <div className="mt-6">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
