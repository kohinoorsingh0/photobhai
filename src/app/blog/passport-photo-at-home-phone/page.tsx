import type { Metadata } from "next";
import Link from "next/link";
import ArticleLayout from "@/components/ArticleLayout";
import type { RelatedToolLink } from "@/components/ExamToolSections";
import { articleMetadata, type FaqItem } from "@/lib/seo";

const ARTICLE_TITLE = "Passport Size Photo at Home: Take It Correctly With Your Phone";
const ARTICLE_DESCRIPTION =
  "No studio needed. Background, light, distance and framing to take a correct 35×45 mm passport size photo at home with any phone.";
const ARTICLE_SLUG = "/blog/passport-photo-at-home-phone";
const PUBLISHED_AT = "2026-12-26";

export const metadata: Metadata = articleMetadata({
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  slug: ARTICLE_SLUG,
  publishedAt: PUBLISHED_AT,
});

const faqs: FaqItem[] = [
  {
    question: "Is a front selfie camera photo acceptable for passport or exam forms?",
    answer:
      "No. Selfie lenses distort your nose and jawline at close distance and flip details like shirt pockets or slate text. Always ask someone to click using your phone's rear camera.",
  },
  {
    question: "What if the white wall behind me looks slightly grey in the photo?",
    answer:
      "Indoor walls often look slightly grey or off-white without flash. Brighten the wall cleanly to pure white (#FFFFFF) using our White Background Photo Maker without touching your skin tones.",
  },
  {
    question: "Is a smile allowed in a passport size or exam form photo?",
    answer:
      "Keep a calm, neutral expression with your mouth closed and eyes open. Broad teeth-showing smiles distort facial geometry during automated passport and admit-card face checks.",
  },
  {
    question: "How can I take a passport size photo for a baby or small child at home?",
    answer:
      "Lay a plain white bedsheet flat near bright window daylight, place your baby comfortably on their back looking straight upward, and shoot from directly above with hands clear of the frame.",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Crop 35×45 mm (413×531 px @ 300 DPI) passport photos + 8-photo 4×6 print sheet.",
  },
  {
    title: "White Background Photo Maker",
    href: "/white-background-photo-maker",
    description: "Brighten grey indoor walls to crisp white #FFFFFF locally in your browser.",
  },
  {
    title: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
    description: "Shrink any passport photo cleanly under 20 KB, 50 KB, 100 KB, or 200 KB.",
  },
];

export default function PassportPhotoAtHomePhonePage() {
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
        You do not need a DSLR camera or an expensive studio trip just to click a clean{" "}
        <strong>35×45 mm passport size photo</strong>. Every government exam portal, passport
        application, and bank form checks the exact same four things: balanced daylight, a clean
        white background, upright framing, and proper file size. Any modern Android phone or iPhone
        takes an acceptable portrait in two minutes once you set up the light correctly.
      </p>

      <h2>Setup — Plain White Wall, Window Light, No Shadows Behind Head</h2>
      <p>
        Good lighting removes 90% of amateur photo problems before you ever open an editor:
      </p>
      <ul>
        <li>
          <strong>Pick a plain white or very light wall:</strong> Stand in front of an unpainted
          white wall, matte fridge side, or neatly pinned white bedsheet with zero switches, doors,
          or wall calendars in frame.
        </li>
        <li>
          <strong>Face a bright daytime window:</strong> Stand facing natural indirect daylight
          coming through a window or balcony door. Avoid direct harsh midday sun that makes you
          squint or throws sharp nose shadows.
        </li>
        <li>
          <strong>Step two feet away from the wall:</strong> Standing pressed right against the wall
          casts a dark halo behind your ears and neck. Taking two small steps forward lets shadows
          fall harmlessly toward the floor out of view.
        </li>
      </ul>

      <h2>Distance and Framing — Head, Shoulders &amp; 70–80% Face Ratio</h2>
      <p>
        Ask a family member or friend to hold the phone upright (vertical orientation) roughly{" "}
        <strong>four to five feet away</strong> at your exact eye height. Standing closer than three
        feet creates wide-angle distortion that stretches your nose, while standing ten feet away
        leaves your face too small and grainy after cropping. Resting the helper&apos;s elbows
        against a chair back keeps the frame rock steady.
      </p>
      <p>
        Frame from mid-chest up with a couple inches of white space above your hair so you can crop
        comfortably to <strong>70–80% face and upper-shoulder coverage</strong> inside a 35×45 mm
        box. Keep your chin level—neither tilted upward nor tucked down—and look straight into the
        rear camera glass with both shoulders square and both ears visible.
      </p>

      <h2>Clothes and Appearance — Dark Top, Hair, Caps &amp; Glasses Glare Fix</h2>
      <p>
        Wearing a white shirt against a white wall makes your shoulders disappear into the
        background. Choose a <strong>plain solid dark or medium-colour collared shirt</strong>,
        kurti, or t-shirt (avoid busy graphics, bright neon stripes, or camouflage prints).
      </p>
      <p>
        Comb hair cleanly back off your forehead and eyebrows so no strands hide your eyes. Remove
        caps, hats, scarves, or headphones (religious headwear like turbans is permitted as long as
        your full face remains uncovered). If you wear daily prescription spectacles and glare
        shows on the glass, turn off room overhead lights, rely purely on soft window light, and
        tilt the temple arms forward by just two millimeters so the reflection vanishes.
      </p>

      <h2>Phone Settings — Rear Lens, Zero Filters &amp; Clean Glass</h2>
      <p>
        Before pressing the shutter button, run a quick five-second phone check so your raw photo
        needs almost zero rescue editing afterward:
      </p>
      <ul>
        <li>
          <strong>Wipe the rear camera glass:</strong> Pocket oil turns portraits hazy around lights
          and skin highlights; wipe gently with a clean dry cotton cloth before shooting.
        </li>
        <li>
          <strong>Use Standard Photo Mode (never Portrait Mode):</strong> Portrait blur softens loose
          hair strands and ear outlines into unnatural halos, which automated exam tools dislike.
        </li>
        <li>
          <strong>Disable beauty filters and AI smoothing:</strong> Turn Beauty Mode to zero and
          keep HDR subtle so natural facial details stay sharp. Switch off camera flash, avoid
          zooming digitally past 1×–2×, and tap your eyes on screen to lock focus cleanly.
        </li>
      </ul>

      <h2>From Photo to Exact Size — 35×45 mm, 413×531 px &amp; White Background</h2>
      <p>
        Once you have three or four sharp shots on your phone, picking the cleanest portrait and
        converting it to an exact <strong>35×45 mm (413×531 px at 300 DPI)</strong> passport file
        takes thirty seconds inside your phone or laptop browser:
      </p>
      <ol>
        <li>
          If your wall looks slightly dim or grey-cream, upload your chosen picture to our{" "}
          <Link href="/white-background-photo-maker">White Background Photo Maker</Link> first to
          brighten shadows cleanly to crisp pure white <code>#FFFFFF</code> without altering your
          skin tones.
        </li>
        <li>
          Next open our <Link href="/passport-size-photo-maker">Passport Size Photo Maker</Link>,
          center your face cleanly inside the 35×45 mm oval and shoulder guide at{" "}
          <strong>413×531 px</strong>, pick your target KB ceiling (such as 50 KB, 100 KB, or
          200 KB for online exam portals), and download both the single JPG file and an{" "}
          <strong>8-photo 4×6 print sheet</strong>.
        </li>
      </ol>

      <h2>Printing at Home vs Print Shop — 4×6 Sheet, Paper Type &amp; Cutting Straight</h2>
      <p>
        Need physical copies for admit cards or document verification? Save the ready{" "}
        <strong>4×6 inch 8-photo sheet JPG</strong> from PhotoBhai onto your phone.
      </p>
      <ul>
        <li>
          <strong>At any local photo lab or cyber print shop:</strong> Ask for one{" "}
          <strong>4×6 inch glossy or matte photo print</strong> (often costing only ₹10–₹20 for 8
          passport photos instead of ₹100–₹150 studio sitting fees!).
        </li>
        <li>
          <strong>Printing at home:</strong> Load 4×6 glossy inkjet photo paper (180–260 GSM),
          choose &ldquo;Actual Size / Borderless 4×6&rdquo; without shrink-to-fit scaling so each
          print measures true 35×45 mm, let the sheet dry for five minutes, and trim straight along
          guidelines using a metal ruler and paper cutter.
        </li>
      </ul>
      <p>
        Everything inside PhotoBhai processes 100% locally in your browser memory with zero server
        uploads. Always verify your exam or passport portal&apos;s exact KB limit in its official
        notice before uploading.
      </p>
    </ArticleLayout>
  );
}
