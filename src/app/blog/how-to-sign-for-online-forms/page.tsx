import type { Metadata } from "next";
import Link from "next/link";
import ArticleLayout from "@/components/ArticleLayout";
import type { RelatedToolLink } from "@/components/ExamToolSections";
import { articleMetadata, type FaqItem } from "@/lib/seo";

const ARTICLE_TITLE = "How to Sign on White Paper for Online Exam Forms";
const ARTICLE_DESCRIPTION =
  "Pen colour, paper, signature size and phone scanning tips — how to create a clean signature image that every exam portal accepts.";
const ARTICLE_SLUG = "/blog/how-to-sign-for-online-forms";
const PUBLISHED_AT = "2026-12-26";

export const metadata: Metadata = articleMetadata({
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  slug: ARTICLE_SLUG,
  publishedAt: PUBLISHED_AT,
});

const faqs: FaqItem[] = [
  {
    question: "Should I sign in Hindi or English on competitive exam forms?",
    answer:
      "You may sign in English or Hindi—most boards accept both. Always use your regular natural signature that you will repeat comfortably inside the exam hall on attendance sheets.",
  },
  {
    question: "Should I sign my full name or use a short signature?",
    answer:
      "Use whichever signature matches your official ID documents like PAN card or passport. A neat running-hand full or shortened signature works fine as long as it is never in ALL CAPITAL letters.",
  },
  {
    question: "Can I sign digitally on a tablet or phone touchscreen instead of paper?",
    answer:
      "Avoid touchscreen stylus or finger drawings. Most Indian exam notifications specifically require a scanned signature made with real ink pen on plain white paper.",
  },
  {
    question: "What if my signature style has changed over the years?",
    answer:
      "Use your current consistent signature across every new application, and save a clean backup JPG of that file so your admit card and Document Verification match seamlessly.",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "SSC Signature Resizer",
    href: "/ssc-signature-resizer",
    description: "Crop and compress SSC signatures to 10–20 KB JPG inside your browser.",
  },
  {
    title: "RRB Signature Resizer",
    href: "/rrb-signature-resizer",
    description: "Resize Railway RRB NTPC, Group D & ALP signatures to 30–49 KB JPG.",
  },
  {
    title: "IBPS & SBI Signature Resizer",
    href: "/ibps-sbi-signature-resizer",
    description: "Prepare banking signature (10–20 KB), thumb & declaration files locally.",
  },
  {
    title: "White Background Photo Maker",
    href: "/white-background-photo-maker",
    description: "Clean gray paper tint to crisp pure white #FFFFFF before uploading.",
  },
];

export default function HowToSignForOnlineFormsPage() {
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
        Candidates often think creating a valid signature upload is all about finding the right
        compression app. In reality, <strong>a clean signature image starts on paper, not in an
        app</strong>. No image compressor can rescue thin, smeared blue gel ink written on a lined
        notebook under dim tube light. When SSC, RRB, IBPS, UPSC, and NTA portals check your file,
        sharp paper-and-ink preparation solves 90% of upload errors before you even open a resizer.
      </p>

      <h2>Which Pen to Use — Black vs Blue Ink &amp; Why Gel Pens Smudge</h2>
      <p>
        Always reach for a <strong>black ballpoint pen</strong> with medium ink flow (0.7 mm or 1.0
        mm nibs work best). While many portals allow dark blue ink, black ink produces far stronger
        contrast against white paper when compressed down to 10–20 KB or printed on black-and-white
        admit cards.
      </p>
      <p>
        Skip fountain pens, watery gel pens, and thin 0.5 mm needle tips. Gel ink puddles slightly
        where strokes cross and smudges easily under your wrist as you finish signing. Thin needle
        tips create hair-thin lines that turn faint or broken once shrunk to 140 × 60 px. A smooth
        black ballpoint pen creates crisp, even strokes that survive tight JPEG compression cleanly.
      </p>

      <h2>Which Paper — Plain White, No Lines, No Notebook Page</h2>
      <p>
        Never tear a page from a ruled school notebook, ruled register, or cream diary. Horizontal
        ruled lines add unnecessary visual clutter that eats up kilobytes inside small JPEG limits
        and confuses automated portal checks. Torn spiral edges or printed diary borders inside your
        crop also look sloppy on admit cards.
      </p>
      <p>
        Use a fresh, completely blank <strong>white A4 printer paper</strong> or plain drawing
        sheet placed on top of two or three extra blank sheets (a cushioned stack helps your pen
        glide smoothly without desk grain showing through). Check that the sheet has no ink dots,
        creases, or coffee stains anywhere near your signature.
      </p>

      <h2>How Big Should the Signature Be on Paper (The 3.5×1.5 cm Box Trick)</h2>
      <p>
        Most candidates either sign huge across half the page or write tiny letters the size of an ant.
        Both mistakes hurt clarity when resized to portal dimensions. Instead, use the simple{" "}
        <strong>3.5 × 1.5 cm box trick</strong> (or roughly 4.0 × 2.0 cm for wide boxes):
      </p>
      <ol>
        <li>
          Lightly place a ruler on your blank A4 paper and draw tiny faint pencil guide dots (not
          dark pen borders!) marking a small rectangle about <strong>5–6 cm wide by 2 cm tall</strong>.
        </li>
        <li>
          Sign comfortably inside that space so your letters fill roughly 70–80% of the width.
        </li>
        <li>
          Never draw a dark ink box around your signature—if you used faint pencil ticks, place them
          outside the crop zone so no border lines appear in the final file.
        </li>
      </ol>

      <h2>Running Handwriting, Never Capital Letters — Sign the Same Way Every Time</h2>
      <p>
        Every major government exam notice—from SSC CGL and IBPS PO to NEET UG and Agniveer—bans
        signatures written in <strong>BLOCK / ALL CAPITAL LETTERS</strong>. Printing your name like
        &ldquo;AMAN SHARMA&rdquo; in separate uppercase characters triggers instant scrutiny
        disapproval. Sign in your genuine, natural running handwriting.
      </p>
      <p>
        Equally important: sign two or three samples on your A4 sheet and pick the one that matches
        how you naturally sign quickly on exam-hall attendance registers. Avoid complex artistic
        flourishes you might forget under exam pressure—consistency protects you during biometric
        verification and Document Verification.
      </p>

      <h2>Taking the Photo or Scan — Top-Down, Daylight, No Shadow, No Flash Glare</h2>
      <p>
        If you have a flatbed scanner, scan at 200 DPI directly onto clean JPEG. When using a
        smartphone camera at home, lighting and angle decide everything:
      </p>
      <ul>
        <li>
          <strong>Bright natural daylight:</strong> Place the white sheet near a bright window
          facing indirect sunlight. Avoid standing directly under an overhead bulb, which casts a
          dark phone shadow right across your ink.
        </li>
        <li>
          <strong>Turn flash off:</strong> Flash creates shiny white hot-spots on smooth ballpoint ink
          and gray gradients around edges.
        </li>
        <li>
          <strong>Hold flat top-down:</strong> Keep the phone parallel above the paper rather than
          tilted at an angle so your horizontal signature lines stay straight, not skewed or wide at
          one end. Tap the screen over your ink to lock crisp focus before shooting.
        </li>
      </ul>

      <h2>Cropping Tight Without Cutting Loops &amp; Keeping White Background Clean</h2>
      <p>
        After taking the photo, crop closely around all four edges of your signature—leaving just a
        thin 5–10% breathing margin around the tallest ascender loop and lowest tail stroke. Leaving
        half a page of empty white paper shrinks your signature tiny inside portal boxes, while
        cutting too close clips off letters.
      </p>
      <p>
        If indoor shade made the white paper appear dull light-gray, apply a gentle paper-brighten
        or white-background adjustment before downloading so ink stands dark black against pure{" "}
        <code>#FFFFFF</code> white.
      </p>

      <h2>Final Size Check per Exam</h2>
      <p>
        Once your signature looks crisp, resize it to exact KB and pixel limits matching your target
        portal before submitting:
      </p>
      <ul>
        <li>
          <strong>SSC CGL, CHSL, MTS, GD &amp; CPO:</strong> Strictly <strong>10–20 KB JPG</strong>{" "}
          (140 × 60 px or 6.0 × 2.0 cm)—resize safely in seconds via our{" "}
          <Link href="/ssc-signature-resizer">SSC Signature Resizer</Link>.
        </li>
        <li>
          <strong>Railway RRB NTPC, ALP, Group D &amp; JE:</strong> Requires{" "}
          <strong>30–49 KB JPG</strong> (minimum 140 × 60 px)—use our{" "}
          <Link href="/rrb-signature-resizer">RRB Signature Resizer</Link> so your file never dips
          under 30 KB.
        </li>
        <li>
          <strong>IBPS PO/Clerk &amp; SBI:</strong> Strictly <strong>10–20 KB JPG</strong> at 140 ×
          60 px (plus thumb impression &amp; handwritten declaration)—format all three together in{" "}
          <Link href="/ibps-sbi-signature-resizer">IBPS &amp; SBI Signature Resizer</Link>.
        </li>
      </ul>
      <p>
        All PhotoBhai resizers run 100% inside your own browser memory so your signature never leaves
        your device. Always cross-check your active official exam notification before hitting final
        submit.
      </p>
    </ArticleLayout>
  );
}
