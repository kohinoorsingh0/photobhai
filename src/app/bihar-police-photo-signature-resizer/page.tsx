import dynamic from "next/dynamic";
import type { Metadata } from "next";
import ExamToolSections, {
  ExamBreadcrumb,
  type RelatedToolLink,
} from "@/components/ExamToolSections";
import type { MultiPresetSlot } from "@/components/MultiPresetResizer";
import { EXAM_PRESETS } from "@/lib/presets";
import { toolMetadata, type BreadcrumbItem, type FaqItem, type HowToStep } from "@/lib/seo";

const MultiPresetResizer = dynamic(() => import("@/components/MultiPresetResizer"), {
  loading: () => (
    <div className="rounded-2xl border border-[#0F1530]/15 bg-white p-8 text-center text-sm text-[#1F2937]">
      Loading Bihar Police 3-file resizer…
    </div>
  ),
});

const PAGE_TITLE = "Bihar Police Photo & Signature Resizer Online";
const PAGE_DESCRIPTION =
  "Resize your Bihar Police Constable photo to 15–25 KB and English and Hindi signatures to 15–25 KB each online. Free, no signup, files stay in your browser.";
const PAGE_SLUG = "/bihar-police-photo-signature-resizer";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const photoPreset = EXAM_PRESETS["bihar-police-photo"];
const enSigPreset = EXAM_PRESETS["bihar-police-en-sig"];
const hiSigPreset = EXAM_PRESETS["bihar-police-hi-sig"];

const slots: MultiPresetSlot[] = [
  {
    slotId: "slot-photo",
    stepNumber: 1,
    title: "Passport Photo",
    subtitle: "White/light background, 15–25 KB JPG",
    preset: photoPreset,
    uploadTitle: "Upload Bihar Police Passport Photo",
    downloadFilename: "bihar-police-photo-15-25kb.jpg",
    pixelOptions: [
      { label: "276 × 354 px (Default)", widthPx: 276, heightPx: 354 },
      { label: "413 × 531 px", widthPx: 413, heightPx: 531 },
      { label: "200 × 230 px", widthPx: 200, heightPx: 230 },
    ],
  },
  {
    slotId: "slot-en-sig",
    stepNumber: 2,
    title: "English Signature",
    subtitle: "Black/blue ink on white paper, 15–25 KB JPG",
    preset: enSigPreset,
    uploadTitle: "Upload English Signature",
    downloadFilename: "bihar-police-english-signature-15-25kb.jpg",
  },
  {
    slotId: "slot-hi-sig",
    stepNumber: 3,
    title: "Hindi Signature",
    subtitle: "Kaale/neele ink, safed kagaz, 15–25 KB JPG",
    preset: hiSigPreset,
    uploadTitle: "Upload Hindi Signature",
    downloadFilename: "bihar-police-hindi-signature-15-25kb.jpg",
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "State Police", path: "/#state-police" },
  { name: "Bihar Police Photo & Signature Resizer", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Prepare your colour photo and two paper signatures",
    text: "Keep a recent passport-size colour photo on a plain white or light background, plus one English signature and one Hindi signature written in black or blue ink on plain white paper.",
  },
  {
    name: "Resize the passport photograph to 15–25 KB",
    text: "Upload your photo in Section 1, select the pixel dimension matching your CSBC advertisement (276×354, 413×531, or 200×230 px), crop around your face and shoulders, and download the 15–25 KB JPG.",
  },
  {
    name: "Crop and compress your English signature to 15–25 KB",
    text: "Upload your English signature in Section 2, crop tightly with clean white margins, check that the readiness tracker shows 15–25 KB Ready, and download the JPG.",
  },
  {
    name: "Crop and compress your Hindi signature to 15–25 KB",
    text: "Upload your Hindi signature in Section 3, optionally brighten the white paper for clear matras, verify 3/3 Ready in the tracker, and download the JPG.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. You can resize your Bihar Police Constable photograph, English signature, and Hindi signature completely free with no signup, no watermarks, and unlimited attempts.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every image is cropped and compressed directly inside your phone or desktop browser using HTML5 Canvas. Your photo and signatures never leave your device.",
  },
  {
    question: "What are the official Bihar Police photo and signature sizes?",
    answer:
      "CSBC Bihar Police Constable forms strictly require each of the three files—Photograph, English Signature, and Hindi Signature—to be in JPG/JPEG format between 15 KB and 25 KB. Always confirm your specific advertisement PDF on csbc.bihar.gov.in.",
  },
  {
    question: "Do I need both English and Hindi signatures?",
    answer:
      "Yes. Unlike SSC or RRB forms that ask for one signature, CSBC Bihar Police online applications require two separate signature files: one signed in English and another signed in Hindi, both 15–25 KB JPG.",
  },
  {
    question: "What pixels should I use?",
    answer:
      "Different portals and websites quote 413×531 px, 276×354 px, or 200×230 px because CSBC advertisements emphasize the 15–25 KB file size rather than one single pixel value. Use the pixel option listed in your official CSBC notice and verify KB stays between 15–25 KB.",
  },
];

const specRows = [
  { label: "Exam / Board", value: "Bihar Police Constable (CSBC — csbc.bihar.gov.in)" },
  { label: "1. Photograph Size", value: "15 KB to 25 KB, JPG/JPEG, white or light background" },
  { label: "2. English Signature Size", value: "15 KB to 25 KB, JPG/JPEG, black/blue ink on white paper" },
  { label: "3. Hindi Signature Size", value: "15 KB to 25 KB, JPG/JPEG, black/blue ink on white paper" },
  {
    label: "Photo Pixel Variants",
    value: "Notice-dependent (sites cite 413×531, 276×354, or 200×230 px — verify in PDF)",
  },
  { label: "Signature Style", value: "Running handwriting (English) + clear Hindi script (no block caps)" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "UP Police Signature Resizer",
    href: "/up-police-signature-resizer",
    description: "Resize UP Police Constable & SI signatures cleanly inside portal limits.",
  },
  {
    title: "SSC Signature Resizer",
    href: "/ssc-signature-resizer",
    description: "Prepare 10–20 KB, 140×60 px JPG signatures for SSC CGL, CHSL, MTS & GD.",
  },
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Crop 3.5×4.5 cm colour passport photos for general Indian exam forms.",
  },
  {
    title: "White Background Photo Maker",
    href: "/white-background-photo-maker",
    description: "Clean up brightness, contrast, and white fills on passport photographs.",
  },
];

export default function BiharPoliceResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      {/* Pixel Conflict Warning Banner */}
      <div
        role="note"
        data-testid="pixel-conflict-warning"
        className="mb-4 rounded-xl border-2 border-[#0F1530] bg-[#C8F542] px-4 py-3 text-sm font-semibold text-[#0F1530]"
      >
        <p className="font-extrabold">
          Pixel Notice Conflict (413×531 vs 276×354 vs 200×230):
        </p>
        <p className="mt-1">
          Alag-alag sites Bihar Police photo ke liye 413×531, 276×354 ya 200×230 px
          batati hain. Apne notification mein diye pixels hi use karo, ye page KB target
          pehle set karta hai, pixels notification se verify karo.
        </p>
      </div>

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        Bihar Police Photo &amp; Signature Resizer Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Create all 3 required Bihar Police Constable (CSBC) JPG files in one place:
        Photograph (15–25 KB), English Signature (15–25 KB), and Hindi Signature (15–25
        KB).
      </p>

      {/* 3-File Interactive Tool at Top */}
      <div className="mt-5">
        <MultiPresetResizer slots={slots} />
      </div>

      <ExamToolSections
        preset={photoPreset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Resize Bihar Police Photo, English & Hindi Signatures (15–25 KB)"
        howToDescription="Step-by-step guide to prepare all three 15–25 KB JPG files required for CSBC Bihar Police Constable recruitment forms."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with Bihar Police. Verify the size in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="Bihar Police Constable Photo, English & Hindi Signature Guide"
      >
        <p>
          Filling out the Central Selection Board of Constable (<strong>CSBC</strong>)
          Bihar Police Constable application form requires preparing{" "}
          <strong>three separate image files</strong> instead of two. Alongside your
          passport-size colour photograph, the portal asks you to upload both an{" "}
          <strong>English signature</strong> and a <strong>Hindi signature</strong>. Each
          of these three files must sit strictly inside the narrow{" "}
          <strong>15 KB to 25 KB</strong> window in JPEG/JPG format. If even one file
          drops to 14.5 KB or goes up to 25.4 KB, the form blocks submission.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Bihar Police Form Mein 3 Files Kaise Banayein
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>File 1 — Passport Photo (15–25 KB JPG):</strong> Use a recent colour
            photograph taken against a plain white or light-coloured background within
            the last few months. Upload it in Section 1 above, confirm the pixel preset
            against your official CSBC advertisement (276×354 px, 413×531 px, or
            200×230 px), keep both ears and eyes clearly visible, and download the JPG.
          </li>
          <li>
            <strong>File 2 — English Signature (15–25 KB JPG):</strong> Sign in running
            handwriting on plain white unruled paper using black or blue ink. Upload it
            in Section 2, crop tightly around the signature with a small clean white
            border, check the 15–25 KB badge, and download.
          </li>
          <li>
            <strong>File 3 — Hindi Signature (15–25 KB JPG):</strong> Sign clearly in
            Devanagari Hindi script on a separate blank area of white paper, upload it in
            Section 3, verify that all three boxes in the Readiness Tracker turn green
            (<code>3/3 Ready</code>), and download.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Hindi Signature Kaise Likhna Hai (Kaale/Neele Ink, Safed Kagaz)
        </h3>
        <p>
          Many applicants lose clarity on their Hindi signature because they write too
          small or photograph it on ruled notebook paper. Take a clean, unruled white A4
          sheet and use a smooth <strong>black or dark blue ballpoint/gel pen</strong>.
          Write your Hindi signature naturally in clear Devanagari letters so the top
          shirorekha (headline) and matras remain sharp and unbroken—do not overwrite or
          scratch over strokes. Avoid pencil, light-coloured gel pens, or lined register
          pages.
        </p>
        <p>
          When clicking the photo with your smartphone, stand near bright natural
          daylight and hold the camera straight above the paper without flash glare. If
          indoor bulbs make the white sheet look yellow or grey, tap{" "}
          <em>Brighten White Paper</em> in Section 3 and raise the{" "}
          <em>Ink Contrast</em> slider slightly so the Hindi lettering stands out crisply
          against a bright white background.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Why Bihar Police Rejects Photo &amp; Signature Uploads
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Missing the 15–25 KB window:</strong> A 10 KB range is tight. Mobile
            apps often compress signatures down to 5–8 KB (below the 15 KB floor) or
            leave photos at 35+ KB. PhotoBhai targets 20 KB inside 15–25 KB for all three
            uploads.
          </li>
          <li>
            <strong>Mixing up English and Hindi signature slots:</strong> Uploading your
            English signature twice or putting both signatures inside a single image file
            leads to document mismatch or rejection during scrutiny. Always upload two
            separate single-signature JPGs.
          </li>
          <li>
            <strong>Writing English signature in CAPITAL letters:</strong> CSBC
            guidelines do not accept signatures written entirely in uppercase block
            letters. Sign in normal running hand matching your admit card and exam day
            signature.
          </li>
          <li>
            <strong>Dark shadows, tinted glasses, or caps in photo:</strong> Photographs
            with dark backgrounds, selfie filters, hats, caps, or sunglasses are flagged
            invalid. Keep your face straight, neutral, and evenly lit.
          </li>
          <li>
            <strong>Ignoring notification-specific pixel notes:</strong> Because CSBC
            circulars primarily enforce KB size while different websites quote 413×531,
            276×354, or 200×230 pixels, always open your official notification PDF from{" "}
            <a
              href="https://csbc.bihar.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-[#0F1530]"
            >
              csbc.bihar.gov.in
            </a>{" "}
            and select the matching pixel option before submitting.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Quick Checklist Before Submitting Your CSBC Form
        </h3>
        <p>
          Before hitting final submit on the CSBC application portal, confirm all three
          files in PhotoBhai&apos;s Readiness Tracker show <strong>Ready</strong> between
          15 KB and 25 KB, open each downloaded JPG once in your gallery to verify your
          face and both signatures look sharp and upright, and keep a copy of the exact
          three JPG files saved safely for admit card and document verification stages.
        </p>
        <p>
          Because CSBC portals sometimes show a preview box immediately after upload,
          double-check that your photograph shows natural skin tones without harsh flash
          reflections, your English signature is not cut off on either side, and your
          Hindi signature does not have smudged matras or grey background shadows. If
          any preview looks slightly blurry or too tight at the border, reopen that
          section above, adjust the zoom slider or paper contrast, and export a fresh
          15–25 KB JPG in seconds—every step runs 100% locally inside your browser
          without uploading personal documents to an external server.
        </p>
      </ExamToolSections>
    </div>
  );
}
