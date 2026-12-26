import type { Metadata } from "next";
import Link from "next/link";
import ArticleLayout from "@/components/ArticleLayout";
import type { RelatedToolLink } from "@/components/ExamToolSections";
import { articleMetadata, type FaqItem } from "@/lib/seo";

const ARTICLE_TITLE = "Photo Size in KB, Pixels & CM: Simple Guide for Exam Forms";
const ARTICLE_DESCRIPTION =
  "Confused by 20 KB, 140×60 pixels and 3.5×4.5 cm? A simple explanation of file size vs dimensions vs print size for exam form photos.";
const ARTICLE_SLUG = "/blog/photo-size-kb-pixels-cm-explained";
const PUBLISHED_AT = "2026-12-26";

export const metadata: Metadata = articleMetadata({
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  slug: ARTICLE_SLUG,
  publishedAt: PUBLISHED_AT,
});

const faqs: FaqItem[] = [
  {
    question: "How do I check my photo's KB size on a phone or computer?",
    answer:
      "On Android or iPhone Gallery, tap Details or the Info (i) icon to see Size in KB or MB. On Windows, right-click the file and choose Properties to view Size and pixel Dimensions.",
  },
  {
    question: "Does compressing a photo to 20 KB or 50 KB ruin quality?",
    answer:
      "Not if you resize dimensions first. Shrinking a 4000 px photo directly to 20 KB looks blocky, whereas cropping to 350×450 px or 140×60 px first keeps your face and signature sharp.",
  },
  {
    question: "What does DPI mean on exam notifications?",
    answer:
      "DPI stands for Dots Per Inch—how tightly pixels pack when printed on paper. Exam studios use 200 DPI or 300 DPI to convert centimeter sizes like 3.5×4.5 cm into exact digital pixels.",
  },
  {
    question: "Can I simply rename a PNG file to JPG before uploading?",
    answer:
      "No. Changing .png to .jpg on your file name leaves PNG code inside the file, so exam portals reject it. Always export a true JPEG image using a converter or browser resizer.",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Shrink JPG, PNG & WebP photos cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Create exact 35×45 mm (413×531 px @ 300 DPI) passport photos locally.",
  },
  {
    title: "SSC Signature Resizer",
    href: "/ssc-signature-resizer",
    description: "Resize SSC signatures cleanly to 140×60 px / 6×2 cm inside 10–20 KB JPG.",
  },
];

export default function PhotoSizeKbPixelsCmExplainedPage() {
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
        Open almost any Indian exam notification and you will see three very different numbers
        listed under &ldquo;photo size&rdquo;: something in <strong>KB</strong> (like 20–50 KB),
        something in <strong>pixels</strong> (like 140×60 px or 350×450 px), and something in{" "}
        <strong>centimeters</strong> (like 3.5×4.5 cm). Most upload headaches happen simply because
        candidates assume fixing one automatically fixes the other two.
      </p>
      <p>
        Think of sending a parcel by courier. A box has a <strong>weight limit</strong> (kilograms),
        a <strong>box shape</strong> (length × width), and a <strong>material</strong>. Digital
        exam images work the exact same way—here is what each number means in plain English.
      </p>

      <h2>File Size (KB) — How Heavy the File Is</h2>
      <p>
        <strong>KB (Kilobyte)</strong> measures how heavy the image file is inside computer storage,
        just like grams or kilograms measure weight on a kitchen scale. A raw smartphone selfie
        usually weighs <strong>3,000 KB (3 MB)</strong>. By contrast, exam portals hold tiny spaces
        in their databases, so they require lightweight files such as <strong>10–20 KB</strong> or{" "}
        <strong>20–50 KB</strong>.
      </p>
      <p>
        Government upload validators are strict: if an SSC portal asks for 10 KB to 20 KB and your
        signature weighs <strong>21 KB</strong> (even 1 KB over) or <strong>9 KB</strong> (1 KB
        under), the server refuses the upload automatically. Always aim near the middle of the
        range—for example 15 KB for 10–20 KB or 35 KB for 20–50 KB—so small rounding quirks never
        block your form.
      </p>

      <h2>Dimensions (Pixels) — Width × Height of the Image</h2>
      <p>
        Every digital photo is built from a grid of tiny colored squares called{" "}
        <strong>pixels (px)</strong>. Dimensions always read as <strong>Width × Height</strong>. For
        example:
      </p>
      <ul>
        <li>
          <strong>140 × 60 pixels:</strong> 140 dots wide and 60 dots tall—a short, wide horizontal
          rectangle used for SSC and IBPS signature boxes.
        </li>
        <li>
          <strong>350 × 450 pixels:</strong> 350 dots wide and 450 dots tall—an upright vertical
          rectangle used for passport portraits on UPSC, State PSC, and defence forms.
        </li>
      </ul>
      <p>
        Never confuse width and height. Uploading a 450 × 350 horizontal image into a 350 × 450
        portrait slot stretches your face sideways or gets rejected immediately.
      </p>

      <h2>Print Size (CM / MM) — How CM Converts to Pixels at 200 and 300 DPI</h2>
      <p>
        <strong>Centimeters (cm)</strong> and <strong>millimeters (mm)</strong> are real-world ruler
        measurements—like holding a printed 3.5 × 4.5 cm (35 × 45 mm) passport photo in your hand.
        Because computer screens count pixels instead of centimeters, portals use{" "}
        <strong>DPI (Dots Per Inch)</strong>—typically 200 DPI or 300 DPI—to convert ruler size into
        exact pixel grids:
      </p>

      <table>
        <thead>
          <tr>
            <th>Print Size (CM)</th>
            <th>At 200 DPI (Standard Scan)</th>
            <th>At 300 DPI (High Quality)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>3.5 × 4.5 cm (Passport Photo)</td>
            <td>276 × 354 px</td>
            <td>413 × 531 px</td>
          </tr>
          <tr>
            <td>3.5 × 1.5 cm (Signature Box)</td>
            <td>276 × 118 px</td>
            <td>413 × 177 px</td>
          </tr>
          <tr>
            <td>6.0 × 2.0 cm (SSC OTR Signature)</td>
            <td>472 × 157 px</td>
            <td>709 × 236 px</td>
          </tr>
        </tbody>
      </table>
      <p>
        When a notification mentions 3.5 × 4.5 cm without giving exact pixel numbers, any crisp
        portrait matching the same <strong>7 : 9 aspect ratio</strong>—such as 350 × 450 px or 413
        × 531 px—fits neatly inside the portal box.
      </p>

      <h2>Why a Photo Can Be Right in Pixels Yet Wrong in KB (And the Reverse)</h2>
      <p>
        Pixels and KB are independent, just like a pillow and a brick can occupy the exact same box
        dimensions yet weigh very differently.
      </p>
      <ul>
        <li>
          <strong>Right pixels, wrong KB:</strong> You crop your portrait to 350 × 450 px and save it
          at 100% PNG or ultra-high JPEG quality. It hits 180 KB—perfect pixels, yet rejected by an
          IBPS portal capped at 50 KB.
        </li>
        <li>
          <strong>Right KB, wrong pixels:</strong> You compress a giant 3000 × 4000 px phone photo
          down to 40 KB without cropping dimensions. The KB passes, yet the portal throws a dimension
          error because 3000 × 4000 exceeds the pixel cap.
        </li>
      </ul>
      <p>
        That is why PhotoBhai always resizes <strong>pixel dimensions first</strong> and adjusts{" "}
        <strong>JPEG compression second</strong> until both targets pass cleanly on the first try.
        Checking only one number—without matching the other—is the fastest way to get stuck on a
        midnight submission deadline.
      </p>

      <h2>JPG vs PNG — Why Portals Ask for JPG and Why PNG Files Are Heavier</h2>
      <p>
        Look closely at format requirements: practically every exam site accepts{" "}
        <strong>JPG / JPEG</strong> and rejects PNG or WebP. JPG uses smart visual compression
        designed for photographs—trimming subtle imperceptible color shifts so a sharp passport
        portrait drops cleanly into 20–50 KB.
      </p>
      <p>
        <strong>PNG</strong>, on the other hand, uses lossless storage meant for logos, icons, and
        phone screenshots, keeping every single pixel untouched. That makes the exact same portrait
        3 to 5 times heavier in PNG than JPG, pushing you over strict KB limits. Always export
        genuine <code>.jpg</code> files directly instead of converting screenshots manually.
      </p>

      <h2>Quick Reference Table — Common Exam Photo &amp; Signature Specs</h2>
      <table>
        <thead>
          <tr>
            <th>Exam / Purpose</th>
            <th>File Size (KB)</th>
            <th>Dimensions / Ratio</th>
            <th>Format</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>SSC Signature (CGL/CHSL/MTS)</td>
            <td>10–20 KB</td>
            <td>140 × 60 px (or 6.0 × 2.0 cm)</td>
            <td>JPG</td>
          </tr>
          <tr>
            <td>NEET UG Passport Photo</td>
            <td>10–200 KB</td>
            <td>3.5 × 4.5 cm (min 80% face)</td>
            <td>JPG</td>
          </tr>
          <tr>
            <td>UPSC Photo (CSE/NDA/CDS)</td>
            <td>20–300 KB</td>
            <td>Min 350 × 350 px (max 1000 px)</td>
            <td>JPG</td>
          </tr>
          <tr>
            <td>Standard Passport Photo</td>
            <td>20–200 KB</td>
            <td>35 × 45 mm (413 × 531 px @ 300 DPI)</td>
            <td>JPG</td>
          </tr>
        </tbody>
      </table>
      <p>
        Use our free browser-only tools—<Link href="/compress-image-to-20kb">Compress Image to 20 KB</Link>,{" "}
        <Link href="/passport-size-photo-maker">Passport Size Photo Maker</Link>, and{" "}
        <Link href="/ssc-signature-resizer">SSC Signature Resizer</Link>—to hit both exact pixels
        and exact KB in one click.
      </p>

      <p className="rounded-xl border border-[#0F1530]/15 bg-[#FFF8EC] p-4 text-sm text-[#0F1530]">
        <strong>Disclaimer:</strong> Photo and signature specifications vary by exam board and
        update across notification cycles. Always verify exact KB, pixel dimensions, and format in
        your official exam notification before submitting.
      </p>
    </ArticleLayout>
  );
}
