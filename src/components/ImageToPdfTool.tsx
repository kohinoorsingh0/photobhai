"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  loadImageFromFile,
  renderProcessedCanvas,
  triggerBlobDownload,
} from "@/lib/engine";
import { imagesToPdf } from "@/lib/pdf";

interface UploadedPdfImage {
  id: string;
  name: string;
  sizeBytes: number;
  width: number;
  height: number;
  previewUrl: string;
  dataUrl: string;
}

export default function ImageToPdfTool() {
  const [items, setItems] = useState<UploadedPdfImage[]>([]);
  const [isDraggingFiles, setIsDraggingFiles] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [qualityMode, setQualityMode] = useState<"compact" | "high">("compact");
  const [isBuilding, setIsBuilding] = useState(false);
  const [lastPdfInfo, setLastPdfInfo] = useState<{
    sizeKb: number;
    pageCount: number;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const itemsRef = useRef<UploadedPdfImage[]>([]);
  itemsRef.current = items;

  useEffect(() => {
    return () => {
      itemsRef.current.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    };
  }, []);

  const encodeImageForPdf = useCallback(
    async (file: File, jpegQuality: number): Promise<UploadedPdfImage> => {
      const img = await loadImageFromFile(file);
      const maxSide = 1654; // ~150-200 DPI A4 width equivalent
      const scale = Math.min(
        1,
        maxSide / Math.max(img.naturalWidth, img.naturalHeight)
      );
      const targetWidth = Math.max(1, Math.round(img.naturalWidth * scale));
      const targetHeight = Math.max(1, Math.round(img.naturalHeight * scale));

      const canvas = renderProcessedCanvas({
        source: img,
        sourceWidth: img.naturalWidth,
        sourceHeight: img.naturalHeight,
        targetWidth,
        targetHeight,
        fillBackground: "#FFFFFF",
      });

      const dataUrl = canvas.toDataURL("image/jpeg", jpegQuality);
      const previewUrl = URL.createObjectURL(file);

      return {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: file.name,
        sizeBytes: file.size,
        width: targetWidth,
        height: targetHeight,
        previewUrl,
        dataUrl,
      };
    },
    []
  );

  const handleFiles = useCallback(
    async (fileList: FileList | File[]) => {
      setError(null);
      setLastPdfInfo(null);
      const incoming = Array.from(fileList).filter((f) =>
        f.type.startsWith("image/")
      );
      if (incoming.length === 0) {
        setError("Please select one or more valid JPG, PNG, or WebP images.");
        return;
      }

      const q = qualityMode === "high" ? 0.9 : 0.72;
      try {
        const encoded = await Promise.all(
          incoming.map((f) => encodeImageForPdf(f, q))
        );
        setItems((prev) => [...prev, ...encoded]);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Could not process selected images."
        );
      }
    },
    [encodeImageForPdf, qualityMode]
  );

  const moveItem = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= items.length || fromIndex === toIndex) return;
    setLastPdfInfo(null);
    setItems((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  };

  const removeItem = (id: string) => {
    setLastPdfInfo(null);
    setItems((prev) => {
      const target = prev.find((i) => i.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((i) => i.id !== id);
    });
  };

  const handleGeneratePdf = async () => {
    if (items.length === 0) return;
    setIsBuilding(true);
    setError(null);
    try {
      const blob = await imagesToPdf(
        items.map((item) => ({
          dataUrl: item.dataUrl,
          width: item.width,
          height: item.height,
          format: "JPEG",
        })),
        { pageSize: "a4", marginMm: 8 }
      );
      const sizeKb = Number((blob.size / 1024).toFixed(2));
      setLastPdfInfo({ sizeKb, pageCount: items.length });
      triggerBlobDownload(blob, "photobhai-a4-documents.pdf");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to build PDF.");
    } finally {
      setIsBuilding(false);
    }
  };

  return (
    <div className="rounded-2xl border border-[#0F1530]/15 bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#0F1530]/10 pb-3">
        <div>
          <p className="text-sm font-bold text-[#0F1530]">
            Image to A4 PDF Converter (Multi-Page)
          </p>
          <p className="text-xs text-[#1F2937]/80">
            100% browser-only — JPG, PNG &amp; WebP files never leave your device.
          </p>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[44px] rounded-xl border border-[#0F1530]/20 bg-[#FFF8EC] px-4 py-2 text-sm font-semibold text-[#0F1530] hover:bg-[#C8F542]/30"
          >
            + Add More Images
          </button>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/*"
        multiple
        className="sr-only"
        id="photobhai-img2pdf-input"
        onChange={(e) => {
          if (e.target.files && e.target.files.length > 0) {
            void handleFiles(e.target.files);
          }
          e.target.value = "";
        }}
      />

      {error && (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
        >
          {error}
        </div>
      )}

      {items.length === 0 ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDraggingFiles(true);
          }}
          onDragLeave={() => setIsDraggingFiles(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDraggingFiles(false);
            if (e.dataTransfer.files.length > 0) {
              void handleFiles(e.dataTransfer.files);
            }
          }}
          className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-10 text-center transition-colors ${
            isDraggingFiles
              ? "border-[#0F1530] bg-[#C8F542]/20"
              : "border-[#0F1530]/25 bg-[#FFF8EC]/60"
          }`}
        >
          <p className="text-base font-bold text-[#0F1530]">
            Select one or more JPG / PNG / WebP images
          </p>
          <p className="mt-1 text-sm text-[#1F2937]">
            Drag and drop images here, or tap Choose Images below
          </p>
          <label
            htmlFor="photobhai-img2pdf-input"
            className="mt-5 inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-xl bg-[#C8F542] px-6 py-3 text-base font-bold text-[#0F1530] shadow-sm hover:brightness-95"
          >
            Choose Images
          </label>
          <p className="mt-3 text-xs text-[#1F2937]/75">
            Each image fits cleanly onto an A4 page (210 × 297 mm)
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Quality & Page Count Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#0F1530]/10 bg-[#FFF8EC]/60 p-3">
            <p className="text-sm font-bold text-[#0F1530]" data-testid="pdf-page-count">
              {items.length} {items.length === 1 ? "Page" : "Pages"} Ready (A4 Fit)
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setQualityMode("compact")}
                className={`min-h-[44px] rounded-lg border px-3 text-xs font-bold ${
                  qualityMode === "compact"
                    ? "border-[#0F1530] bg-[#C8F542] text-[#0F1530]"
                    : "border-[#0F1530]/20 bg-white text-[#0F1530]"
                }`}
              >
                Compact Exam PDF
              </button>
              <button
                type="button"
                onClick={() => setQualityMode("high")}
                className={`min-h-[44px] rounded-lg border px-3 text-xs font-bold ${
                  qualityMode === "high"
                    ? "border-[#0F1530] bg-[#C8F542] text-[#0F1530]"
                    : "border-[#0F1530]/20 bg-white text-[#0F1530]"
                }`}
              >
                High Clarity Print
              </button>
            </div>
          </div>

          {/* Reorderable Page List */}
          <ul className="space-y-2.5" data-testid="pdf-image-list">
            {items.map((item, idx) => (
              <li
                key={item.id}
                draggable
                onDragStart={() => setDragIndex(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragIndex !== null) moveItem(dragIndex, idx);
                  setDragIndex(null);
                }}
                onDragEnd={() => setDragIndex(null)}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#0F1530]/15 bg-[#FFF8EC]/40 p-3"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0F1530] text-xs font-extrabold text-[#C8F542]">
                    {idx + 1}
                  </span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.previewUrl}
                    alt={item.name}
                    className="h-14 w-11 shrink-0 rounded border border-[#0F1530]/15 bg-white object-contain"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#0F1530]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#1F2937]/80">
                      Page {idx + 1} · {item.width}×{item.height} px ·{" "}
                      {(item.sizeBytes / 1024).toFixed(1)} KB
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label={`Move ${item.name} up`}
                    data-testid={`move-up-${idx}`}
                    disabled={idx === 0}
                    onClick={() => moveItem(idx, idx - 1)}
                    className="min-h-[44px] min-w-[44px] rounded-lg border border-[#0F1530]/20 bg-white text-sm font-bold text-[#0F1530] disabled:opacity-35"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    aria-label={`Move ${item.name} down`}
                    data-testid={`move-down-${idx}`}
                    disabled={idx === items.length - 1}
                    onClick={() => moveItem(idx, idx + 1)}
                    className="min-h-[44px] min-w-[44px] rounded-lg border border-[#0F1530]/20 bg-white text-sm font-bold text-[#0F1530] disabled:opacity-35"
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => removeItem(item.id)}
                    className="min-h-[44px] min-w-[44px] rounded-lg border border-red-200 bg-white text-sm font-bold text-red-700 hover:bg-red-50"
                  >
                    ✕
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {lastPdfInfo && (
            <div
              role="status"
              data-testid="pdf-result-status"
              className="rounded-xl border border-[#0F1530]/20 bg-[#C8F542]/25 px-4 py-3 text-sm font-bold text-[#0F1530]"
            >
              A4 PDF Downloaded: {lastPdfInfo.pageCount}{" "}
              {lastPdfInfo.pageCount === 1 ? "page" : "pages"} · {lastPdfInfo.sizeKb} KB
            </div>
          )}

          <button
            type="button"
            data-testid="build-pdf-button"
            disabled={isBuilding || items.length === 0}
            onClick={() => void handleGeneratePdf()}
            className="min-h-[48px] w-full rounded-xl bg-[#C8F542] px-5 py-3 text-base font-extrabold text-[#0F1530] shadow-sm transition hover:brightness-95 disabled:opacity-50"
          >
            {isBuilding
              ? "Creating A4 PDF…"
              : `Convert ${items.length} ${items.length === 1 ? "Image" : "Images"} to A4 PDF`}
          </button>
        </div>
      )}
    </div>
  );
}
