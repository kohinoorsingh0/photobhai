"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { triggerBlobDownload } from "@/lib/engine";
import { compressPdfBytes, type CompressedPdfResult } from "@/lib/pdf";

const PDF_TARGETS = [100, 200, 300] as const;

export default function CompressPdfTool() {
  const [targetKb, setTargetKb] = useState<number>(200);
  const [sourceName, setSourceName] = useState<string>("");
  const [originalBytes, setOriginalBytes] = useState<number>(0);
  const [result, setResult] = useState<CompressedPdfResult | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFile = useCallback(async (file: File) => {
    setError(null);
    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Please select a valid PDF file (.pdf).");
      return;
    }

    setIsProcessing(true);
    setSourceName(file.name);
    setOriginalBytes(file.size);
    setResult(null);

    try {
      const buffer = await file.arrayBuffer();
      const compressed = await compressPdfBytes(buffer, {
        useObjectStreams: true,
      });
      setResult(compressed);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not read or re-save this PDF. Encrypted PDFs may not re-save in the browser."
      );
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const handleDownload = () => {
    if (!result) return;
    const baseName = sourceName.replace(/\.pdf$/i, "") || "document";
    triggerBlobDownload(result.blob, `${baseName}-resaved.pdf`);
  };

  const originalKb = Number((originalBytes / 1024).toFixed(2));
  const targetBytes = targetKb * 1024;
  const reachedTarget = result !== null && result.sizeBytes <= targetBytes;
  const savedPercent =
    result && originalBytes > 0
      ? Math.max(
          0,
          Number(
            (((originalBytes - result.sizeBytes) / originalBytes) * 100).toFixed(1)
          )
        )
      : 0;

  return (
    <div className="rounded-2xl border border-[#0F1530]/15 bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#0F1530]/10 pb-3">
        <div>
          <p className="text-sm font-bold text-[#0F1530]">
            Browser PDF Re-Save &amp; Size Checker (100 / 200 / 300 KB)
          </p>
          <p className="text-xs text-[#1F2937]/80">
            PDF is re-saved to reduce size; check the new size before downloading.
          </p>
        </div>
        {result && (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[44px] rounded-xl border border-[#0F1530]/20 bg-[#FFF8EC] px-4 py-2 text-sm font-semibold text-[#0F1530] hover:bg-[#C8F542]/30"
          >
            Choose Another PDF
          </button>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        className="sr-only"
        id="photobhai-pdf-compress-input"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void handleFile(file);
          e.target.value = "";
        }}
      />

      {/* Target KB Selector */}
      <div className="mb-5 rounded-xl border border-[#0F1530]/10 bg-[#FFF8EC]/60 p-3 sm:p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-[#0F1530]">
          1. Select Target PDF Limit
        </p>
        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          {PDF_TARGETS.map((kb) => {
            const active = targetKb === kb;
            return (
              <button
                key={kb}
                type="button"
                data-testid={`pdf-target-${kb}kb`}
                onClick={() => setTargetKb(kb)}
                className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-extrabold transition ${
                  active
                    ? "border-[#0F1530] bg-[#C8F542] text-[#0F1530] shadow-sm"
                    : "border-[#0F1530]/20 bg-white text-[#0F1530] hover:bg-[#C8F542]/25"
                }`}
              >
                {kb} KB
              </button>
            );
          })}
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
        >
          {error}
        </div>
      )}

      {!result && !isProcessing ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            const file = e.dataTransfer.files?.[0];
            if (file) void handleFile(file);
          }}
          className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-10 text-center transition-colors ${
            isDragging
              ? "border-[#0F1530] bg-[#C8F542]/20"
              : "border-[#0F1530]/25 bg-[#FFF8EC]/60"
          }`}
        >
          <p className="text-base font-bold text-[#0F1530]">
            2. Upload certificate, marksheet, or document PDF
          </p>
          <p className="mt-1 text-sm text-[#1F2937]">
            Drag and drop your PDF here, or tap Choose PDF below
          </p>
          <label
            htmlFor="photobhai-pdf-compress-input"
            className="mt-5 inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-xl bg-[#C8F542] px-6 py-3 text-base font-bold text-[#0F1530] shadow-sm hover:brightness-95"
          >
            Choose PDF
          </label>
          <p className="mt-3 text-xs text-[#1F2937]/75">
            Processed 100% inside your browser — files never leave your device.
          </p>
        </div>
      ) : isProcessing ? (
        <div className="rounded-xl border border-[#0F1530]/15 bg-[#FFF8EC]/50 p-8 text-center text-sm font-semibold text-[#0F1530]">
          Re-saving PDF inside your browser…
        </div>
      ) : result ? (
        <div className="space-y-4 rounded-xl border border-[#0F1530]/15 bg-[#FFF8EC]/60 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-[#0F1530]">
                Re-Saved PDF Summary
              </h2>
              <p className="text-xs text-[#1F2937] truncate max-w-[260px]">
                {sourceName} · {result.pageCount}{" "}
                {result.pageCount === 1 ? "page" : "pages"}
              </p>
            </div>
            {reachedTarget ? (
              <span
                data-testid="pdf-target-ok"
                className="rounded-full bg-[#C8F542] px-3 py-1 text-xs font-bold text-[#0F1530]"
              >
                Within {targetKb} KB target
              </span>
            ) : (
              <span className="rounded-full bg-amber-200 px-3 py-1 text-xs font-bold text-[#0F1530]">
                Above {targetKb} KB
              </span>
            )}
          </div>

          <dl className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-lg border border-[#0F1530]/10 bg-white p-3">
              <dt className="text-[11px] font-medium text-[#1F2937]/70">
                Original Size
              </dt>
              <dd
                className="mt-0.5 text-base font-extrabold text-[#0F1530]"
                data-testid="pdf-original-size"
              >
                {originalKb} KB
              </dd>
            </div>
            <div className="rounded-lg border border-[#0F1530]/10 bg-white p-3">
              <dt className="text-[11px] font-medium text-[#1F2937]/70">
                New Size
              </dt>
              <dd
                className="mt-0.5 text-base font-extrabold text-[#0F1530]"
                data-testid="pdf-new-size"
              >
                {result.sizeKb} KB
              </dd>
            </div>
            <div className="rounded-lg border border-[#0F1530]/10 bg-white p-3">
              <dt className="text-[11px] font-medium text-[#1F2937]/70">
                Reduced
              </dt>
              <dd className="mt-0.5 text-base font-extrabold text-[#0F1530]">
                {savedPercent}%
              </dd>
            </div>
          </dl>

          {!reachedTarget && (
            <div
              role="alert"
              data-testid="pdf-target-missed"
              className="rounded-xl border border-amber-400 bg-amber-50 p-4 text-sm font-semibold text-[#0F1530]"
            >
              <p>
                This PDF could not be reduced to {targetKb} KB — try a smaller
                source file.
              </p>
              <p className="mt-1.5 text-xs font-normal text-[#1F2937]">
                Tip: If this PDF holds large camera photos, compress the page
                images first with{" "}
                <Link
                  href="/compress-image-to-20kb"
                  className="font-bold text-[#0F1530] underline"
                >
                  Compress Image to 20 KB
                </Link>{" "}
                and rebuild via{" "}
                <Link
                  href="/image-to-pdf"
                  className="font-bold text-[#0F1530] underline"
                >
                  Image to PDF
                </Link>
                .
              </p>
            </div>
          )}

          <p className="text-xs font-medium text-[#1F2937]">
            PDF is re-saved to reduce size; check the new size before downloading.
          </p>

          <button
            type="button"
            data-testid="download-pdf-button"
            onClick={handleDownload}
            className="min-h-[48px] w-full rounded-xl bg-[#C8F542] px-5 py-3 text-base font-extrabold text-[#0F1530] shadow-sm transition hover:brightness-95"
          >
            Download Re-Saved PDF ({result.sizeKb} KB)
          </button>
        </div>
      ) : null}
    </div>
  );
}
