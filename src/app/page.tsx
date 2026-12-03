import Link from "next/link";

interface ToolCardItem {
  title: string;
  href: string;
  description: string;
  tag: string;
}

interface ToolCategorySection {
  id: string;
  heading: string;
  subtitle: string;
  cards: ToolCardItem[];
}

const TOOL_SECTIONS: ToolCategorySection[] = [
  {
    id: "signature-tools",
    heading: "1. Signature Tools",
    subtitle:
      "Signature-first tools for exams where your photo is captured live inside the form.",
    cards: [
      {
        title: "SSC Signature Resizer",
        href: "/ssc-signature-resizer",
        description:
          "Crop and compress SSC CGL, CHSL, MTS & GD signatures (live photo capture).",
        tag: "10–20 KB · 140×60 px",
      },
      {
        title: "RRB Signature Resizer",
        href: "/rrb-signature-resizer",
        description:
          "Prepare RRB NTPC, Group D & ALP signatures inside strict 30–49 KB limits.",
        tag: "30–49 KB",
      },
      {
        title: "IBPS & SBI Signature Resizer",
        href: "/ibps-sbi-signature-resizer",
        description:
          "Resize banking signature, left thumb impression & handwritten declaration.",
        tag: "10–100 KB · 3 Files",
      },
      {
        title: "UP Police Signature Resizer",
        href: "/up-police-signature-resizer",
        description:
          "Format UP Police Constable & SI signatures with live webcam photo notice.",
        tag: "30–50 KB · 140×60 px",
      },
    ],
  },
  {
    id: "photo-tools",
    heading: "2. Photo Tools",
    subtitle:
      "Exam photo + signature resizers, white background fill, Name & DOP stamp, and print sheets.",
    cards: [
      {
        title: "Bihar Police Photo & Signature Resizer",
        href: "/bihar-police-photo-signature-resizer",
        description:
          "Create CSBC photo, English signature & Hindi signature in one place.",
        tag: "15–25 KB · 3 Files",
      },
      {
        title: "HSSC CET Photo & Signature Resizer",
        href: "/hssc-cet-photo-signature-resizer",
        description:
          "Haryana Group C/D photo with customizable Name & Date stamp + signature.",
        tag: "Name & Date Stamp",
      },
      {
        title: "NEET Photo & Signature Resizer",
        href: "/neet-photo-signature-resizer",
        description:
          "Prepare NTA NEET UG passport photo, signature & both-hand impressions.",
        tag: "10–200 KB · 3 Files",
      },
      {
        title: "UPSC Photo & Signature Resizer",
        href: "/upsc-photo-signature-resizer",
        description:
          "Resize UPSC CSE, NDA, CDS & OTR photo and signature to square pixels.",
        tag: "20–300 KB · Min 350px",
      },
      {
        title: "Passport Size Photo Maker",
        href: "/passport-size-photo-maker",
        description:
          "Crop 35×45 mm passport photos at 300 DPI and export an 8-photo 4×6 sheet.",
        tag: "35×45 mm · 4×6 Sheet",
      },
      {
        title: "White Background Photo Maker",
        href: "/white-background-photo-maker",
        description:
          "Fill background white and adjust brightness/contrast locally (not AI cutout).",
        tag: "White Fill · #FFFFFF",
      },
      {
        title: "Add Name & Date on Photo",
        href: "/add-name-date-on-photo",
        description:
          "Stamp Candidate Name and Date of Photo (DOP) at bottom or top in any size.",
        tag: "Name + DOP Strip",
      },
    ],
  },
  {
    id: "pdf-compress-tools",
    heading: "3. PDF & Compress Tools",
    subtitle:
      "Client-side image compression and A4 PDF tools for marksheets and certificates.",
    cards: [
      {
        title: "Compress Image to 20 KB",
        href: "/compress-image-to-20kb",
        description:
          "Shrink JPG, PNG & WebP under 20 KB, 50 KB, 100 KB, or 200 KB targets.",
        tag: "20 / 50 / 100 / 200 KB",
      },
      {
        title: "Image to PDF",
        href: "/image-to-pdf",
        description:
          "Combine multiple document photos, reorder pages & download one A4 PDF.",
        tag: "Multi-Page A4 PDF",
      },
      {
        title: "Compress PDF to 200 KB",
        href: "/compress-pdf-to-200kb",
        description:
          "Re-save certificate & marksheet PDFs locally for 100 / 200 / 300 KB caps.",
        tag: "100 / 200 / 300 KB",
      },
    ],
  },
  {
    id: "calculators",
    heading: "4. Calculator",
    subtitle: "Central government pay scenario estimator (estimate only).",
    cards: [
      {
        title: "8th Pay Commission Salary Calculator",
        href: "/8th-pay-commission-salary-calculator",
        description:
          "Compare 1.92× to 2.86× fitment factor scenarios alongside DA 63%.",
        tag: "Estimate Only",
      },
    ],
  },
];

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

      {/* 4 Category-Wise Tool Card Sections (15 White Cards) */}
      {TOOL_SECTIONS.map((section) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`${section.id}-heading`}
          className="scroll-mt-4"
        >
          <div className="mb-3">
            <h2
              id={`${section.id}-heading`}
              className="text-xl font-extrabold text-[#0F1530] sm:text-2xl"
            >
              {section.heading}
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm text-[#1F2937]/85">
              {section.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {section.cards.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                data-testid="home-tool-card"
                className="group flex min-h-[136px] flex-col justify-between rounded-2xl border border-[#0F1530]/12 bg-white p-4 shadow-sm transition hover:border-[#0F1530] hover:shadow-md"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#C8F542] px-2.5 py-0.5 text-[11px] font-extrabold text-[#0F1530]">
                    {card.tag}
                  </span>
                  <h3 className="mt-2.5 text-base font-extrabold text-[#0F1530] group-hover:underline">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#1F2937]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-end text-xs font-extrabold text-[#0F1530]">
                  <span className="rounded-lg bg-[#FFF8EC] px-2.5 py-1 group-hover:bg-[#C8F542]">
                    Open Tool →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
