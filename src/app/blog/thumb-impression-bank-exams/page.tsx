import type { Metadata } from "next";
import Link from "next/link";
import ArticleLayout from "@/components/ArticleLayout";
import type { RelatedToolLink } from "@/components/ExamToolSections";
import { articleMetadata, type FaqItem } from "@/lib/seo";

const ARTICLE_TITLE = "Thumb Impression for IBPS & SBI: Left Thumb Rules & Tips";
const ARTICLE_DESCRIPTION =
  "Bank exams ask for left thumb impression and handwritten declaration. Ink, paper, size limits and mistakes that cause IBPS/SBI upload rejection.";
const ARTICLE_SLUG = "/blog/thumb-impression-bank-exams";
const PUBLISHED_AT = "2026-12-26";

export const metadata: Metadata = articleMetadata({
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  slug: ARTICLE_SLUG,
  publishedAt: PUBLISHED_AT,
});

const faqs: FaqItem[] = [
  {
    question: "What if I uploaded my right thumb impression by mistake?",
    answer:
      "IBPS and SBI notifications strictly require the Left Thumb Impression unless you do not have a left thumb. If uploaded wrongly, correct it during a correction window or contact IBPS/SBI helpline early.",
  },
  {
    question: "My thumb impression looks blurry or smudged—will my form be rejected?",
    answer:
      "Yes, solid black ink blobs with zero visible fingerprint ridges get flagged during document scrutiny. Re-press gently onto clean white paper until ridges stay sharp before resizing.",
  },
  {
    question: "Can I write the IBPS/SBI handwritten declaration in Hindi?",
    answer:
      "No. IBPS PO, Clerk, RRB, and SBI notifications specify writing the exact handwritten declaration text in English only, in your own running handwriting (never ALL CAPITAL letters).",
  },
  {
    question: "Which ink colour should I use for the thumb impression and declaration?",
    answer:
      "Use black or blue stamp-pad ink for the left thumb impression, and a black ink pen on plain white paper for both your signature and handwritten declaration.",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "IBPS & SBI Signature Resizer",
    href: "/ibps-sbi-signature-resizer",
    description: "Resize IBPS/SBI Signature (10–20 KB), Left Thumb (20–50 KB) & Declaration (50–100 KB).",
  },
  {
    title: "IBPS RRB Signature Resizer",
    href: "/ibps-rrb-signature-resizer",
    description: "Prepare IBPS RRB Officer & Office Assistant signature, thumb & declaration files.",
  },
  {
    title: "RBI Assistant Photo & Signature Resizer",
    href: "/rbi-assistant-photo-signature-resizer",
    description: "Format RBI Assistant photograph (200×230 px) and signature (140×60 px) JPGs.",
  },
];

export default function ThumbImpressionBankExamsPage() {
  return (
    <ArticleLayout
      title={ARTICLE_TITLE}
      description={ARTICLE_DESCRIPTION}
      slug={ARTICLE_SLUG}
      publishedAt={PUBLISHED_AT}
      faqs={faqs}
      relatedTools={relatedTools}
    >
      <p>
        Most government recruitment portals ask for one or two files. Banking exams like IBPS PO,
        IBPS Clerk, IBPS RRB, and SBI PO/Clerk are stricter—they require <strong>four separate
        JPG uploads</strong> in one application: your <strong>photograph</strong>, your{" "}
        <strong>signature</strong>, your <strong>left thumb impression</strong>, and a{" "}
        <strong>handwritten declaration</strong>.
      </p>
      <p>
        Because thumb impressions and declarations carry completely different KB ranges and pixel
        shapes from standard passport photos, banking aspirants often see instant upload failures or
        blurry print warnings. Follow these simple rules to get all four files accepted smoothly.
      </p>

      <h2>The Exact IBPS &amp; SBI Requirements (Sizes, Pixels &amp; Text Rules)</h2>
      <p>
        IBPS and SBI validate file dimensions, KB ceilings, and writing rules separately for each
        document slot. Remember two core declaration rules: write it{" "}
        <strong>in your own handwriting in English</strong>, and <strong>never in CAPITAL letters</strong>.
      </p>

      <table>
        <thead>
          <tr>
            <th>Upload Document</th>
            <th>File Size (KB)</th>
            <th>Dimensions &amp; DPI</th>
            <th>Key Rule</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Passport Photograph</td>
            <td>20–50 KB (JPG)</td>
            <td>200 × 230 px (preferred)</td>
            <td>Recent colour photo on light/white background (+ live webcam check)</td>
          </tr>
          <tr>
            <td>Signature</td>
            <td>10–20 KB (JPG)</td>
            <td>140 × 60 px</td>
            <td>Black ink on white paper; running hand (no CAPITAL letters)</td>
          </tr>
          <tr>
            <td>Left Thumb Impression</td>
            <td>20–50 KB (JPG)</td>
            <td>240 × 240 px (3×3 cm @ 200 DPI)</td>
            <td>Black or blue stamp-pad ink on plain white paper; sharp ridges</td>
          </tr>
          <tr>
            <td>Handwritten Declaration</td>
            <td>50–100 KB (JPG)</td>
            <td>800 × 400 px (10×5 cm @ 200 DPI)</td>
            <td>Own English handwriting in black ink on white paper (no CAPS)</td>
          </tr>
        </tbody>
      </table>

      <h2>How to Take a Clean Left Thumb Impression</h2>
      <p>
        A dark, over-inked smudge looks like a black oval and fails fingerprint inspection. Taking a
        sharp left thumb print takes less than one minute if you follow three steps:
      </p>
      <ol>
        <li>
          <strong>Wash and dry your thumb first:</strong> Oil, sweat, or dust blurs fine ridges.
          Wipe your left thumb completely dry with a clean cloth before touching ink.
        </li>
        <li>
          <strong>Tap lightly on a stamp pad:</strong> Press gently once onto a flat black or blue
          ink stamp pad—do not twist or grind your finger into wet foam.
        </li>
        <li>
          <strong>Make a test print, then your final print:</strong> Press firmly straight down once
          onto scrap paper to drain excess wetness, then press straight down on{" "}
          <strong>plain unruled white A4 paper</strong> and lift straight up without sliding. Your
          swirl ridges should show cleanly with white gaps between lines.
        </li>
      </ol>

      <h2>No Stamp Pad at Home? What Works &amp; What Fails</h2>
      <p>
        Students often apply late at night without an ink pad on their desk and try risky kitchen
        or stationery shortcuts. Be careful—the wrong ink ruins upload clarity and creates blurry
        scans that trigger automatic holds:
      </p>
      <ul>
        <li>
          <strong>Warning against the ballpoint/gel pen trick:</strong> Scribbling wet blue ballpoint
          or gel pen ink across your thumb and pressing onto paper almost always leaves blotchy,
          broken patches, hollow center spots, or smeared dark streaks that fail fingerprint
          verification. Whiteboard markers and highlighters dry too unevenly on skin for clear
          swirl ridges too.
        </li>
        <li>
          <strong>What actually works:</strong> Buy an inexpensive ₹30–₹50 office stamp pad from
          any neighborhood stationery shop ahead of form season, or visit a local bank branch,
          notary desk, or chemist during the day to stamp two or three clean impressions onto
          blank unruled A4 paper you can carry home and photograph in bright daylight.
        </li>
      </ul>

      <h2>Handwritten Declaration — Copy Exact Text &amp; Sign Properly</h2>
      <p>
        For the IBPS or SBI handwritten declaration, open the official recruitment advertisement PDF
        and copy the <strong>exact wording word-for-word</strong> onto fresh unruled white paper—replacing
        the blank placeholder carefully with your full official name (for example:{" "}
        <em>&ldquo;I, [Your Full Name], hereby declare that all the information submitted by me in
        the application form is correct, true and valid...&rdquo;</em>). Changing words, skipping
        commas, or shortening sentences can invalidate your declaration during Prelims or Mains
        document checks.
      </p>
      <ul>
        <li>
          Use a <strong>dark black ink pen</strong> on unruled plain white paper in clear, steady
          running English handwriting—never type it, never ask a friend or cyber operator to write
          it for you, and never write in ALL CAPITAL letters.
        </li>
        <li>
          Check whether your active SBI or IBPS notification asks you to sign neatly below the
          paragraph or keep the declaration box text-only, and shoot straight overhead in bright
          daylight without curved shadows or lined table backgrounds.
        </li>
      </ul>

      <h2>Scanning and Sizing Both Files Correctly</h2>
      <p>
        After capturing crisp overhead phone photos of your white-paper signature, left thumb print,
        and declaration, avoid stretching them manually in basic phone editors. Left thumb prints
        need <strong>20–50 KB at 240 × 240 px</strong>, whereas declarations need{" "}
        <strong>50–100 KB at 800 × 400 px</strong>—shrinking a wide 800 × 400 paragraph below 50 KB
        makes handwriting blurry and illegible, while saving uncompressed smartphone camera shots
        pushes files well past 100 KB.
      </p>
      <p>
        Open PhotoBhai&apos;s <Link href="/ibps-sbi-signature-resizer">IBPS &amp; SBI Signature
        Resizer</Link> to resize your signature, left thumb impression, and handwritten declaration side
        by side inside your browser—with instant white-paper brightening to remove gray camera cast
        and exact-KB compression before downloading all three JPG files cleanly.
      </p>

      <p className="rounded-xl border border-[#0F1530]/15 bg-[#FFF8EC] p-4 text-sm text-[#0F1530]">
        <strong>Disclaimer:</strong> PhotoBhai is not affiliated with IBPS or SBI. Handwritten
        declaration wording, pixel sizes, and KB limits come strictly from the official IBPS / SBI
        notification—always copy the exact paragraph from your current PDF before uploading.
      </p>
    </ArticleLayout>
  );
}
