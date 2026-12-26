import type { Metadata } from "next";
import Link from "next/link";
import ArticleLayout from "@/components/ArticleLayout";
import type { RelatedToolLink } from "@/components/ExamToolSections";
import { articleMetadata, type FaqItem } from "@/lib/seo";

const ARTICLE_TITLE = "Name & Date on Photo: Which Exams Need It, How to Add It";
const ARTICLE_DESCRIPTION =
  "Some exams want your name and photo date printed on the photo, others reject it. Which exams need the strip and how to add it correctly.";
const ARTICLE_SLUG = "/blog/name-date-on-photo-guide";
const PUBLISHED_AT = "2026-12-26";

export const metadata: Metadata = articleMetadata({
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  slug: ARTICLE_SLUG,
  publishedAt: PUBLISHED_AT,
});

const faqs: FaqItem[] = [
  {
    question: "Does 'Date of Photo' mean today's form date or when the picture was clicked?",
    answer:
      "It means the actual recent date on which your portrait was clicked (within the last 1–3 months allowed by the exam). Never put a future date or a date older than the cutoff window.",
  },
  {
    question: "Is writing the name and date by hand on paper allowed?",
    answer:
      "Usually no. Except for defence forces requiring a physical white-chalk black slate held at the chest, state forms require clean printed black text on a white bottom strip.",
  },
  {
    question: "Can I stamp a new date onto an old 2-year-old passport photo?",
    answer:
      "No. Printing a fresh date onto an old photo violates exam rules and creates face-mismatch trouble during admit card verification and biometric attendance.",
  },
  {
    question: "What happens if there is a minor name spelling mismatch on the photo strip?",
    answer:
      "Match your Class 10 matriculation certificate and application form spelling letter-for-letter. Avoid initials or nicknames so scrutiny officers do not question identity.",
  },
];

const relatedTools: RelatedToolLink[] = [
  {
    title: "Add Name & Date on Photo",
    href: "/add-name-date-on-photo",
    description: "Add a crisp white Name + DOP strip at the bottom or top in any custom size.",
  },
  {
    title: "HSSC CET Photo & Signature Resizer",
    href: "/hssc-cet-photo-signature-resizer",
    description: "Format Haryana Group C/D photo with Name & Date stamp + signature JPG.",
  },
  {
    title: "Passport Size Photo Maker",
    href: "/passport-size-photo-maker",
    description: "Crop clean white-background 35×45 mm passport photos and 8-photo 4×6 print sheets.",
  },
];

export default function NameDateOnPhotoGuidePage() {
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
        You have probably seen passport photos with a neat white rectangular strip along the bottom
        printing the candidate&apos;s name and a date—for example{" "}
        <code>ROHIT VERMA · DOP: 12-12-2026</code>. Here is where candidates get tripped up: for
        certain state exams, missing that strip causes instant rejection; for other exams, adding an
        unrequested text bar over a portrait triggers a discrepancy alert instead.
      </p>
      <p>
        Knowing when to include a Name and Date of Photo (DOP) strip—and how to print it cleanly
        without shrinking your face—keeps every upload safe.
      </p>

      <h2>Why Exams Ask for Name + Date of Photo (DOP)</h2>
      <p>
        Examination boards introduced printed Name and Date strips for a straightforward reason:{" "}
        <strong>proving the photograph is genuinely recent</strong>. When millions of candidates
        apply across state recruitment drives, reusing a five-year-old school photo makes exam-hall
        face checks unreliable. Printing the Date of Photo visibly beneath the portrait puts the
        capture date directly on the admit card for invigilators to verify alongside live
        attendance. It also protects candidates against photo mix-ups when hundreds of identically
        sized sheets are reviewed during physical verification.
      </p>

      <h2>Exams That Commonly Require It vs Exams That Do Not</h2>
      <p>
        Never assume every portal shares the same rule. Check this quick comparison before adding
        any text onto your portrait—and <strong>always check your active notification</strong> first,
        because boards update photo sections from cycle to cycle.
      </p>

      <table>
        <thead>
          <tr>
            <th>Exam / Portal</th>
            <th>Name &amp; Date Requirement</th>
            <th>Important Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>HSSC CET &amp; Haryana Police (Select Drives)</td>
            <td>Commonly Required (White Bottom Strip)</td>
            <td>Candidate Name + DOP printed neatly on white bar</td>
          </tr>
          <tr>
            <td>MP Police / MPESB Forms</td>
            <td>Mandatory on Photo Template</td>
            <td>Name + DOP clearly printed at bottom of photo</td>
          </tr>
          <tr>
            <td>Agniveer Navy &amp; Air Force</td>
            <td>Mandatory Physical Black Slate</td>
            <td>Hold black slate at chest with chalk Name &amp; DOP (not digital bar)</td>
          </tr>
          <tr>
            <td>SSC (CGL / CHSL / MTS / GD)</td>
            <td>Not Uploaded (Live Photo Capture)</td>
            <td>Portal captures photo via webcam/MySSC app; upload signature only</td>
          </tr>
          <tr>
            <td>NTA NEET UG &amp; JEE Main</td>
            <td>Optional / Plain Portrait Accepted</td>
            <td>Recent white-background photo; follow latest bulletin strictly</td>
          </tr>
          <tr>
            <td>UPSC / IBPS / SBI / RRB</td>
            <td>Not Required (Plain Portrait)</td>
            <td>Avoid stamping unrequested text strips unless specifically asked</td>
          </tr>
        </tbody>
      </table>
      <p>
        <strong>Check your notification warning:</strong> If your active instruction PDF explicitly
        says &ldquo;plain photograph without text,&rdquo; never paste a date bar. Conversely, if it
        prints a sample box showing Name and Date below the face, do not upload a blank portrait.
      </p>

      <h2>Correct Format — Full Name, Date Format, White Strip &amp; Face Spacing</h2>
      <p>
        A rejected Name and Date strip usually fails formatting rules, not spelling. Make sure your
        stamped image checks every visual rule cleanly:
      </p>
      <ul>
        <li>
          <strong>Full name as in application:</strong> Type your full official name in clean black
          capital letters exactly matching your Class 10 certificate and form entry.
        </li>
        <li>
          <strong>Clean date format:</strong> Use standard Indian numeric format such as{" "}
          <code>DD-MM-YYYY</code> or <code>DD/MM/YYYY</code> (for example <code>12-12-2026</code>),
          prefixed cleanly with <code>DOP:</code> if space allows.
        </li>
        <li>
          <strong>Pure white strip:</strong> Place a crisp solid white rectangle along the very
          bottom edge with dark black sans-serif text—never a yellow, blue, or semi-transparent
          gray bar.
        </li>
        <li>
          <strong>Clear face framing:</strong> Keep at least 75% of the total photo height above the
          strip for your head and shoulders so the white bar never touches or covers your chin.
        </li>
      </ul>

      <h2>How to Add Name &amp; Date Without a Studio (Step by Step)</h2>
      <p>
        You do not need to pay a cyber cafe or Photoshop operator just to type two lines beneath
        your photo. You can stamp crisp text locally in your browser in thirty seconds:
      </p>
      <ol>
        <li>
          Take a recent daylight portrait standing in front of a plain white wall with your camera
          at eye level, leaving slightly extra shirt space at the bottom for the strip.
        </li>
        <li>
          Open PhotoBhai&apos;s <Link href="/add-name-date-on-photo">Add Name &amp; Date on Photo</Link>{" "}
          tool (or use <Link href="/hssc-cet-photo-signature-resizer">HSSC CET Photo &amp;
          Signature Resizer</Link> directly if applying for Haryana Group C/D).
        </li>
        <li>
          Upload your photo, type your exact Full Name and Date of Photo (DOP), choose the bottom
          white strip placement, and adjust font size until letters stay crisp and balanced.
        </li>
        <li>
          Set the target output KB size matching your exam notice, preview carefully to verify your
          chin sits comfortably above the text strip, and click Download JPG.
        </li>
      </ol>

      <h2>Common Name &amp; Date Strip Mistakes That Cause Rejections</h2>
      <p>
        Even when candidates remember to add the white bottom bar, minor slip-ups still cause
        document discrepancies. Double-check these four frequent pitfalls carefully before hitting
        final submit on your form:
      </p>
      <ul>
        <li>
          <strong>Wrong or stale date:</strong> Printing a date older than three months (like an old
          2024 studio print), putting a future date, or mixing up month and day triggers manual
          scrutiny holds.
        </li>
        <li>
          <strong>Nickname or short initials:</strong> Printing &ldquo;SONU&rdquo; or &ldquo;R.
          KUMAR&rdquo; instead of your full matriculation name creates identity verification trouble
          at the exam center gate.
        </li>
        <li>
          <strong>Strip covering chin or shirt collar awkwardly:</strong> Tight headshot crops leave
          no room at the bottom, forcing text right across your jaw line or obscuring your face
          ratio.
        </li>
        <li>
          <strong>Coloured strip or tiny unreadable font:</strong> Fancy bright-red fonts, dark
          gray or blue bars, or 8-pixel text turn smeared and unreadable once compressed down to
          20–50 KB.
        </li>
      </ul>
      <p>
        Always open your downloaded JPG at 100% zoom on mobile or desktop and confirm both your
        ears, face, full name, and photo date read sharply before uploading.
      </p>

      <p className="rounded-xl border border-[#0F1530]/15 bg-[#FFF8EC] p-4 text-sm text-[#0F1530]">
        <strong>Disclaimer:</strong> PhotoBhai is not affiliated with HSSC, MPESB, SSC, NTA, or any
        exam body. Photo text requirements change from notification to notification—always treat
        your active official exam notification as final.
      </p>
    </ArticleLayout>
  );
}
