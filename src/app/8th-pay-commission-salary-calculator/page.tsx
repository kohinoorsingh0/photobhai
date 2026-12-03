import dynamic from "next/dynamic";
import type { Metadata } from "next";
import ExamToolSections, {
  ExamBreadcrumb,
  type RelatedToolLink,
} from "@/components/ExamToolSections";
import { EXAM_PRESETS } from "@/lib/presets";
import { toolMetadata, type BreadcrumbItem, type FaqItem } from "@/lib/seo";

const PayCommissionCalculator = dynamic(
  () => import("@/components/PayCommissionCalculator"),
  {
    loading: () => (
      <div className="rounded-2xl border border-[#0F1530]/15 bg-white p-8 text-center text-sm text-[#1F2937]">
        Loading 8th Pay Commission scenario estimator…
      </div>
    ),
  }
);

const PAGE_TITLE = "8th Pay Commission Salary Calculator 2026";
const PAGE_DESCRIPTION =
  "Calculate your 8th Pay Commission salary online with DA 63% and fitment factor scenarios 1.92 to 2.86. This is an estimate only, the factor is not decided yet.";
const PAGE_SLUG = "/8th-pay-commission-salary-calculator";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const preset = EXAM_PRESETS["8th-pay-commission"];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Calculators", path: "/#calculators" },
  { name: "8th Pay Commission Salary Calculator", path: PAGE_SLUG },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai's 8th Pay Commission Salary Calculator is 100% free with unlimited scenario checks, no signup, and client-side calculation right inside your browser.",
  },
  {
    question: "Is this the final salary?",
    answer:
      "No. This is an ESTIMATE only. The 8th Central Pay Commission fitment factor has NOT been decided yet, and actual pay matrix levels, HRA, and allowances will only be known after the official report is submitted and notified by the Government.",
  },
  {
    question: "What is the fitment factor?",
    answer:
      "A fitment factor is a multiplier applied to your existing Basic Pay when a new Pay Commission merges Dearness Allowance (DA) into a revised pay matrix. For example, the 7th Pay Commission used a 2.57 fitment factor; 1.92, 2.28, 2.57, and 2.86 shown here are comparison scenarios only.",
  },
  {
    question: "What is DA 63%?",
    answer:
      "Dearness Allowance (DA) is a cost-of-living component paid to Central Government employees and pensioners on top of Basic Pay. DA rose from 60% to 63% (announced on 28 Oct 2026, effective from 1 Jul 2026). Whenever a new Pay Commission begins, accumulated DA resets to 0% inside the revised Basic Pay.",
  },
  {
    question: "When will the 8th Pay Commission report come?",
    answer:
      "The 8th Pay Commission report is due around May 2027. Until the official Commission recommendations and Cabinet notification are published, treat every fitment factor and projected salary figure strictly as a rough estimate.",
  },
];

const specRows = [
  { label: "Calculator Status", value: "Estimate / Hypothetical Scenarios Only (Factor NOT decided)" },
  { label: "Current DA Rate Used", value: "63% (increased from 60% on 28 Oct 2026, effective 1 Jul 2026)" },
  { label: "Scenario Factors Shown", value: "1.92×, 2.28×, 2.57×, and 2.86× (comparison scenarios only)" },
  { label: "Context Scale", value: "Approx. 48.5 lakh central employees and 68.7 lakh pensioners" },
  { label: "Expected Report Timeline", value: "Due around May 2027 — verify official Government notification" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress exam photos and signatures to 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Crop 35×45 mm (413×531 px) passport photos and build an 8-photo 4×6 print sheet.",
  },
  {
    title: "SSC Signature Resizer",
    href: "/ssc-signature-resizer",
    description: "Resize SSC CGL, CHSL, MTS & GD signatures cleanly to 140×60 px and 10–20 KB JPG.",
  },
  {
    title: "UPSC Photo & Signature Resizer",
    href: "/upsc-photo-signature-resizer",
    description: "Prepare UPSC CSE, NDA & CDS photo and signature files (20–300 KB, min 350×350 px).",
  },
];

export default function PayCommissionCalculatorPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      {/* Big Prominent Mandatory Top Disclaimer */}
      <div
        role="note"
        data-testid="estimate-disclaimer"
        className="mb-4 rounded-xl border-2 border-[#0F1530] bg-[#C8F542] px-4 py-4 text-sm sm:text-base font-extrabold text-[#0F1530]"
      >
        This is an ESTIMATE only. The fitment factor is NOT decided yet. The 8th Pay
        Commission report is due around May 2027 — check the official report before
        trusting any number.
      </div>

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        8th Pay Commission Salary Calculator
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Compare hypothetical 8th Pay Commission Basic Pay and Gross scenarios (1.92× to
        2.86×) alongside current Basic Pay + 63% DA directly inside your browser.
      </p>

      {/* Interactive Calculator at Top */}
      <div className="mt-5">
        <PayCommissionCalculator />
      </div>

      <ExamToolSections
        preset={preset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        specHeading="8th Pay Commission Reference & Assumption Summary"
        disclaimer="PhotoBhai is not affiliated with the Government of India, Department of Expenditure, or the 8th Central Pay Commission. This calculator provides rough scenario estimates only—verify official notifications before making financial decisions."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="8th Pay Commission Guide: DA 63%, Fitment Factor Scenarios & Report Timeline"
      >
        <p>
          Every Central Pay Commission cycle draws close interest across India because
          its recommendations revise pay structures for roughly{" "}
          <strong>48.5 lakh central government employees</strong> and{" "}
          <strong>68.7 lakh pensioners</strong> (cited as context for the scale of
          central pay revisions, not a live counter). While discussions around the{" "}
          <strong>8th Central Pay Commission</strong> frequently mention different
          fitment multipliers online, no official fitment factor has been finalized yet.
          This guide explains how Basic Pay, Dearness Allowance (DA at 63%), and
          hypothetical fitment factor scenarios work so you can read estimate tables
          critically without mistaking projections for official figures.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. What Is the 8th Pay Commission and When Will the Report Come?
        </h3>
        <p>
          India constitutes a Central Pay Commission roughly once every ten years to
          review salary matrices, allowances, and pension formulas for central civilian
          and defence personnel against inflation and economic conditions. Based on the
          current schedule, the{" "}
          <strong>8th Pay Commission report is due around May 2027</strong>. After a
          Commission submits its report to the Ministry of Finance, the Union Cabinet
          examines the recommendations and issues a formal Gazette notification before
          any revised pay matrix takes effect.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. What Is Dearness Allowance (DA 63%) and Why Does It Reset?
        </h3>
        <p>
          Dearness Allowance (DA) is a percentage of Basic Pay revised twice a year to
          cushion employees and pensioners against retail inflation. Most recently,{" "}
          <strong>
            DA increased from 60% to 63% (announced on 28 Oct 2026, effective from 1 Jul
            2026)
          </strong>
          . On a current Basic Pay of ₹40,000, 63% DA adds ₹25,200 per month—bringing
          Basic + DA to ₹65,200 even before House Rent Allowance (HRA) or Transport
          Allowance.
        </p>
        <p>
          Whenever a new Pay Commission implements its revised pay matrix, accumulated
          DA is merged into Basic Pay and <strong>DA resets to 0%</strong> on the new
          Basic. That is why comparing a new Pay Commission&apos;s Basic Pay against
          your old Basic Pay alone looks artificially huge; the real monthly gain is
          the difference between the <strong>new Basic (at 0% DA)</strong> and your{" "}
          <strong>existing Basic + 63% DA</strong>.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. What the Fitment Factor Means
        </h3>
        <p>
          A <strong>fitment factor</strong> is the uniform multiplier used to convert
          your current Basic Pay into an estimated revised Basic Pay across pay levels
          (subject to cell rounding in the final pay matrix). For example, the 7th Pay
          Commission applied a 2.57 fitment factor on 6th CPC Basic Pay when DA had
          already crossed 100%. Because the 8th Pay Commission has not published its
          formula yet, any multiplier used today is strictly an{" "}
          <strong>illustrative scenario</strong> rather than a promised rate.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Understanding the 1.92, 2.28, 2.57 &amp; 2.86 Scenarios
        </h3>
        <p>
          Public policy commentary and employee union discussions often compare four
          illustrative fitment factor scenarios on a sample Basic Pay such as ₹40,000
          (where current Basic + 63% DA = ₹65,200):
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>1.92× Scenario (Conservative estimate):</strong> Multiplies ₹40,000
            by 1.92 to give an estimated new Basic of <strong>₹76,800</strong>—a
            modest net gain of ₹11,600 over current Basic + 63% DA because existing DA
            is still in the 60–70% range rather than 125%.
          </li>
          <li>
            <strong>2.28× Scenario (Mid-low estimate):</strong> Multiplies ₹40,000 by
            2.28 to give an estimated new Basic of <strong>₹91,200</strong> (+₹26,000
            over current Basic + 63% DA).
          </li>
          <li>
            <strong>2.57× Scenario (7th CPC baseline comparison):</strong> Mirrors the
            7th Pay Commission multiplier as a reference point: ₹40,000 × 2.57 ={" "}
            <strong>₹1,02,800</strong> (+₹37,600 over current Basic + 63% DA).
          </li>
          <li>
            <strong>2.86× Scenario (Higher demand estimate):</strong> Reflects higher
            employee-side proposals: ₹40,000 × 2.86 = <strong>₹1,14,400</strong>{" "}
            (+₹49,200 over current Basic + 63% DA).
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Why You Should Check Optional HRA &amp; Wait for Official Rules
        </h3>
        <p>
          Because HRA percentages, Transport Allowance slabs, NPS/UPS contributions, and
          income tax brackets also shift over time, this estimator keeps HRA optional
          (defaulting to 0% so nothing is invented) and runs 100% locally in your
          browser. If you want to test an approximate House Rent Allowance scenario,
          you can select 10%, 20%, or 30% from the Optional HRA menu to compare how it
          affects both current and estimated gross totals side by side.
        </p>
        <p>
          Keep in mind that pensioners and family pensioners do not receive HRA, and
          their revised basic pension depends on the final pension calculation rules
          approved by the Union Cabinet. Always cross-check the official{" "}
          <a
            href="https://doe.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-[#0F1530]"
          >
            Department of Expenditure (doe.gov.in)
          </a>{" "}
          gazette once the May 2027 report is released before making financial plans or
          long-term commitments. Every calculation runs strictly inside your browser
          with zero personal salary inputs saved or transmitted over the internet.
        </p>
      </ExamToolSections>
    </div>
  );
}
