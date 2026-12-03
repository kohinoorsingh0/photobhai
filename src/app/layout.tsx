import type { Metadata, Viewport } from "next";
import Link from "next/link";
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#FFF8EC] text-[#1F2937] antialiased">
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
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-[#C8F542]">
              100% Browser-Only
            </span>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="bg-[#0F1530] text-white/80 mt-12">
          <div className="mx-auto max-w-5xl px-4 py-8 text-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-semibold text-white">
                PhotoBhai — Exam Photo &amp; Signature Resizer
              </p>
              <p className="text-xs text-white/70">
                Files never leave your device. No signup, no server uploads.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
