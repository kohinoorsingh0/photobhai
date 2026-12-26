import type { Metadata } from "next";
import Link from "next/link";
import ArticleLayout from "@/components/ArticleLayout";
import type { RelatedToolLink } from "@/components/ExamToolSections";
import { articleMetadata, type FaqItem } from "@/lib/seo";

const ARTICLE_TITLE = "Why SSC Signature Gets Rejected: 7 Reasons & Fixes";
const ARTICLE_DESCRIPTION =
  "SSC signature rejected or upload failed? The 7 real reasons — file size, dimensions, capital letters, blur — and exactly how to fix each one.";
const ARTICLE_SLUG = "/blog/ssc-signature-rejected-reasons";
const PUBLISHED_AT = "2026-12-26";

export const metadata: Metadata = articleMetadata({
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  slug: ARTICLE_SLUG,
  publishedAt: PUBLISHED_AT,
});

const faqs: FaqItem[] = [
  {
    question: "Can I sign in Hindi on the SSC application form?",
    answer:
      "Yes. SSC accepts signatures in English or Hindi, provided it is your genuine running-hand signature that you use consistently on exam attendance sheets—not separate printed or capital letters.",
  },
  {
    question: "Should I use a black or blue ink pen for my SSC signature?",
    answer:
      "Use a dark black ballpoint or gel pen on plain white paper. Blue ink is accepted, yet black ink keeps much sharper stroke contrast after 10–20 KB JPEG compression.",
  },
  {
    question: "What if my SSC signature upload still fails after resizing to 10–20 KB?",
    answer:
      "Check whether your active notice expects 140×60 px or 6.0×2.0 cm (480×160 px), ensure the file is a true .jpg (not a renamed PNG), target 14–16 KB, clear browser cache, and retry.",
  },
  {
    question: "Can I change or re-upload my SSC signature later?",
    answer:
      "Only during SSC's official Form Correction Window (with a correction fee) or inside your One-Time Registration (OTR) profile for upcoming notifications—never after admit cards release.",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "SSC Signature Resizer",
    href: "/ssc-signature-resizer",
    description: "Resize SSC CGL, CHSL, MTS & GD signatures to 10–20 KB JPG in seconds.",
  },
  {
    title: "SSC CPO Signature Resizer",
    href: "/ssc-cpo-signature-resizer",
    description: "Format SSC CPO SI signature to 10–20 KB JPG for ssc.gov.in upload.",
  },
  {
    title: "SSC JE Signature Resizer",
    href: "/ssc-je-signature-resizer",
    description: "Crop and compress SSC Junior Engineer signature inside 10–20 KB JPG.",
  },
  {
    title: "SSC Stenographer Signature Resizer",
    href: "/ssc-stenographer-signature-resizer",
    description: "Prepare SSC Stenographer Grade C & D signature JPG without server uploads.",
  },
];

export default function SscSignatureRejectedReasonsPage() {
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
        Filling out an SSC CGL, CHSL, MTS, or GD Constable form on <code>ssc.gov.in</code>? Your
        photograph is no longer uploaded from a studio file—SSC captures your photo live via webcam
        or the MySSC mobile app. That makes your <strong>signature the only scanned image you
        upload manually</strong>, which is why it has become the <strong>#1 rejection point</strong>{" "}
        in SSC applications.
      </p>
      <p>
        An incorrect signature either fails validation on the spot or slips through and gets your
        admit card held later for &ldquo;blurred signature&rdquo; or &ldquo;signature in capital
        letters.&rdquo; Here are the exact rules SSC enforces, the 7 real causes of rejection, and
        quick two-minute fixes.
      </p>

      <h2>The Exact SSC Signature Rule (10–20 KB, 140×60 px / 6.0×2.0 cm, JPG)</h2>
      <p>
        Every SSC CGL, CHSL, MTS, GD, CPO, JE, and Stenographer portal form validates file type,
        KB size, and box dimensions simultaneously. Check your file against this quick summary:
      </p>

      <table>
        <thead>
          <tr>
            <th>SSC Signature Rule</th>
            <th>Required Value</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>File Size Range</td>
            <td>Strictly 10 KB to 20 KB (14–16 KB is safest)</td>
          </tr>
          <tr>
            <td>File Format</td>
            <td>JPG / JPEG only (no PNG, WebP, HEIC, or PDF)</td>
          </tr>
          <tr>
            <td>Dimensions (Pixels / cm)</td>
            <td>140 × 60 px classic (or 6.0 × 2.0 cm / 480 × 160 px on newer OTR notices)</td>
          </tr>
          <tr>
            <td>Ink &amp; Paper</td>
            <td>Black or dark blue pen on plain unruled white paper</td>
          </tr>
          <tr>
            <td>Writing Style</td>
            <td>Natural running handwriting (never ALL CAPITAL letters)</td>
          </tr>
        </tbody>
      </table>

      <h2>Reason 1 — File Bigger Than 20 KB or Smaller Than 10 KB</h2>
      <p>
        Phone cameras save photos at 2–5 MB (2,000–5,000 KB), which fails SSC&apos;s 20 KB cap
        instantly. At the other extreme, aggressive online compressors shrink tightly cropped
        signatures down to 6–8 KB—dropping under SSC&apos;s 10 KB minimum and failing upload too.
      </p>
      <p>
        <strong>How to fix it:</strong> Target right in the middle at <strong>14 KB to 16 KB</strong>{" "}
        using exact-KB compression so minor rounding differences never push your signature below 10
        KB or above 20 KB.
      </p>

      <h2>Reason 2 — Wrong Dimensions or Stretched Signature</h2>
      <p>
        SSC forms expect a horizontal box—traditionally <strong>140 × 60 px</strong> (4.0 × 2.0
        cm) and in newer OTR instructions <strong>6.0 × 2.0 cm</strong> (such as 480 × 160 px).
        Uploading a square sheet with huge empty borders makes your signature microscopic, while
        force-stretching it in basic paint apps flattens letters out of recognition.
      </p>
      <p>
        <strong>How to fix it:</strong> Crop closely around your ink strokes first so the
        signature fills most of the width naturally, keeping aspect ratio locked to 140 × 60 px or
        6.0 × 2.0 cm.
      </p>

      <h2>Reason 3 — Signature in CAPITAL Letters</h2>
      <p>
        Every SSC notification warns that signatures written in{" "}
        <strong>BLOCK / ALL CAPITAL LETTERS</strong> (like &ldquo;ROHIT KUMAR&rdquo; in separate
        uppercase characters) are invalid and liable to rejection during scrutiny or Document
        Verification.
      </p>
      <p>
        <strong>How to fix it:</strong> Sign naturally in your everyday running handwriting (normal
        cursive flow) just as you sign bank forms, PAN cards, or examination attendance registers.
        Never force-type letters or break your name into separate upright characters.
      </p>

      <h2>Reason 4 — Blurry or Shadowed Phone Photo of the Signature</h2>
      <p>
        Shooting under dim indoor lighting puts a dark hand or phone shadow across the paper. After
        compressing to 15 KB, gray shadows break into muddy blocks around your ink—causing SSC
        scrutiny to reject the upload as a &ldquo;blurred signature.&rdquo; Standing too close with
        autofocus off can also smear thin blue ink lines.
      </p>
      <p>
        <strong>How to fix it:</strong> Place the white sheet near bright window daylight without
        flash glare, hold the phone flat overhead, tap to focus on the ink, and brighten the paper
        to pure white before downloading.
      </p>

      <h2>Reason 5 — Lined / Ruled Paper or Coloured Background</h2>
      <p>
        Signing on a ruled school notebook, diary, or cream register leaves horizontal lines and
        colored grain across the scan. Ruled lines waste kilobytes during compression and trigger
        scrutiny rejection notices.
      </p>
      <p>
        <strong>How to fix it:</strong> Always use a fresh, completely blank white A4 sheet or
        unruled drawing paper, rest it on a flat table away from creases, and crop out any desk
        wood or colored edges before compressing.
      </p>

      <h2>Reason 6 — PNG or Screenshot Instead of JPG</h2>
      <p>
        Cropping in a phone gallery and taking a screenshot, then renaming{" "}
        <code>Screenshot.png</code> to <code>signature.jpg</code> does not change its real image
        encoding—so SSC&apos;s backend rejects the upload as an invalid format. Even WhatsApp
        downloads or iPhone HEIC captures often fail MIME checks if not converted properly.
      </p>
      <p>
        <strong>How to fix it:</strong> Export a genuine binary JPEG (<code>.jpg</code>) file from
        a browser-based canvas resizer instead of renaming screenshots or compressed chat images.
      </p>

      <h2>Reason 7 — Signature Does Not Match the Exam Hall</h2>
      <p>
        Your uploaded signature prints directly onto your SSC admit card and exam attendance
        sheet. If you rush a messy scribble online just to beat the deadline and then sign differently
        at your Tier I/Tier II center or Document Verification, invigilators may flag an identity
        mismatch and withhold your final candidature.
      </p>
      <p>
        <strong>How to fix it:</strong> Sign two or three times cleanly on white paper, choose the
        signature matching your natural exam-day handwriting, and keep a backup saved safely across
        your phone and cloud drive.
      </p>

      <h2>How to Make a Correct SSC Signature in 2 Minutes</h2>
      <p>
        You can prepare a clean, compliant file without installing Photoshop or uploading personal
        documents to unknown servers using our free{" "}
        <Link href="/ssc-signature-resizer">SSC Signature Resizer</Link> directly inside your phone
        or desktop browser:
      </p>
      <ol>
        <li>
          Sign clearly with a dark black ink pen on plain unruled white paper and snap a crisp
          overhead photo in bright daylight without shadows.
        </li>
        <li>
          Open <Link href="/ssc-signature-resizer">SSC Signature Resizer</Link> and choose your
          signature image—cropping and compression run 100% locally inside your browser.
        </li>
        <li>
          Crop tightly around your strokes inside <strong>140 × 60 px</strong> (or pick the{" "}
          <strong>6.0 × 2.0 cm / 480 × 160 px</strong> preset if prompted by your notice), and tap{" "}
          <strong>Brighten White Paper</strong> if the sheet looks gray or uneven.
        </li>
        <li>
          Keep Target Size around <strong>15 KB</strong> inside the 10–20 KB range, inspect the
          crisp preview, download the JPG, and upload it directly onto <code>ssc.gov.in</code> before
          final confirmation.
        </li>
      </ol>

      <p className="rounded-xl border border-[#0F1530]/15 bg-[#FFF8EC] p-4 text-sm text-[#0F1530]">
        <strong>Disclaimer:</strong> PhotoBhai is not affiliated with the Staff Selection Commission
        (SSC). Specifications occasionally update between OTR cycles—always verify the exact KB and
        pixel requirements inside your official SSC exam notification before submitting.
      </p>
    </ArticleLayout>
  );
}
