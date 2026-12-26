import type { Metadata } from "next";
import Link from "next/link";
import ArticleLayout from "@/components/ArticleLayout";
import type { RelatedToolLink } from "@/components/ExamToolSections";
import { articleMetadata, type FaqItem } from "@/lib/seo";

const ARTICLE_TITLE = "9 Exam Form Photo Mistakes That Reject Applications";
const ARTICLE_DESCRIPTION =
  "Wrong background, old photo, cap, sunglasses, blur — the 9 photo mistakes that get exam forms rejected, and how to take a correct photo at home.";
const ARTICLE_SLUG = "/blog/exam-form-photo-mistakes";
const PUBLISHED_AT = "2026-12-26";

export const metadata: Metadata = articleMetadata({
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  slug: ARTICLE_SLUG,
  publishedAt: PUBLISHED_AT,
});

const faqs: FaqItem[] = [
  {
    question: "Can I use a 1-year-old photo for my government exam form?",
    answer:
      "No. Almost every UPSC, NTA, IBPS, RRB, and Police notice mandates a recent photograph taken within the last 1 to 3 months. Noticeable age or look changes can stop entry verification.",
  },
  {
    question: "Is a photo studio compulsory, or can I click an exam photo at home?",
    answer:
      "A studio is optional. Stand in front of a plain white wall in bright daylight, hold the rear camera steady at eye level without filters, and match exact KB and pixel limits.",
  },
  {
    question: "Are spectacles allowed in competitive exam form photos?",
    answer:
      "Clear prescription glasses are allowed if you wear them daily, provided zero flash reflection hides your eyes. Sunglasses and dark-tinted lenses are strictly banned across portals.",
  },
  {
    question: "Will keeping or shaving a beard cause a problem on exam day?",
    answer:
      "Major facial changes complicate biometric and face-matching checks at exam centers. Upload a current portrait showing your present look and keep that appearance steady through verification.",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Crop clean 35×45 mm passport photos at 300 DPI and export 8-photo 4×6 sheets.",
  },
  {
    title: "White Background Photo Maker",
    href: "/white-background-photo-maker",
    description: "Brighten gray indoor walls to crisp white #FFFFFF locally in your browser.",
  },
  {
    title: "Add Name & Date on Photo",
    href: "/add-name-date-on-photo",
    description: "Stamp Candidate Name and Date of Photo (DOP) cleanly on HSSC or defence photos.",
  },
];

export default function ExamFormPhotoMistakesPage() {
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
        Every year, thousands of well-prepared candidates lose an entire attempt before stepping
        into the exam hall—and most form rejections have nothing to do with their marks, age, or
        certificates. They happen because of a flawed photograph upload. Automated scrutiny checks
        and exam-center verification systems reject applications over background colour, old
        pictures, wrong KB compression, or tiny hidden ears.
      </p>
      <p>
        Whether you are applying for UPSC, NEET, JEE, IBPS, RRB, Defence, or State PSC exams,
        avoiding these <strong>9 common photo mistakes</strong> keeps your admit card safe from last-minute
        discrepancy notices.
      </p>

      <h2>1. Using an Old Photo (Not Recent)</h2>
      <p>
        Digging out a 2-year-old graduation photo or reusing an old college ID picture is a classic
        error. Notifications clearly mandate a recent photograph taken within the last{" "}
        <strong>1 to 3 months</strong> (and some forces specify 10 to 30 days). Both automated
        live-face matching and exam invigilators flag clear age, weight, or hairstyle differences—and
        even older printed studio copies often lose color sharpness when re-photographed.
      </p>

      <h2>2. Coloured, Patterned, or Busy Background</h2>
      <p>
        Standing in front of a blue curtain, yellow bedroom wall, outdoor trees, or wooden door gets
        applications rejected quickly. Most Indian exams—including NTA NEET, JEE, UPSC, and IBPS—expect
        a <strong>plain white or light off-white background</strong> with zero shadows, wall frames,
        or hanging objects behind your head.
      </p>

      <h2>3. Wearing a Cap, Hat, or Sunglasses</h2>
      <p>
        Caps, hoodies, headphones, fashion sunglasses, and dark-tinted lenses block facial geometry.
        Religious headgear such as a turban for Sikh candidates is permitted, provided your full
        face from chin to forehead stays unobstructed. Clear prescription glasses are fine only if
        there is zero white light reflection covering your eyes or pupils.
      </p>

      <h2>4. Face Too Small in the Frame</h2>
      <p>
        Standing far away from the camera leaves your head covering barely 30% of the picture with
        half your torso and empty ceiling above. NTA and IBPS rules ask for{" "}
        <strong>70% to 80% face coverage</strong> with shoulders balanced and{" "}
        <strong>both ears clearly visible</strong>. Tight facial framing guarantees invigilators
        and facial scanners can recognize you quickly at the test desk.
      </p>

      <h2>5. Blurry or Low-Light Phone Photo</h2>
      <p>
        Snapping indoors under one weak ceiling bulb creates heavy grain and soft focus. Once that
        picture is compressed down to 20 KB or 50 KB for the portal, facial contours smear into
        blurry pixels—one of the top reasons RRB, UPSC, and State Police scrutiny flags forms as
        invalid or holds admit card download.
      </p>

      <h2>6. Selfie Angle Instead of Front-Facing Camera</h2>
      <p>
        Front selfie cameras distort your nose and jawline at close distance, tilt your chin upward,
        and mirror-flip shirt pockets or printed slate text backward. Never upload a bathroom mirror
        selfie or outstretched arm shot for an official recruitment portal; always use the rear lens
        from chest-to-eye distance.
      </p>

      <h2>7. Heavy Editing or Beauty Filters</h2>
      <p>
        Mobile beauty modes, skin-smoothing filters, AI background swaps, or social media color
        presets erase natural facial textures that biometric attendance kiosks look for. Keep your
        portrait completely natural and unedited—only brighten dim white walls gently without
        changing your skin tone or eye details.
      </p>

      <h2>8. Wrong File Size (KB) or File Format</h2>
      <p>
        Each board enforces tight KB windows: 20–50 KB for IBPS/NABARD, 10–200 KB for NEET/JEE, and
        20–300 KB for UPSC. Uploading an uncompressed 4 MB camera picture triggers upload errors,
        while renaming a phone screenshot from <code>.png</code> or <code>.heic</code> to{" "}
        <code>.jpg</code> breaks MIME checks. Always export a true binary JPG inside the required
        KB range and exact pixel aspect ratio.
      </p>

      <h2>9. Name and Date Missing Where Required</h2>
      <p>
        Exams like HSSC CET, MP Police, and select state boards require your{" "}
        <strong>Candidate Name and Date of Photograph (DOP)</strong> printed neatly in a white strip
        at the bottom, while Agniveer Navy and Air Force mandate holding a physical black chalk slate
        with Name and DOP in white chalk. Leaving out the stamp where requested leads straight to
        cancellation—just as stamping Name and Date onto exams that forbid text overlays (like UPSC
        or standard IBPS forms) causes rejection trouble too.
      </p>

      <h2>How to Take a Correct Exam Photo at Home (Step by Step)</h2>
      <p>
        You can click a clean studio-grade passport photograph on any smartphone at zero cost:
      </p>
      <ol>
        <li>
          <strong>Pick plain clothes and a white wall:</strong> Wear a neat solid collared shirt or
          simple top (never camouflage or busy prints), and stand about two feet in front of an
          unpatterned white wall so harsh shadows fall behind your shoulders.
        </li>
        <li>
          <strong>Use bright front daylight:</strong> Face an open window or bright daytime porch
          without harsh afternoon sunlight glaring onto one cheek. Turn off direct camera flash if
          you wear glasses.
        </li>
        <li>
          <strong>Place the rear camera at eye level:</strong> Ask a family member to stand four to
          five feet away holding the phone upright at your eye height—never use a wide-angle selfie
          lens. Look straight ahead with a neutral expression and visible ears.
        </li>
        <li>
          <strong>Crop and resize locally:</strong> Use our{" "}
          <Link href="/passport-size-photo-maker">Passport Size Photo Maker</Link> to crop cleanly
          to 35×45 mm, brighten dull walls with{" "}
          <Link href="/white-background-photo-maker">White Background Photo Maker</Link>, and add a
          neat Name + DOP strip via{" "}
          <Link href="/add-name-date-on-photo">Add Name &amp; Date on Photo</Link> only if your
          notification asks for one.
        </li>
      </ol>

      <h2>Before You Upload — 30-Second Checklist</h2>
      <ul>
        <li>Taken within the last 1–3 months matching your current look and hairstyle.</li>
        <li>Plain white or light background with zero shadows or background objects.</li>
        <li>70–80% face centered, looking straight ahead, neutral expression, both ears visible.</li>
        <li>No cap, hat, dark glasses, filters, beauty smoothing, or mirror-flipped selfie view.</li>
        <li>Real <code>.jpg</code> / <code>.jpeg</code> format inside your exam&apos;s exact KB and pixel limits.</li>
        <li>Name &amp; Date strip or chest slate included <em>only</em> when requested in the official circular.</li>
      </ul>

      <p className="rounded-xl border border-[#0F1530]/15 bg-[#FFF8EC] p-4 text-sm text-[#0F1530]">
        <strong>Disclaimer:</strong> Exam boards update photo specifications across notification
        cycles—always check your exam&apos;s official notification PDF for exact KB limits, pixel
        dimensions, background color rules, live-capture instructions, and Name/Date requirements
        before final submission. Keep at least six printed physical copies of the same portrait
        ready for admit card pasting and Document Verification.
      </p>
    </ArticleLayout>
  );
}
