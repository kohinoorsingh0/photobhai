import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Script from "next/script";
import { SITE_PAGES } from "@/lib/pages";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F1530",
};

const toolPages = SITE_PAGES.filter(
  (p) => p.group !== "home" && p.group !== "legal" && p.group !== "blog"
);
const legalPages = SITE_PAGES.filter((p) => p.group === "legal");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="google-adsense-account" content="ca-pub-4335799249794940" />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FFF8EC] text-[#1F2937] antialiased">
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4335799249794940"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <header className="bg-[#0F1530] text-white border-b border-white/10">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2.5 text-lg font-bold tracking-tight text-white"
            >
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#C8F542] text-sm font-extrabold text-[#0F1530]"
                aria-hidden="true"
              >
                PB
              </span>
              <span>PhotoBhai</span>
            </Link>
            <nav aria-label="Main navigation" className="flex items-center gap-3 sm:gap-4">
              <Link
                href="/blog"
                className="inline-flex min-h-[44px] items-center rounded-lg px-2.5 text-sm font-semibold text-white/90 hover:text-[#C8F542] underline-offset-4 hover:underline"
              >
                Guides
              </Link>
              <span className="hidden sm:inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-[#C8F542]">
                100% Browser-Only
              </span>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="bg-[#0F1530] text-white/80 mt-12">
          <div className="mx-auto max-w-5xl px-4 py-10 text-sm space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-[#C8F542]">
                All Exam &amp; Document Tools
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2 lg:grid-cols-3 text-xs">
                {toolPages.map((page) => (
                  <li key={page.slug}>
                    <Link
                      href={page.slug}
                      className="inline-flex min-h-[36px] items-center text-white/85 hover:text-[#C8F542] underline-offset-2 hover:underline"
                    >
                      {page.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/10 pt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-white">
                  PhotoBhai — Exam Photo &amp; Signature Resizer
                </p>
                <p className="mt-1 text-xs text-white/70">
                  Files never leave your device. PhotoBhai is not affiliated with SSC /
                  UPSC / RRB / NTA or any exam body.
                </p>
              </div>
              <nav aria-label="Legal and info links" className="flex flex-wrap gap-4 text-xs">
                <Link
                  href="/blog"
                  className="inline-flex min-h-[44px] items-center font-semibold text-[#C8F542] hover:underline underline-offset-2"
                >
                  Guides
                </Link>
                {legalPages.map((page) => (
                  <Link
                    key={page.slug}
                    href={page.slug}
                    className="inline-flex min-h-[44px] items-center font-semibold text-white/90 hover:text-[#C8F542] underline underline-offset-2"
                  >
                    {page.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
