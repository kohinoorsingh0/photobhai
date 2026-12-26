import type { Metadata } from "next";
import Link from "next/link";
import ArticleLayout from "@/components/ArticleLayout";
import type { RelatedToolLink } from "@/components/ExamToolSections";
import { articleMetadata, type FaqItem } from "@/lib/seo";

const ARTICLE_TITLE = "Live Photo Capture vs Upload: SSC, RRB & Police Rules";
const ARTICLE_DESCRIPTION =
  "SSC, RRB and UP Police now capture your photo live in the form. What that means, what you still upload, and how to prepare so capture does not fail.";
const ARTICLE_SLUG = "/blog/live-photo-capture-vs-upload";
const PUBLISHED_AT = "2026-12-26";

export const metadata: Metadata = articleMetadata({
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  slug: ARTICLE_SLUG,
  publishedAt: PUBLISHED_AT,
});

const faqs: FaqItem[] = [
  {
    question: "Can I upload a saved photo instead of using live webcam capture?",
    answer:
      "No. On portals with mandatory live capture like ssc.gov.in or UPPRPB, the file-browse button for your photograph is replaced completely by a live webcam or official app camera window.",
  },
  {
    question: "My live photo captured badly—can I retake it before submitting?",
    answer:
      "Yes, on most portals you can click Retake / Capture Again as many times as needed before locking final form submission—though some portals like CUET block edits once saved.",
  },
  {
    question: "Which browser works best for live photo capture on government sites?",
    answer:
      "Updated Google Chrome or Microsoft Edge on desktop or Android works most reliably for camera permissions. Avoid old in-app browsers inside Telegram or WhatsApp.",
  },
  {
    question: "Should I fill a live-capture form at home or at a cyber cafe?",
    answer:
      "A well-lit home setup with your own laptop or phone beats a crowded cyber cafe—cafes often have dim webcams, busy people walking behind you, and harsh overhead glare.",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "SSC Signature Resizer",
    href: "/ssc-signature-resizer",
    description: "Prepare your 10–20 KB JPG SSC signature before opening the live-capture form.",
  },
  {
    title: "RRB Signature Resizer",
    href: "/rrb-signature-resizer",
    description: "Resize Railway RRB signatures strictly to 30–49 KB JPG in seconds.",
  },
  {
    title: "UP Police Signature Resizer",
    href: "/up-police-signature-resizer",
    description: "Format UPPRPB signature JPG cleanly alongside live photo capture.",
  },
];

export default function LivePhotoCaptureVsUploadPage() {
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
        Many candidates spend thirty minutes resizing an old studio picture to 50 KB, log into{" "}
        <code>ssc.gov.in</code> or UP Police to submit their form, and suddenly hit a surprise:
        there is no &ldquo;Upload Photo&rdquo; button at all. Instead, the website pops open their
        webcam or asks them to scan a QR code for a live selfie. If you are sitting in a dim room
        or wearing a cap when that happens, your application stalls immediately.
      </p>
      <p>
        Understanding the difference between <strong>live photo capture</strong> and{" "}
        <strong>manual document upload</strong>—and preparing your desk lighting plus signature
        JPG beforehand—saves hours of stress and prevents blurry admit card rejections on exam
        day.
      </p>

      <h2>What Live Capture Means &amp; Why Exams Shifted to It</h2>
      <p>
        <strong>Live photo capture</strong> means the exam portal takes your photograph in real time
        using your laptop webcam, front phone camera, or an official mobile companion app (such as
        the MySSC app). You cannot select an existing file from your phone gallery, WhatsApp
        downloads, or Pendrive.
      </p>
      <p>
        Exam boards shifted to live capture for one primary reason: <strong>preventing
        impersonation and solver-gang fraud</strong>. Earlier, fraudsters edited mixed faces or
        uploaded outdated studio pictures so dummy candidates could appear in exam halls. Capturing a
        live portrait—often linked alongside Aadhaar biometric matching—locks in the real
        candidate&apos;s fresh appearance on the spot and stops studio photo tampering completely.
      </p>

      <h2>Which Exams Capture Live and What You Still Upload</h2>
      <p>
        Even on live-capture portals, you still have to scan and upload your{" "}
        <strong>signature</strong> manually (and sometimes thumb impressions or certificates).
        Different boards follow different combinations:
      </p>

      <table>
        <thead>
          <tr>
            <th>Exam / Board</th>
            <th>Photograph Rule</th>
            <th>What You Still Upload Manually</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>SSC (CGL / CHSL / MTS / GD)</td>
            <td>Live Capture via webcam or MySSC app</td>
            <td>Signature only (10–20 KB, 140×60 px / 6×2 cm JPG)</td>
          </tr>
          <tr>
            <td>RRB (NTPC / ALP / Group D / JE)</td>
            <td>Live Capture or guided portal capture per CEN</td>
            <td>Signature (30–49 KB, min 140×60 px JPG)</td>
          </tr>
          <tr>
            <td>UP Police (UPPRPB)</td>
            <td>Live Webcam Photo Capture in portal</td>
            <td>Signature (30–50 KB / 5–20 KB JPG, 140×60 px)</td>
          </tr>
          <tr>
            <td>NTA NEET UG</td>
            <td>File Upload (no live-only replacement)</td>
            <td>Passport photo (10–200 KB), 4×6 Postcard, Signature &amp; Thumb/Fingers</td>
          </tr>
          <tr>
            <td>NTA CUET UG</td>
            <td>Both File Upload + Live Webcam Capture</td>
            <td>Passport photo (10–200 KB) + Signature (10–50 KB JPG)</td>
          </tr>
        </tbody>
      </table>

      <h2>How to Pass Live Capture on the First Try</h2>
      <p>
        Portal face-detection boxes reject noisy webcam frames within seconds. Set up these five
        basics before clicking &ldquo;Capture Photo&rdquo;:
      </p>
      <ul>
        <li>
          <strong>Even light on your face:</strong> Sit facing a bright daytime window or place a
          soft table lamp in front of your screen—never sit with a window or ceiling tube behind
          your head.
        </li>
        <li>
          <strong>Plain clean background:</strong> Sit two feet in front of a white or light
          unpatterned wall so curtains, cupboards, or family members do not confuse face detection.
        </li>
        <li>
          <strong>No cap or glasses glare:</strong> Remove hats, masks, and sunglasses. If you wear
          prescription glasses daily, angle your face slightly away from screen reflection so your
          eyes stay crystal clear.
        </li>
        <li>
          <strong>Allow camera permission:</strong> Click &ldquo;Allow&rdquo; immediately when Chrome
          asks for camera access—if blocked earlier, click the lock/settings icon in the address bar
          and reset permissions.
        </li>
        <li>
          <strong>Stable internet connection:</strong> High-speed broadband or strong 4G/5G keeps
          live verification frames from timing out mid-upload.
        </li>
      </ul>

      <h2>Common Live-Capture Failures and How to Fix Them</h2>
      <p>
        When live photo capture displays red warnings, one of four glitches is usually responsible:
      </p>
      <ol>
        <li>
          <strong>&ldquo;Face not detected&rdquo; or red oval error:</strong> Your room is too
          dim, half your forehead is cut off, or your eyes are tilted sideways. Raise the laptop
          on a stack of books so the webcam sits at eye level and align cleanly inside the on-screen
          oval.
        </li>
        <li>
          <strong>Dark face / bright wall (Backlight problem):</strong> Sitting with your back to a
          bright window turns your face into a black silhouette. Turn your chair around so daylight
          hits your face from the front instead.
        </li>
        <li>
          <strong>Camera permission blocked or black screen:</strong> Close Zoom, Google Meet, or
          other apps holding your webcam, refresh the browser tab, and switch to incognito Chrome
          if an extension blocks media scripts.
        </li>
        <li>
          <strong>QR code / mobile app lag:</strong> On peak deadline nights, desktop webcams often
          submit faster than app QR sync—use Chrome on desktop during off-peak morning hours.
        </li>
      </ol>

      <h2>What to Keep Ready Before Starting the Form</h2>
      <p>
        Because live-capture sessions expire quickly on busy servers, never open the form empty-handed.
        Sit at a clean desk with your government ID, ink-on-white-paper scan, and ready-to-upload
        signature file saved clearly inside your Downloads folder beforehand:
      </p>
      <ul>
        <li>
          Preparing SSC CGL, CHSL, MTS, or GD? Shrink your signature safely to 10–20 KB with our{" "}
          <Link href="/ssc-signature-resizer">SSC Signature Resizer</Link> so nothing delays final
          OTR submission.
        </li>
        <li>
          Applying for Railway NTPC, Group D, or ALP? Generate an exact 30–49 KB file via our{" "}
          <Link href="/rrb-signature-resizer">RRB Signature Resizer</Link> and check preview
          sharpness.
        </li>
        <li>
          Submitting UPPRPB forms? Prepare your UP Police file in seconds using our{" "}
          <Link href="/up-police-signature-resizer">UP Police Signature Resizer</Link>.
        </li>
      </ul>
      <p>
        Having your verified signature JPG ready before logging in lets you focus cleanly on
        daylight framing, neutral posture, and eye-level camera alignment when the webcam opens.
      </p>

      <p className="rounded-xl border border-[#0F1530]/15 bg-[#FFF8EC] p-4 text-sm text-[#0F1530]">
        <strong>Disclaimer:</strong> Live capture and upload rules vary across exams and change
        from notification to notification. Always verify exact requirements in your active official
        notification PDF and preview your final PDF printout carefully before applying.
      </p>
    </ArticleLayout>
  );
}
