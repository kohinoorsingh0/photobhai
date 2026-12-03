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
      Loading white background photo maker…
    </div>
  ),
});

const PAGE_TITLE = "White Background Photo Maker Online — Free";
const PAGE_DESCRIPTION =
  "Make a white background photo online for free for exam and passport forms. Fill the background white and fix brightness. No signup, files stay in your browser.";
const PAGE_SLUG = "/white-background-photo-maker";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const preset = EXAM_PRESETS["white-background-photo"];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Photo Tools", path: "/#photo-tools" },
  { name: "White Background Photo Maker", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Click a portrait photo in front of a light wall",
    text: "Stand facing daylight in front of a plain white or light wall without harsh shadows, then upload the photo (or a transparent PNG) above.",
  },
  {
    name: "Crop and fill transparent or outer edges white",
    text: "Align your head and shoulders inside the 35×45 mm (413×531 px) guide; PhotoBhai automatically fills the canvas background with solid white (#FFFFFF).",
  },
  {
    name: "Adjust Brightness, Contrast, and White Wall Clean",
    text: "Move the Brightness, Contrast, and White Wall Clean sliders until off-white shadows look bright and your skin tone stays natural.",
  },
  {
    name: "Set target KB and download JPG",
    text: "Keep 60 KB or type your exam form's exact KB limit (such as 20–50 KB), check the Final Output Preview, and click Download White Background Photo JPG.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai White Background Photo Maker is 100% free with no signup, no watermarks, and unlimited downloads.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Every white background fill, brightness adjustment, and JPG compression happens inside your own browser using HTML5 Canvas. Your personal photo never leaves your device.",
  },
  {
    question: "Does this remove the background with AI?",
    answer:
      "No. This fills the background white and fixes brightness. It does not cut out people or objects like an AI tool—so it works best on photos taken in front of a light or off-white wall, or on transparent PNG cutouts.",
  },
  {
    question: "Can I use this for passport photos?",
    answer:
      "Yes. When your portrait is clicked against a light wall, this tool outputs a clean 35×45 mm (413×531 px at 300 DPI) white-background JPG with adjustable KB size suitable for passport and exam forms.",
  },
  {
    question: "What if my background is coloured?",
    answer:
      "Because this tool fills transparent areas white and brightens near-white tones rather than cutting out complex coloured scenes with AI, a dark blue, red, or outdoor background will stay coloured behind you. Re-take the photo against a plain white wall or light sheet for an official exam-ready result.",
  },
];

const specRows = [
  { label: "Default Dimensions", value: "413 × 531 px (35 × 45 mm at 300 DPI) — exam & passport ratio" },
  { label: "Pixel Options", value: "413×531 px (300 DPI), 276×354 px (200 DPI), or 200×230 px" },
  { label: "Background Fill", value: "Pure White (#FFFFFF) canvas fill + off-white wall brightening" },
  { label: "Adjustments", value: "Brightness (75–145%), Contrast (80–180%), White Wall Clean threshold" },
  { label: "Output Format & Size", value: "JPG / JPEG · Adjustable 15–200 KB (default 60 KB)" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Crop 35×45 mm (413×531 px) passport photos and export an 8-photo 4×6 print sheet.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Compress any photo cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
  {
    title: "Bihar Police Photo & Signature Resizer",
    href: "/bihar-police-photo-signature-resizer",
    description: "Resize CSBC Bihar Police photo plus English and Hindi signatures to 15–25 KB.",
  },
  {
    title: "Add Name & Date on Photo",
    href: "/add-name-date-on-photo",
    description: "Stamp your candidate name and Date of Photo (DOP) on a white strip.",
  },
];

export default function WhiteBackgroundPhotoMakerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      {/* Honest Not-AI Notice */}
      <div
        role="note"
        data-testid="not-ai-notice"
        className="mb-4 rounded-xl border-2 border-[#0F1530] bg-[#C8F542] px-4 py-3 text-sm font-bold text-[#0F1530]"
      >
        This fills the background white and fixes brightness. It does not cut out
        people or objects like an AI tool.
      </div>

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        White Background Photo Maker Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Fill transparent or off-white photo backgrounds pure white (#FFFFFF), fix
        brightness and contrast, and download an exam-ready 35 × 45 mm JPG inside your
        browser.
      </p>

      {/* Interactive Tool at Top */}
      <div className="mt-5">
        <ExamResizerTool
          preset={preset}
          uploadTitle="Upload your portrait or transparent PNG photo"
          downloadFilename="white-background-photo-413x531.jpg"
          showFaceGuide={true}
          showWhiteBgControls={true}
          pixelOptions={[
            { label: "413 × 531 px (300 DPI)", widthPx: 413, heightPx: 531 },
            { label: "276 × 354 px (200 DPI)", widthPx: 276, heightPx: 354 },
            { label: "200 × 230 px", widthPx: 200, heightPx: 230 },
          ]}
        />
      </div>

      <ExamToolSections
        preset={preset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Make a White Background Exam & Passport Photo"
        howToDescription="Step-by-step instructions to fill your photo background white, fix brightness and contrast, and export a 413×531 px JPG locally."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with Passport Seva or any exam body. Verify exact photo background and KB rules in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="How to Make a Clean White Background Photo for Exam & Passport Forms"
      >
        <p>
          Indian passport applications, NEET UG, UPSC, IBPS, and state police portals
          almost universally insist on a <strong>plain white or very light background</strong>.
          When you take a photograph indoors on a smartphone, even a white painted wall
          often looks greyish, yellowish, or shadowed around your neck and ears.
          PhotoBhai&apos;s White Background Photo Maker fixes that cleanly inside your
          browser—without uploading your portrait to any external server and without
          making fake &ldquo;AI cutout&rdquo; promises.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Why Exam Portals &amp; Passports Require a White Background
        </h3>
        <p>
          Recruitment boards print your uploaded photograph onto admit cards, OMR
          attendance sheets, and biometric verification consoles. Dark, patterned, or
          outdoor backgrounds reduce facial contrast on monochrome thermal or laser
          printouts and confuse automated face-detection validators used by portals like
          Passport Seva, NTA, and UPSC. A uniform <strong>#FFFFFF white background</strong>{" "}
          ensures high contrast around your face, hair outline, and ears, reducing the
          chance of discrepancy notices.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. How to Take a White Background Photo at Home (Wall &amp; Lighting)
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Choose a plain light wall or white sheet:</strong> Stand about two
            feet in front of an untextured white or cream wall. Keeping a small gap
            between your back and the wall prevents heavy shadows right behind your
            ears.
          </li>
          <li>
            <strong>Face even daylight:</strong> Stand facing an open window or bright
            white LED tube light so light falls evenly across your forehead, cheeks,
            and chin. Never stand with a bright window behind you.
          </li>
          <li>
            <strong>Wear dark or coloured clothes:</strong> A blue, black, maroon, or
            dark shirt creates sharp contrast against the white wall so your shoulders
            do not blend into the background when you brighten the image.
          </li>
          <li>
            <strong>Shoot at eye level:</strong> Hold the phone four to five feet away
            and look straight into the lens with both ears visible, neutral expression,
            and no cap or dark glasses.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. How to Fix Brightness, Contrast &amp; White Fill in PhotoBhai
        </h3>
        <p>
          Once you upload your photo above, PhotoBhai first paints a solid{" "}
          <strong>#FFFFFF white layer</strong> behind the canvas (which automatically
          turns any transparent PNG cutout into a pure white background JPG and fills
          any cropped edges white). Next, use these three honest controls:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>White Wall Clean threshold:</strong> Pixels brighter than the
            threshold (for example, pale grey or off-white wall tones) are lifted to
            pure white (#FFFFFF). If your forehead or white shirt highlights start
            looking washed out, slide the threshold slightly higher (230–240) or turn
            it down.
          </li>
          <li>
            <strong>Brightness slider:</strong> Raises or lowers overall exposure when
            a room photo came out slightly dark. Keep changes subtle (105%–115%) so
            natural skin tones remain realistic.
          </li>
          <li>
            <strong>Contrast slider:</strong> Sharpens facial features and dark
            clothing edges against the brightened wall.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Honest Note: What This Tool Does (and Does Not Do)
        </h3>
        <p>
          <strong>
            This fills the background white and fixes brightness. It does not cut out
            people or objects like an AI tool.
          </strong>{" "}
          If you upload a selfie taken in front of trees, curtains, or a brightly
          coloured room, no threshold or brightness slider will erase those objects—only
          a photo clicked against a plain light wall (or an already-cutout transparent
          PNG) will yield a crisp white background. Keeping the processing honest and
          100% browser-side means your personal photos stay private on your own phone
          or computer, and your Final Output Preview shows the exact JPG before you
          download it.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Quick Verification Checklist Before Uploading to Any Portal
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Check natural skin and hair edges:</strong> Zoom into your Final
            Output Preview and confirm your hair outline, eyebrows, and ears remain
            natural without harsh jagged white speckles from pushing the White Wall
            Clean slider too low.
          </li>
          <li>
            <strong>Match exact exam pixel and KB limits:</strong> This page defaults
            to 413 × 531 px (35 × 45 mm at 300 DPI) and 60 KB JPG. You can switch to
            276 × 354 px or 200 × 230 px right inside the tool or adjust Target Size
            between 15 KB and 200 KB to match forms like Bihar Police (15–25 KB),
            IBPS (20–50 KB), or NEET UG (10–200 KB).
          </li>
          <li>
            <strong>Want to add Name &amp; Date or print 8 copies?</strong> Once your
            white-background JPG is downloaded, you can open our{" "}
            <a
              href="/passport-size-photo-maker"
              className="underline font-semibold text-[#0F1530]"
            >
              Passport Size Photo Maker
            </a>{" "}
            for an 8-photo 4×6 print sheet or{" "}
            <a
              href="/add-name-date-on-photo"
              className="underline font-semibold text-[#0F1530]"
            >
              Add Name &amp; Date on Photo
            </a>{" "}
            to stamp a white DOP strip. If a portal only rejects your file for being
            slightly over 20 KB or 50 KB, lower the Target Size slider right above the
            download button before saving.
          </li>
        </ul>
      </ExamToolSections>
    </div>
  );
}
