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
      Loading Name &amp; Date photo stamper…
    </div>
  ),
});

const PAGE_TITLE = "Add Name & Date on Photo Online — Free";
const PAGE_DESCRIPTION =
  "Add your name and date on a photo online for free, in the HSSC and NEET style for exam forms. Choose the strip position, then download. No signup needed.";
const PAGE_SLUG = "/add-name-date-on-photo";

export const metadata: Metadata = toolMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  slug: PAGE_SLUG,
});

const preset = EXAM_PRESETS["add-name-date"];

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", path: "/" },
  { name: "Photo Tools", path: "/#photo-tools" },
  { name: "Add Name & Date on Photo", path: PAGE_SLUG },
];

const howToSteps: HowToStep[] = [
  {
    name: "Upload your front-facing passport photo",
    text: "Choose or drag-and-drop your portrait photo taken against a light or white wall. Your image stays 100% inside your browser.",
  },
  {
    name: "Type your Candidate Name and Date of Photo (DOP)",
    text: "Enter your full name exactly as printed on your 10th certificate/form and the recent date on which the photograph was taken.",
  },
  {
    name: "Choose strip position (Bottom or Top) and font size",
    text: "Select Bottom (most common for HSSC, UPSC, and NEET) or Top, adjust the Stamp Font Size slider so letters fit cleanly on one line, and check the preview.",
  },
  {
    name: "Pick pixels and KB limit, then download JPG",
    text: "Select 350×450 px (HSSC), 413×531 px (Passport/NEET), or 276×354 px, set your target KB, and tap Download Name & Date Stamp Photo JPG.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. PhotoBhai Add Name & Date on Photo is completely free with unlimited downloads, no watermarks, and no account signup.",
  },
  {
    question: "Do my files upload to a server?",
    answer:
      "No. Cropping, drawing the white Name & Date strip, and JPEG compression all happen inside your own browser memory. Your photo never leaves your device.",
  },
  {
    question: "Which exams need a name and date on the photo?",
    answer:
      "HSSC CET Group C and Group D notifications require Candidate Name and Date of Photo (DOP) printed on the photograph. Recent UPSC CSE/NDA/CDS circulars and certain NTA NEET UG or State PSC cycles also specify a name-and-date strip—always check your active notification PDF.",
  },
  {
    question: "Where should the stamp go on the photo?",
    answer:
      "Almost all Indian exam notifications expect a clean white horizontal strip at the bottom of the photograph with bold black text. You can also switch the strip position to Top inside this tool if a specific notice requests top placement.",
  },
  {
    question: "Can I change the font size?",
    answer:
      "Yes. Use the Stamp Font Size slider (70% to 140%) right below the Name and DOP fields to scale the text cleanly so even long names remain sharp and readable without wrapping awkwardly.",
  },
];

const specRows = [
  { label: "Stamp Format", value: "Solid white strip (#FFFFFF) with bold black uppercase text" },
  { label: "Standard Content", value: "Candidate Name (Line 1) + Date of Photo / DOP (Line 2)" },
  { label: "Strip Positions", value: "Bottom (standard for HSSC, UPSC, NEET) or Top (selectable)" },
  { label: "Font Size Control", value: "Adjustable 70%–140% scale with live preview update" },
  { label: "Pixel & Size Options", value: "350×450 px (HSSC), 413×531 px (Passport/NEET), 276×354 px · 15–200 KB JPG" },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "HSSC CET Photo & Signature Resizer",
    href: "/hssc-cet-photo-signature-resizer",
    description: "Prepare HSSC CET Group C/D photo with Name & Date strip plus signature JPG.",
  },
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Crop 35×45 mm (413×531 px) passport photos and export an 8-photo 4×6 print sheet.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Shrink any photo cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
  {
    title: "White Background Photo Maker",
    href: "/white-background-photo-maker",
    description: "Clean up off-white walls and brighten dull smartphone passport photos.",
  },
];

export default function AddNameDateOnPhotoPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <ExamBreadcrumb items={breadcrumbs} />

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-3xl">
        Add Name &amp; Date on Photo Online
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
        Stamp your Candidate Name and Date of Photo (DOP) cleanly in HSSC, UPSC, and
        NEET style—customize position and font size with instant browser-side preview.
      </p>

      {/* Interactive Tool at Top */}
      <div className="mt-5">
        <ExamResizerTool
          preset={preset}
          uploadTitle="Upload photo to add Name & Date stamp"
          downloadFilename="photo-with-name-and-date.jpg"
          showFaceGuide={true}
          showNameDateControls={true}
          pixelOptions={[
            { label: "350 × 450 px (HSSC)", widthPx: 350, heightPx: 450 },
            { label: "413 × 531 px (300 DPI)", widthPx: 413, heightPx: 531 },
            { label: "276 × 354 px (200 DPI)", widthPx: 276, heightPx: 354 },
          ]}
        />
      </div>

      <ExamToolSections
        preset={preset}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        howToName="How to Add Name and Date of Photo (DOP) Stamp Online"
        howToDescription="Step-by-step instructions to place a clean white Name and Date strip on your exam passport photograph inside your browser."
        howToSteps={howToSteps}
        disclaimer="PhotoBhai is not affiliated with HSSC, NTA, UPSC, or any exam board. Verify whether Name & Date is required and check exact KB/pixel limits in your official notification before submitting."
        relatedTools={relatedTools}
        specRows={specRows}
        guideHeading="Name & Date on Photo Rules (HSSC, NEET & Exam Form Stamp Guide)"
      >
        <p>
          Many Indian competitive examination boards require candidates to print their{" "}
          <strong>full name</strong> and the{" "}
          <strong>date on which the photograph was taken (DOP)</strong> directly across
          a white band on their uploaded passport photo. Historically, candidates had to
          hold a handwritten slate in front of their chest or pay a local photo shop to
          edit text onto their portrait. PhotoBhai adds a crisp, studio-style Name and
          Date strip directly inside your browser in seconds—complete with live
          position, font size, and exact-KB controls.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          1. Why Exam Boards Ask for a Name &amp; Date Stamp
        </h3>
        <p>
          Exam commissions ask for the date of photography to prevent applicants from
          uploading five-year-old school or college photos that no longer match their
          current facial appearance at the exam centre gate. Printing both your{" "}
          <strong>Name</strong> and <strong>Date of Photo</strong> inside a clear white
          strip confirms the photo was clicked recently within the notification&apos;s
          validity window and binds your identity directly to the image file printed on
          your admit card and attendance sheet.
        </p>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          2. Which Exams Require a Name &amp; Date on the Photo?
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>HSSC CET (Group C &amp; Group D):</strong> Haryana Staff Selection
            Commission notices explicitly mandate that the candidate&apos;s name and
            the date on which the photograph was taken must appear clearly on the photo.
          </li>
          <li>
            <strong>UPSC (CSE, NDA, CDS &amp; recent OTR cycles):</strong> Updated UPSC
            notifications ask candidates to upload a recent photograph (often taken
            within 10 days of the notification start date) featuring their name and
            date of photograph printed at the bottom.
          </li>
          <li>
            <strong>NEET UG &amp; State Entrance / PSC Forms:</strong> Several NTA
            NEET UG bulletins and state-level recruitment drives (such as Teaching or
            State Police cycles) either require or recommend the Name + DOP format on
            both passport and 4×6 postcard prints.
          </li>
          <li>
            <strong>Exams that do NOT need uploaded stamped photos:</strong> Remember
            that <strong>SSC (CGL/CHSL/MTS/GD)</strong>, <strong>RRB</strong>, and{" "}
            <strong>UP Police</strong> now use live webcam/mobile camera capture inside
            their portals, so you only upload signature JPGs there.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          3. Correct Format for Name &amp; Date (and Font/Position Tips)
        </h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Use exact certificate spelling:</strong> Type your full name
            matching your Aadhaar and Class 10 marksheet (for example,{" "}
            <code>PRIYA SHARMA</code>). PhotoBhai automatically formats the name cleanly
            in bold uppercase letters against a solid white strip.
          </li>
          <li>
            <strong>Write a clear, recent date:</strong> Use an unambiguous format like{" "}
            <code>DOP: 03-12-2026</code> or <code>03/12/2026</code>. Never enter a
            future date or your date of birth by mistake—the date must be the day the
            photo was clicked!
          </li>
          <li>
            <strong>Keep Position at Bottom (unless told otherwise):</strong> Bottom
            placement is the universal standard across HSSC, UPSC, and NEET forms. Use
            the <em>Top</em> button only if a specific circular specifies a top header.
          </li>
          <li>
            <strong>Adjust Font Size cleanly:</strong> Long names can look cramped or
            oversized. Slide <em>Stamp Font Size</em> between 70% and 140% while
            checking the Final Output Preview so every letter stays crisp and leaves
            your chin and collar unobstructed.
          </li>
        </ol>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          4. Why Wrong Stamps Cause Form Rejection
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Putting Date of Birth (DOB) instead of Date of Photo (DOP):</strong>{" "}
            One of the most common mistakes applicants make is typing their birth year
            instead of the recent photograph date, which fails recency checks.
          </li>
          <li>
            <strong>Stamp covering the face or chin:</strong> When zooming too close
            inside the crop box, your chin drops behind the bottom strip. Slide zoom
            out slightly so your full face and upper shoulders stay cleanly above the
            white divider line.
          </li>
          <li>
            <strong>Tiny, blurry, or low-contrast text:</strong> Typing thin grey text
            directly over a dark shirt makes it unreadable after 20–50 KB compression.
            PhotoBhai places bold black text inside a solid white band with a crisp
            horizontal border so the text remains sharp even at 20 KB.
          </li>
          <li>
            <strong>Storing personal portraits on third-party servers:</strong> Because
            every canvas crop, stamp render, and JPG compression happens inside your
            own browser memory, your personal photo never leaves your phone or laptop.
          </li>
        </ul>

        <h3 className="pt-2 text-lg font-bold text-[#0F1530]">
          5. Quick Pre-Upload Verification Tips
        </h3>
        <p>
          Before uploading your stamped JPG onto any recruitment or entrance portal,
          switch between the 350 × 450 px, 413 × 531 px, and 276 × 354 px pixel buttons
          above to match your notification&apos;s proportions, and set the Target Size
          slider inside your form&apos;s exact KB window (for example, 20–50 KB for HSSC
          or 10–200 KB for NEET UG). Open the downloaded file once in your gallery to
          verify your eyes, ears, candidate name, and Date of Photo (DOP) all appear
          sharp, upright, and unclipped.
        </p>
      </ExamToolSections>
    </div>
  );
}
