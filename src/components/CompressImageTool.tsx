"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  compressCanvasToTargetKb,
  loadImageFromFile,
  renderProcessedCanvas,
  triggerBlobDownload,
  type CompressedImageResult,
} from "@/lib/engine";

const TARGET_PRESETS = [20, 50, 100, 200] as const;

export default function CompressImageTool() {
  const [sourceImage, setSourceImage] = useState<HTMLImageElement | null>(null);
  const [originalBytes, setOriginalBytes] = useState<number>(0);
  const [sourceName, setSourceName] = useState<string>("");
  const [targetKb, setTargetKb] = useState<number>(20);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CompressedImageResult | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFile = useCallback(async (file: File) => {
    setError(null);
    if (!file.type.startsWith("image/")) {
      setError("Please choose a valid JPG, PNG, or WebP image file.");
      return;
    }

    try {
      const img = await loadImageFromFile(file);
      setSourceImage(img);
      setOriginalBytes(file.size);
      setSourceName(file.name);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load image.");
    }
  }, []);

  const runCompression = useCallback(async () => {
    if (!sourceImage) return;
    const safeTarget = Math.max(5, Math.min(500, targetKb));

    setIsProcessing(true);
    setError(null);
    try {
      // Cap initial working dimensions to 1600px max side for fast client-side compression
      const maxSide = 1600;
      const scale = Math.min(
        1,
        maxSide / Math.max(sourceImage.naturalWidth, sourceImage.naturalHeight)
      );
      const targetW = Math.max(1, Math.round(sourceImage.naturalWidth * scale));
      const targetH = Math.max(1, Math.round(sourceImage.naturalHeight * scale));

      const canvas = renderProcessedCanvas({
        source: sourceImage,
        sourceWidth: sourceImage.naturalWidth,
        sourceHeight: sourceImage.naturalHeight,
        targetWidth: targetW,
        targetHeight: targetH,
        fillBackground: "#FFFFFF",
      });

      const compressed = await compressCanvasToTargetKb(canvas, {
        targetKb: safeTarget,
        minKb: 0,
        maxKb: safeTarget,
        format: "image/jpeg",
        allowDownscaleOnOverflow: true,
      });

      const nextUrl = URL.createObjectURL(compressed.blob);
      setResult(compressed);
      setPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return nextUrl;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Compression failed.");
    } finally {
      setIsProcessing(false);
    }
  }, [sourceImage, targetKb]);

  useEffect(() => {
    if (!sourceImage) return;
    const timer = window.setTimeout(() => {
      void runCompression();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [sourceImage, runCompression]);

  const handleDownload = () => {
    if (!result) return;
    const safeTarget = Math.max(5, Math.min(500, targetKb));
    triggerBlobDownload(result.blob, `compressed-${safeTarget}kb.jpg`);
  };

  const originalKb = Number((originalBytes / 1024).toFixed(2));
  const savedPercent =
    result && originalBytes > 0
      ? Math.max(0, Number((((originalBytes - result.sizeBytes) / originalBytes) * 100).toFixed(1)))
      : 0;

  return (
    <div className="rounded-2xl border border-[#0F1530]/15 bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#0F1530]/10 pb-3">
        <div>
          <p className="text-sm font-bold text-[#0F1530]">
            Exact-KB Image Compressor (20 / 50 / 100 / 200 KB JPG)
          </p>
          <p className="text-xs text-[#1F2937]/80">
            100% browser-only — JPG, PNG, or WebP files never leave your device.
          </p>
        </div>
        {sourceImage && (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[44px] rounded-xl border border-[#0F1530]/20 bg-[#FFF8EC] px-4 py-2 text-sm font-semibold text-[#0F1530] hover:bg-[#C8F542]/30"
          >
            Change Image
          </button>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/*"
        className="sr-only"
        id="photobhai-compress-input"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void handleFile(file);
          e.target.value = "";
        }}
      />

      {/* Target KB Selector — always visible so user can pick before or after upload */}
      <div className="mb-5 rounded-xl border border-[#0F1530]/10 bg-[#FFF8EC]/60 p-3 sm:p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-[#0F1530]">
          1. Select Target File Size
        </p>
        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          {TARGET_PRESETS.map((kb) => {
            const active = targetKb === kb;
            return (
              <button
                key={kb}
                type="button"
                data-testid={`preset-${kb}kb`}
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
          <div className="flex items-center gap-2 ml-auto">
            <label
              htmlFor="custom-kb-input"
              className="text-xs font-semibold text-[#0F1530]"
            >
              Custom KB:
            </label>
            <input
              id="custom-kb-input"
              data-testid="compress-target-input"
              type="number"
              min={5}
              max={500}
              value={targetKb}
              onChange={(e) => {
                const v = Number(e.target.value);
                if (!Number.isNaN(v) && v >= 1) setTargetKb(v);
              }}
              className="min-h-[44px] w-20 rounded-xl border border-[#0F1530]/25 bg-white px-2.5 text-center text-sm font-bold text-[#0F1530]"
            />
          </div>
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

      {!sourceImage ? (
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
            2. Upload JPG, PNG, or WebP image to compress
          </p>
          <p className="mt-1 text-sm text-[#1F2937]">
            Drag and drop here, or tap Choose File below
          </p>
          <label
            htmlFor="photobhai-compress-input"
            className="mt-5 inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-xl bg-[#C8F542] px-6 py-3 text-base font-bold text-[#0F1530] shadow-sm hover:brightness-95"
          >
            Choose File
          </label>
          <p className="mt-3 text-xs text-[#1F2937]/75">
            Output guaranteed at or under {targetKb} KB · JPG format
          </p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center justify-between text-xs font-medium text-[#1F2937]">
              <span>Compressed Preview ({targetKb} KB max)</span>
              <span className="truncate max-w-[180px]" title={sourceName}>
                {sourceName}
              </span>
            </div>
            <div className="flex min-h-[200px] items-center justify-center rounded-xl border border-[#0F1530]/15 bg-[#FFF8EC]/50 p-4">
              {previewUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={previewUrl}
                  alt="Compressed image preview"
                  className="max-h-[260px] max-w-full rounded border border-[#0F1530]/15 bg-white"
                />
              ) : (
                <span className="text-sm text-[#1F2937]/70">Compressing…</span>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-[#0F1530]/15 bg-[#FFF8EC]/60 p-4">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#0F1530]">
                  Compression Summary
                </h2>
                {result && (
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      result.sizeBytes <= targetKb * 1024
                        ? "bg-[#C8F542] text-[#0F1530]"
                        : "bg-amber-200 text-[#0F1530]"
                    }`}
                  >
                    {result.sizeBytes <= targetKb * 1024
                      ? `Under ${targetKb} KB`
                      : "Near Target"}
                  </span>
                )}
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-2.5 text-center">
                <div className="rounded-lg bg-white p-3 border border-[#0F1530]/10">
                  <dt className="text-[11px] font-medium text-[#1F2937]/70">
                    Original Size
                  </dt>
                  <dd className="mt-0.5 text-base font-extrabold text-[#0F1530]" data-testid="original-size">
                    {originalKb} KB
                  </dd>
                </div>
                <div className="rounded-lg bg-white p-3 border border-[#0F1530]/10">
                  <dt className="text-[11px] font-medium text-[#1F2937]/70">
                    Compressed Size
                  </dt>
                  <dd className="mt-0.5 text-base font-extrabold text-[#0F1530]" data-testid="compressed-size">
                    {result ? `${result.sizeKb} KB` : "—"}
                  </dd>
                </div>
                <div className="rounded-lg bg-white p-3 border border-[#0F1530]/10">
                  <dt className="text-[11px] font-medium text-[#1F2937]/70">
                    Space Saved
                  </dt>
                  <dd className="mt-0.5 text-base font-extrabold text-[#0F1530]" data-testid="percent-saved">
                    {result ? `${savedPercent}%` : "—"}
                  </dd>
                </div>
                <div className="rounded-lg bg-white p-3 border border-[#0F1530]/10">
                  <dt className="text-[11px] font-medium text-[#1F2937]/70">
                    Output Pixels
                  </dt>
                  <dd className="mt-0.5 text-base font-extrabold text-[#0F1530]" data-testid="compressed-dimensions">
                    {result ? `${result.width}×${result.height}` : "—"}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-5 space-y-2">
              <button
                type="button"
                disabled={!result || isProcessing}
                onClick={handleDownload}
                className="min-h-[48px] w-full rounded-xl bg-[#C8F542] px-5 py-3 text-base font-extrabold text-[#0F1530] shadow-sm transition hover:brightness-95 disabled:opacity-50"
              >
                {isProcessing
                  ? "Compressing…"
                  : `Download ${targetKb} KB JPG`}
              </button>
              <p className="text-center text-xs text-[#1F2937]/80">
                Original: {sourceImage.naturalWidth} × {sourceImage.naturalHeight} px · Target ≤ {targetKb} KB
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
