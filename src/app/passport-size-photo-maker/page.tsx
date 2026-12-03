import dynamic from "next/dynamic";
import type { Metadata } from "next";
import ExamToolSections, {
  ExamBreadcrumb,
  type RelatedToolLink,
} from "@/components/ExamToolSections";
import { EXAM_PRESETS } from "@/lib/presets";
import { toolMetadata, type BreadcrumbItem, type FaqItem, type HowToStep } from "@/lib/seo";

const ExamResizerTool = dynamic(() => import("@/components/ExamResizerTool"), {
  loading: () => (
    <div className="rounded-2xl border border-[#0F1530]/15 bg-white p-8 text-center text-sm text-[#1F2937]">
      Loading passport size photo maker…
    </div>
  ),
});

const PAGE_TITLE = "Passport Size Photo Maker 35x45 mm — Free";
const PAGE_DESCRIPTION =
  "Make a passport size photo 35x45 mm, 413x531 px at 300 DPI, with white background online for free. Print a 4x6 sheet. No signup, photo stays in your browser.";
const PAGE_SLUG = "/passport-size-photo-maker";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const preset = EXAM_PRESETS["passport-photo-35x45"];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Photo Tools", path: "/#photo-tools" },
  { name: "Passport Size Photo Maker", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Take a front-facing photo against a light background",
    text: "Stand facing even daylight in front of a plain white or light wall, looking straight at the camera with both ears visible and no glasses or cap.",
  },
  {
    name: "Upload your photo inside the browser",
    text: "Click Choose File or drag and drop your portrait photo. Nothing is uploaded to any server—everything runs locally on your device.",
  },
  {
    name: "Align face and shoulders inside the 35x45 mm oval guide",
    text: "Drag and zoom until your head and top of your shoulders sit comfortably inside the dotted face guide, keeping space above your hair.",
  },
  {
    name: "Download 413x531 px JPG or 4x6 print sheet",
    text: "Use Download Passport Photo JPG for a single 413×531 px (35×45 mm @ 300 DPI) image, or tap 4x6 Print Sheet (8 Photos) to save an 1800×1200 px studio print layout.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. Both the single 35×45 mm (413×531 px) passport photo download and the 8-photo 4×6 print sheet download are 100% free with no watermarks or signup.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every crop, white-background fill, compression pass, and 4×6 print sheet layout is rendered directly inside your browser using HTML5 Canvas. Your personal photos never leave your device.",
  },
  {
    question: "What is the passport photo size in India?",
    answer:
      "The standard Indian passport and government form print size is 35 × 45 mm (3.5 × 4.5 cm), which equals 413 × 531 pixels at 300 DPI. Note that some online Passport Seva uploads specify 630 × 810 px (same 35:45 ratio) and 10–250 KB.",
  },
  {
    question: "Can I print this at a photo shop?",
    answer:
      "Yes. Download the 4x6 Print Sheet (8 Photos) file, which places eight exact 35×45 mm photos onto a standard 4×6 inch (1800×1200 px at 300 DPI) glossy paper layout with cut guides. Ask any print shop or kiosk to print on 4×6 paper without cropping.",
  },
  {
    question: "Can I use this for exam forms too?",
    answer:
      "Yes. Most Indian government exam forms (Bihar Police, UPSC, IBPS, NEET, State PSC) follow the same 3.5 × 4.5 cm proportion, though each portal enforces a specific KB limit (such as 15–25 KB or 20–50 KB). Adjust the target KB slider or check the exam-specific tool before uploading.",
  },
];

const specRows = [
  { label: "Standard Print Size", value: "35 × 45 mm (3.5 × 4.5 cm)" },
  { label: "300 DPI Pixel Size", value: "413 × 531 px" },
  { label: "File Format", value: "JPG / JPEG" },
  { label: "Background", value: "Plain white (#FFFFFF) with even lighting, no shadows" },
  { label: "Print Sheet Layout", value: "4 × 6 inch (1800 × 1200 px @ 300 DPI) — 8 photos (4×2 grid)" },
  { label: "Passport Seva Digital Note", value: "Online portal upload may specify 630 × 810 px, 10–250 KB" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "White Background Photo Maker",
    href: "/white-background-photo-maker",
    description: "Clean up dim lighting and apply crisp white fills on passport photographs.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Shrink any photo or document cleanly to exact 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
  {
    title: "Add Name & Date on Photo",
    href: "/add-name-date-on-photo",
    description: "Add a crisp white name and date strip at the bottom of your passport photo.",
  },
  {
    title: "Bihar Police Photo & Signature Resizer",
    href: "/bihar-police-photo-signature-resizer",
    description: "Resize CSBC Bihar Police photo plus English and Hindi signatures to 15–25 KB.",
  },
];

export default function PassportSizePhotoMakerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        Passport Size Photo Maker 35x45 mm Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Crop your portrait to standard 35 × 45 mm (413 × 531 px at 300 DPI) with a
        white background, or generate an 8-photo 4×6 inch print sheet right in your
        browser.
      </p>

      {/* Interactive Tool at Top */}
      <div className="mt-5">
        <ExamResizerTool
          preset={preset}
          uploadTitle="Upload your portrait photo"
          downloadFilename="passport-photo-35x45mm-413x531.jpg"
          showFaceGuide={true}
          enablePrintSheet4x6={true}
        />
      </div>

      <ExamToolSections
        preset={preset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Make a 35×45 mm Passport Size Photo and 4×6 Print Sheet"
        howToDescription="Step-by-step guide to crop a 413×531 px passport photo at 300 DPI and export an 8-photo 4×6 print sheet in your browser."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with Passport Seva or any exam authority. Verify exact pixel and KB limits in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="Indian Passport Size Photo Rules (35×45 mm, 413×531 px & 4×6 Sheet Guide)"
      >
        <p>
          Whether you are preparing photographs for an Indian passport application, a
          visa dossier, college admission, or a government recruitment form, the{" "}
          <strong>35 × 45 mm (3.5 × 4.5 cm)</strong> standard is the most widely used
          format across India. At high-resolution <strong>300 DPI</strong> printing
          quality, 35 × 45 mm translates directly to <strong>413 × 531 pixels</strong>.
          Instead of visiting a studio for basic cropping or paying extra for a print
          sheet, you can crop your portrait using the on-screen face guide, export the
          single 413 × 531 px JPEG, and build a ready-to-print 8-photo 4×6 inch layout
          in seconds.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Official Passport Photo Rules in India
        </h3>
        <p>
          According to Passport Seva guidelines, small framing mistakes are the leading
          reason counters or online validators flag photographs. Follow these five core
          rules before cropping:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Plain white or very light background:</strong> Stand in front of an
            untextured white or off-white wall with even lighting on both sides of your
            face so no harsh dark shadow falls behind your head or neck.
          </li>
          <li>
            <strong>Straight head and neutral expression:</strong> Look directly into
            the camera lens with your shoulders square, mouth closed, and eyes wide open.
            Do not tilt your chin up or turn sideways.
          </li>
          <li>
            <strong>Both ears clearly visible:</strong> Tuck hair neatly behind your
            ears so the full outline of your face—from chin to forehead—and both ears
            remain unobstructed.
          </li>
          <li>
            <strong>No spectacles, caps, or dark glasses:</strong> Current passport
            guidelines disallow eyeglasses to prevent flash glare over your pupils.
            Caps, hats, and sunglasses are strictly prohibited (religious headwear is
            permitted only when it casts no shadow and leaves the full face clear).
          </li>
          <li>
            <strong>Contrasting clothing and recent capture:</strong> Wear a coloured or
            dark shirt/top so your shoulders stand out cleanly against the white
            background, and make sure the photo was taken within the last six months.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Passport Seva vs Government Exam Form Requirements
        </h3>
        <p>
          Although both passports and Indian exam forms share the{" "}
          <strong>35 × 45 mm</strong> vertical aspect ratio, their digital upload limits
          differ. For physical printing or general online IDs,{" "}
          <strong>413 × 531 px at 300 DPI</strong> gives sharp studio quality. On the
          official Passport Seva portal, some online upload flows specify{" "}
          <strong>630 × 810 pixels</strong> (the same 7:9 ratio) within{" "}
          <strong>10–250 KB</strong>.
        </p>
        <p>
          By contrast, competitive exam forms enforce much tighter file size windows—for
          example, <strong>15–25 KB</strong> for Bihar Police, <strong>20–50 KB</strong>{" "}
          for IBPS/UPSC, or <strong>10–200 KB</strong> for NEET—while major portals like
          SSC and RRB now use live webcam capture rather than uploaded photo files. Use
          the target KB slider above to lower your file size when needed, or switch to
          the dedicated exam page so your pixels and KB match that exact notification.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. How to Use the 4×6 Print Sheet (8 Photos) at a Photo Shop
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Align your face with the oval guide:</strong> Upload a clear front
            portrait above and position your eyes near the horizontal line with a small
            margin above your hair and shoulders filling the lower curves.
          </li>
          <li>
            <strong>Export the 4×6 print sheet:</strong> Tap{" "}
            <em>4x6 Print Sheet (8 Photos)</em>. PhotoBhai arranges eight identical
            413 × 531 px (35 × 45 mm) photos onto a standard{" "}
            <strong>1800 × 1200 px</strong> (6 × 4 inch at 300 DPI) white canvas with
            subtle grey cut lines.
          </li>
          <li>
            <strong>Print at 100% scale on 4×6 paper:</strong> Take the downloaded JPG
            to any local photo lab, stationary shop, or home photo printer and ask for a{" "}
            <strong>4×6 glossy print (borderless / 100% actual size, no fit-to-crop)</strong>.
          </li>
          <li>
            <strong>Trim along the grey border lines:</strong> Cut carefully along the
            thin border around each of the eight boxes to get eight crisp 35 × 45 mm
            hard-copy passport photos for physical forms, admit cards, and ID records.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Tips for Taking a Clean Passport Photo at Home &amp; Browser Privacy
        </h3>
        <p>
          If you are taking a fresh portrait at home on your smartphone before cropping,
          stand about two feet in front of a plain white wall (or a white bedsheet taped
          flat behind you) so wall shadows fall softly behind your shoulders rather than
          beside your ears. Hold the phone at eye level—or ask someone to click from
          four to five feet away using the 2× rear camera—so your face proportions stay
          natural without wide-angle lens distortion.
        </p>
        <p>
          Passport photographs are sensitive personal biometric records. Unlike
          cloud-based resizers that upload your portrait to remote servers to run crop
          or print-sheet scripts, PhotoBhai performs every canvas crop, white fill,
          binary-search JPEG compression, and 4×6 sheet assembly directly inside your
          own browser memory. Nothing is sent over the network, and you can generate
          fresh copies anytime on mobile or desktop.
        </p>
      </ExamToolSections>
    </div>
  );
}
