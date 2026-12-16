import HomeToolDirectory, {
  type HomeToolGroup,
} from "@/components/HomeToolDirectory";
import { SITE_PAGES, type PageGroup } from "@/lib/pages";

const GROUP_SECTIONS: ReadonlyArray<{
  group: Exclude<PageGroup, "home" | "legal">;
  heading: string;
}> = [
  { group: "ssc", heading: "SSC & UPSC Tools" },
  { group: "railway", heading: "Railway Tools" },
  { group: "banking", heading: "Banking Tools" },
  { group: "state-police", heading: "Police Tools" },
  { group: "teaching", heading: "Teaching Tools" },
  { group: "state-psc", heading: "PSC & State Exam Tools" },
  { group: "defence", heading: "Defence Tools" },
  { group: "entrance", heading: "Entrance Exam Tools" },
  { group: "photo-tools", heading: "Photo Tools" },
  { group: "pdf-tools", heading: "PDF & Compress Tools" },
  { group: "calculators", heading: "Calculators" },
];

const toolPages = SITE_PAGES.filter(
  (page) => page.group !== "home" && page.group !== "legal"
);

const toolGroups: HomeToolGroup[] = GROUP_SECTIONS.map(({ group, heading }) => ({
  id: group,
  heading,
  items: toolPages.filter((page) => page.group === group),
})).filter((section) => section.items.length > 0);

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8 space-y-8">
      {/* Compact Hero */}
      <section className="rounded-2xl border border-[#0F1530]/10 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-block rounded-full bg-[#C8F542] px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-[#0F1530]">
            100% Browser-Only · Free · No Signup
          </span>
          <span className="inline-block rounded-full bg-[#FFF8EC] border border-[#0F1530]/15 px-3 py-1 text-xs font-bold text-[#0F1530]">
            Files Never Leave Your Device
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-4xl">
          PhotoBhai — Exam Photo &amp; Signature Resizer
        </h1>
        <p className="mt-2 max-w-2xl text-sm sm:text-base leading-relaxed text-[#1F2937]">
          Pick your exam or document tool below to crop signatures, resize passport
          photos to exact KB and pixels, stamp Name &amp; Date, or build A4 PDFs right
          inside your browser.
        </p>
      </section>

      {/* All 55 Category-Wise Tool Card Sections + Search */}
      <HomeToolDirectory groups={toolGroups} />
    </div>
  );
}
