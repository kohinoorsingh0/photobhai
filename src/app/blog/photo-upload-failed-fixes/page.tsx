import type { Metadata } from "next";
import Link from "next/link";
import ArticleLayout from "@/components/ArticleLayout";
import type { RelatedToolLink } from "@/components/ExamToolSections";
import { articleMetadata, type FaqItem } from "@/lib/seo";

const ARTICLE_TITLE = "Photo Upload Failed in Exam Form? 8 Fixes That Work";
const ARTICLE_DESCRIPTION =
  "Upload button spinning, 'invalid file' error, size rejected — the 8 real causes of exam form photo upload failure and the fix for each.";
const ARTICLE_SLUG = "/blog/photo-upload-failed-fixes";
const PUBLISHED_AT = "2026-12-26";

export const metadata: Metadata = articleMetadata({
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  slug: ARTICLE_SLUG,
  publishedAt: PUBLISHED_AT,
});

const faqs: FaqItem[] = [
  {
    question: "Why do iPhone photos (HEIC) fail on government exam sites?",
    answer:
      "Apple saves photos in .heic format by default, which Indian exam servers cannot read. Re-export your photo through a browser-based JPG resizer so it converts into a real JPEG file.",
  },
  {
    question: "My file is exactly at the limit (e.g., 20 KB or 50 KB) — why did it fail?",
    answer:
      "Windows and macOS round file sizes slightly differently using 1024 vs 1000 bytes per KB. A file shown as 20 KB can measure 20.4 KB on the portal—aim 2–4 KB inside the ceiling instead.",
  },
  {
    question: "Does photo upload work cleanly on mobile browsers?",
    answer:
      "Yes, updated Chrome or Safari works smoothly on most portals if you use Desktop Site mode when buttons clip, keep clean Downloads names, and avoid inside-app browsers like WhatsApp.",
  },
  {
    question: "I already paid the form fee, then noticed my uploaded photo looks wrong—what now?",
    answer:
      "Wait for the exam board's official Correction Window (many SSC, NTA, and PSC exams open one for 2–3 days) or contact the portal's helpline with your registration number right away.",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Shrink JPG, PNG, WebP, or HEIC images cleanly under 20, 50, 100, or 200 KB.",
  },
  {
    title: "Image to PDF",
    href: "/image-to-pdf",
    description: "Combine multi-page document scans into a clean A4 PDF inside your browser.",
  },
  {
    title: "Compress PDF to 200 KB",
    href: "/compress-pdf-to-200kb",
    description: "Shrink certificate & marksheet PDFs locally under 100, 200, or 300 KB caps.",
  },
];

export default function PhotoUploadFailedFixesPage() {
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
        It is 11:30 PM on the final deadline night, your details are typed in, and suddenly the{" "}
        <strong>Upload Photo</strong> button keeps spinning forever—or flashes a red{" "}
        <em>&ldquo;Invalid file&rdquo;</em> error. Every exam candidate knows that panic. The good
        news is that upload failures are almost never random: nine times out of ten, one specific
        technical rule stopped the file. Work through these <strong>8 fixes</strong> in order to
        clear the error in two minutes.
      </p>

      <h2>1. File Above Maximum KB Limit</h2>
      <p>
        Modern phone cameras capture 2–6 MB images, whereas SSC, UPSC, and IBPS portals cap files
        strictly between 20 KB and 300 KB. Worse, even being <strong>1 KB over</strong> (such as 51
        KB on a 50 KB cap) fails immediately.
      </p>
      <p>
        <strong>Fix:</strong> Compress cleanly inside <Link href="/compress-image-to-20kb">Compress
        Image to 20 KB</Link> (or 50/100/200 KB) and target 3–5 KB below the maximum limit so byte
        rounding never pushes you over.
      </p>

      <h2>2. File Below Minimum KB Floor</h2>
      <p>
        Portals enforce a minimum floor too—such as 10 KB for SSC, 20 KB for IBPS/UPSC, or 30 KB
        for RRB signatures. Over-compressed tiny files (say 7 KB or 14 KB) look blurry, so servers
        reject them just as strictly as oversized ones.
      </p>
      <p>
        <strong>Fix:</strong> Never crush an image with maximum compression. Aim near the middle of
        your notification&apos;s allowed range (for instance 15 KB for 10–20 KB, or 38 KB for 30–49 KB).
      </p>

      <h2>3. PNG, WebP, or HEIC Instead of JPG</h2>
      <p>
        Screenshots save as <code>.png</code>, modern iPhones shoot <code>.heic</code>, and Chrome
        downloads often save <code>.webp</code>. Simply renaming <code>Screenshot.png</code> to{" "}
        <code>photo.jpg</code> does not convert the file—government backend checks inspect raw file
        headers and throw <em>&ldquo;Only JPG/JPEG allowed.&rdquo;</em>
      </p>
      <p>
        <strong>Fix:</strong> Re-save your photo through a real browser canvas resizer so the
        downloaded file carries genuine binary JPEG headers inside.
      </p>

      <h2>4. Wrong Pixel Dimensions or Inverted Ratio</h2>
      <p>
        Many portals check pixel width and height before accepting a file: SSC expects 140×60 px
        signatures, IBPS checks 200×230 px photos, and UPSC enforces at least 350×350 px. Uploading
        a square photo into a vertical rectangle or swapping width and height breaks dimension checks.
      </p>
      <p>
        <strong>Fix:</strong> Match the exact pixel dimensions or aspect ratio first using the exam
        preset on PhotoBhai, then compress to target KB.
      </p>

      <h2>5. File Name With Spaces or Special Characters</h2>
      <p>
        Legacy government portals built on older Java or ASP.NET backends often choke on long file
        names with spaces, parentheses, dots, Hindi characters, or emojis—such as{" "}
        <code>IMG_2026 (1) final copy.jpg</code> or <code>my.photo@2026.jpg</code>. Instead of
        giving a clear error message, the upload button simply hangs forever or throws an
        unexpected script exception.
      </p>
      <p>
        <strong>Fix:</strong> Rename your final files cleanly using short lowercase letters and
        numbers only, with zero spaces or extra punctuation: <code>photo.jpg</code>,{" "}
        <code>sign.jpg</code>, or <code>marksheet.pdf</code>.
      </p>

      <h2>6. Slow Internet or Portal Rush Hour Timeout</h2>
      <p>
        On the last two days of SSC, NEET, or State Police registration, lakhs of students hit the
        same upload server together. If a weak mobile hotspot drops packets mid-request, the
        spinner keeps rotating until your session token silently expires in the background.
      </p>
      <p>
        <strong>Fix:</strong> Log out completely, reconnect to stable 4G/5G or broadband, sign
        back in freshly without multiple open tabs, and submit during calm early morning hours (5:30
        AM – 8:30 AM IST) whenever possible.
      </p>

      <h2>7. Browser Cache or Outdated Browser</h2>
      <p>
        Old cached JavaScript scripts, ad-blockers, or built-in browsers inside Telegram and
        WhatsApp often break file-picker events or CSRF upload tokens on government websites.
      </p>
      <p>
        <strong>Fix:</strong> Open the exam portal inside a fresh <strong>Google Chrome or
        Microsoft Edge Incognito window</strong> with extensions turned off, or switch Desktop Site
        mode on mobile.
      </p>

      <h2>8. Photo Sent or Edited Through WhatsApp</h2>
      <p>
        Clicking a passport photo on one phone and sending it to another phone via WhatsApp
        strips EXIF camera details, compresses aggressively at odd resolutions, and sometimes saves
        screenshots or cropped forward images in broken wrappers—causing &ldquo;corrupted JPEG&rdquo;
        or unreadable dimension errors on strict government uploaders.
      </p>
      <p>
        <strong>Fix:</strong> Transfer originals over USB cable, Nearby Share, AirDrop, email
        attachment, or simply resize the original photo directly inside PhotoBhai on the same
        phone where you clicked it.
      </p>

      <h2>The 2-Minute Pre-Upload Check</h2>
      <p>
        Before logging back into the form, verify all four technical details inside your Downloads
        folder:
      </p>
      <ol>
        <li>
          <strong>Format:</strong> Genuine <code>.jpg</code> / <code>.jpeg</code> for portraits and
          signatures (or crisp <code>.pdf</code> under 200 KB for certificates and marksheets via{" "}
          <Link href="/image-to-pdf">Image to PDF</Link> and{" "}
          <Link href="/compress-pdf-to-200kb">Compress PDF to 200 KB</Link>).
        </li>
        <li>
          <strong>KB Size:</strong> Safely 2–5 KB inside both the minimum floor and maximum cap.
        </li>
        <li>
          <strong>Pixels:</strong> Exact Width × Height and upright orientation required by your
          active notification.
        </li>
        <li>
          <strong>File Name:</strong> Short alphanumeric name without spaces (<code>photo.jpg</code>).
        </li>
      </ol>

      <h2>If the Portal Still Refuses — 4 Final Troubleshooting Steps</h2>
      <p>
        Tried every check above and the form still stalls? Run these four quick resets: first,
        switch from mobile Chrome to a desktop browser (or vice versa); second, clear browser site
        cookies for the portal domain and sign in fresh; third, try uploading during early morning
        hours when servers run fast; fourth, keep already-resized backup copies ready on your device
        so your portal session never times out while editing. Always verify exact specs inside your
        active official exam notification before final submission.
      </p>
    </ArticleLayout>
  );
}
