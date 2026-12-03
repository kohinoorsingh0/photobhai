import Link from "next/link";

const POPULAR_LINKS = [
  { href: "/ssc-signature-resizer", label: "SSC Signature Resizer" },
  { href: "/rrb-signature-resizer", label: "RRB Signature Resizer" },
  { href: "/passport-size-photo-maker", label: "Passport Size Photo Maker" },
  { href: "/compress-image-to-20kb", label: "Compress Image to 20 KB" },
];

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 text-center">
      <div className="rounded-2xl border border-[#0F1530]/10 bg-white p-8 shadow-sm">
        <span className="inline-block rounded-full bg-[#C8F542] px-3 py-1 text-xs font-extrabold text-[#0F1530]">
          404
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-[#0F1530] sm:text-3xl">
          Page not found
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#1F2937]">
          The page you requested does not exist. Choose one of our popular exam tools
          or go back to the homepage.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#C8F542] px-5 py-2.5 text-sm font-extrabold text-[#0F1530]"
          >
            Go to Homepage
          </Link>
          {POPULAR_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#0F1530]/20 bg-[#FFF8EC] px-4 py-2.5 text-sm font-semibold text-[#0F1530] hover:bg-[#C8F542]/30"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
