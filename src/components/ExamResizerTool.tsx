"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  compressCanvasToTargetKb,
  createPrintSheet4x6,
  loadImageFromFile,
  renderProcessedCanvas,
  triggerBlobDownload,
  type CompressedImageResult,
} from "@/lib/engine";
import type { ExamPreset } from "@/lib/presets";

export interface PixelOption {
  label: string;
  widthPx: number;
  heightPx: number;
}

interface ExamResizerToolProps {
  preset: ExamPreset;
  uploadTitle?: string;
  downloadFilename?: string;
  pixelOptions?: PixelOption[];
  showFaceGuide?: boolean;
  enablePrintSheet4x6?: boolean;
  showNameDateControls?: boolean;
  showWhiteBgControls?: boolean;
  onResultChange?: (status: {
    presetId: string;
    ready: boolean;
    sizeKb: number | null;
    widthPx: number;
    heightPx: number;
  }) => void;
}

interface TouchPinchState {
  distance: number;
  startZoom: number;
}

function getTouchDistance(t1: React.Touch, t2: React.Touch): number {
  const dx = t1.clientX - t2.clientX;
  const dy = t1.clientY - t2.clientY;
  return Math.hypot(dx, dy);
}

export default function ExamResizerTool({
  preset,
  uploadTitle,
  downloadFilename,
  pixelOptions,
  showFaceGuide = false,
  enablePrintSheet4x6 = false,
  showNameDateControls = false,
  showWhiteBgControls = false,
  onResultChange,
}: ExamResizerToolProps) {
  const [sourceImage, setSourceImage] = useState<HTMLImageElement | null>(null);
  const [sourceDisplayUrl, setSourceDisplayUrl] = useState<string | null>(null);
  const [sourceFileName, setSourceFileName] = useState<string>("");
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Active pixel dimensions (defaults to preset, optionally switchable via pixelOptions)
  const [activeWidth, setActiveWidth] = useState<number>(preset.widthPx);
  const [activeHeight, setActiveHeight] = useState<number>(preset.heightPx);
  const activeAspectRatio = activeWidth / activeHeight;

  // Cropper & adjustment states
  const [zoom, setZoom] = useState<number>(1);
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [targetKb, setTargetKb] = useState<number>(preset.targetKb);
  const [brightness, setBrightness] = useState<number>(100);
  const [contrast, setContrast] = useState<number>(100);
  const [whitenThreshold, setWhitenThreshold] = useState<number>(
    showWhiteBgControls ? 225 : 0
  );

  // Optional Name & Date stamp states (used on HSSC CET & Name-Date tool)
  const [stampEnabled, setStampEnabled] = useState<boolean>(showNameDateControls);
  const [stampName, setStampName] = useState<string>("YOUR NAME");
  const [stampDate, setStampDate] = useState<string>("DOP: 03-12-2026");
  const [stampPosition, setStampPosition] = useState<"bottom" | "top">("bottom");
  const [stampFontScale, setStampFontScale] = useState<number>(1);

  // Output preview state
  const [result, setResult] = useState<CompressedImageResult | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const lastCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerDragRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });
  const pinchRef = useRef<TouchPinchState | null>(null);

  // Clean up preview Object URLs on change/unmount
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  useEffect(() => {
    return () => {
      if (sourceDisplayUrl) URL.revokeObjectURL(sourceDisplayUrl);
    };
  }, [sourceDisplayUrl]);

  const handleFile = useCallback(async (file: File) => {
    setError(null);
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file (JPG, PNG, or WebP).");
      return;
    }

    try {
      const img = await loadImageFromFile(file);
      const nextSourceUrl = URL.createObjectURL(file);
      setSourceImage(img);
      setSourceDisplayUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return nextSourceUrl;
      });
      setSourceFileName(file.name);
      setZoom(1);
      setOffset({ x: 0, y: 0 });
      setBrightness(100);
      setContrast(100);
      setWhitenThreshold(showWhiteBgControls ? 225 : 0);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not open image.");
    }
  }, [showWhiteBgControls]);

  const processImage = useCallback(async () => {
    if (!sourceImage) return;
    const viewport = viewportRef.current;
    const vpWidth = viewport?.clientWidth || 280;
    const vpHeight = viewport?.clientHeight || Math.round(280 / activeAspectRatio);

    setIsProcessing(true);
    try {
      const canvas = renderProcessedCanvas({
        source: sourceImage,
        sourceWidth: sourceImage.naturalWidth,
        sourceHeight: sourceImage.naturalHeight,
        targetWidth: activeWidth,
        targetHeight: activeHeight,
        transform: {
          offsetX: offset.x,
          offsetY: offset.y,
          zoom,
          viewportWidth: vpWidth,
          viewportHeight: vpHeight,
        },
        fillBackground: "#FFFFFF",
        brightness,
        contrast,
        whitenThreshold: showWhiteBgControls && whitenThreshold > 0 ? whitenThreshold : undefined,
        nameDateStamp:
          showNameDateControls && stampEnabled
            ? {
                name: stampName,
                dateText: stampDate,
                position: stampPosition,
                fontScale: stampFontScale,
              }
            : undefined,
      });
      lastCanvasRef.current = canvas;

      const effectiveMinKb =
        targetKb < preset.minKb ? Math.max(1, targetKb - 1) : preset.minKb;
      const effectiveMaxKb =
        targetKb > preset.maxKb ? targetKb : preset.maxKb;

      const compressed = await compressCanvasToTargetKb(canvas, {
        targetKb,
        minKb: effectiveMinKb,
        maxKb: effectiveMaxKb,
        format: preset.format,
      });

      const withinPresetRange =
        compressed.sizeBytes >= preset.minKb * 1024 &&
        compressed.sizeBytes <= preset.maxKb * 1024;

      const nextUrl = URL.createObjectURL(compressed.blob);
      const nextResult = { ...compressed, withinRange: withinPresetRange };
      setResult(nextResult);
      onResultChange?.({
        presetId: preset.id,
        ready: withinPresetRange,
        sizeKb: compressed.sizeKb,
        widthPx: compressed.width,
        heightPx: compressed.height,
      });
      setPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return nextUrl;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Processing failed.");
    } finally {
      setIsProcessing(false);
    }
  }, [
    sourceImage,
    offset.x,
    offset.y,
    zoom,
    brightness,
    contrast,
    whitenThreshold,
    showWhiteBgControls,
    targetKb,
    preset,
    activeWidth,
    activeHeight,
    activeAspectRatio,
    showNameDateControls,
    stampEnabled,
    stampName,
    stampDate,
    stampPosition,
    stampFontScale,
    onResultChange,
  ]);

  useEffect(() => {
    if (!sourceImage) return;
    const timer = window.setTimeout(() => {
      void processImage();
    }, 80);
    return () => window.clearTimeout(timer);
  }, [sourceImage, processImage]);

  const handleResetCrop = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    setBrightness(100);
    setContrast(100);
    setWhitenThreshold(showWhiteBgControls ? 225 : 0);
    setTargetKb(preset.targetKb);
  };

  const handleDownload = () => {
    if (!result) return;
    const outName =
      downloadFilename ?? `${preset.id}-${activeWidth}x${activeHeight}.jpg`;
    triggerBlobDownload(result.blob, outName);
  };

  const handleDownloadPrintSheet = async () => {
    if (!lastCanvasRef.current) return;
    try {
      const sheetBlob = await createPrintSheet4x6(lastCanvasRef.current);
      triggerBlobDownload(sheetBlob, "passport-4x6-print-sheet-8photos.jpg");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not generate 4x6 print sheet.");
    }
  };

  // Pointer drag handlers (mouse + single-finger touch)
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" && pinchRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointerDragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerDragRef.current.active) return;
    if (pointerDragRef.current.pointerId !== e.pointerId) return;
    if (pinchRef.current) return;

    const dx = e.clientX - pointerDragRef.current.startX;
    const dy = e.clientY - pointerDragRef.current.startY;
    setOffset({
      x: pointerDragRef.current.origX + dx,
      y: pointerDragRef.current.origY + dy,
    });
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerDragRef.current.pointerId === e.pointerId) {
      pointerDragRef.current.active = false;
      pointerDragRef.current.pointerId = null;
    }
  };

  // Two-finger pinch zoom handlers for mobile touch
  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      pointerDragRef.current.active = false;
      pinchRef.current = {
        distance: getTouchDistance(e.touches[0], e.touches[1]),
        startZoom: zoom,
      };
    }
  };

  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && pinchRef.current) {
      const nextDist = getTouchDistance(e.touches[0], e.touches[1]);
      const ratio = nextDist / Math.max(1, pinchRef.current.distance);
      const nextZoom = Math.min(4, Math.max(0.5, Number((pinchRef.current.startZoom * ratio).toFixed(2))));
      setZoom(nextZoom);
    }
  };

  const onTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length < 2) {
      pinchRef.current = null;
    }
  };

  const vpWidth = viewportRef.current?.clientWidth || 300;
  const vpHeight = viewportRef.current?.clientHeight || Math.round(300 / activeAspectRatio);

  const sliderMinKb = Math.max(5, preset.minKb - 15);
  const sliderMaxKb = preset.maxKb + 20;
  const isBelowMinKb =
    targetKb < preset.minKb || (result !== null && result.sizeBytes < preset.minKb * 1024);
  const isAboveMaxKb =
    targetKb > preset.maxKb || (result !== null && result.sizeBytes > preset.maxKb * 1024);
  const dimensionsLabel =
    preset.minWidthPx && preset.minHeightPx
      ? `min ${preset.minWidthPx} × ${preset.minHeightPx} px (output ${activeWidth} × ${activeHeight} px)`
      : `${activeWidth} × ${activeHeight} px`;
  const inputId = `photobhai-file-input-${preset.id}`;

  // Compute CSS preview positioning inside the interactive crop viewport
  let imgDisplayStyle: React.CSSProperties = {};
  if (sourceImage) {
    const vpRatio = vpWidth / vpHeight;
    const imgRatio = sourceImage.naturalWidth / sourceImage.naturalHeight;
    const baseScale =
      imgRatio > vpRatio
        ? vpHeight / sourceImage.naturalHeight
        : vpWidth / sourceImage.naturalWidth;
    const renderW = sourceImage.naturalWidth * baseScale * zoom;
    const renderH = sourceImage.naturalHeight * baseScale * zoom;
    const left = vpWidth / 2 - renderW / 2 + offset.x;
    const top = vpHeight / 2 - renderH / 2 + offset.y;

    imgDisplayStyle = {
      width: `${renderW}px`,
      height: `${renderH}px`,
      left: `${left}px`,
      top: `${top}px`,
      filter: `brightness(${brightness}%) contrast(${contrast}%)`,
    };
  }

  return (
    <div className="rounded-2xl border border-[#0F1530]/15 bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#0F1530]/10 pb-3">
        <div>
          <p className="text-sm font-bold text-[#0F1530]">
            Preset: {preset.label} ({dimensionsLabel}, {preset.minKb}–{preset.maxKb} KB JPG)
          </p>
          <p className="text-xs text-[#1F2937]/80">
            100% browser-side — your file never leaves your device.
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
        id={inputId}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void handleFile(file);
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

      {!sourceImage ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDraggingFile(true);
          }}
          onDragLeave={() => setIsDraggingFile(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDraggingFile(false);
            const file = e.dataTransfer.files?.[0];
            if (file) void handleFile(file);
          }}
          className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-10 text-center transition-colors ${
            isDraggingFile
              ? "border-[#0F1530] bg-[#C8F542]/20"
              : "border-[#0F1530]/25 bg-[#FFF8EC]/60"
          }`}
        >
          <p className="text-base font-bold text-[#0F1530]">
            {uploadTitle ?? `Upload your ${preset.label} image`}
          </p>
          <p className="mt-1 text-sm text-[#1F2937]">
            Drag and drop here, or tap the button below (JPG, PNG, WebP)
          </p>
          <label
            htmlFor={inputId}
            className="mt-5 inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-xl bg-[#C8F542] px-6 py-3 text-base font-bold text-[#0F1530] shadow-sm hover:brightness-95"
          >
            Choose File
          </label>
          <p className="mt-3 text-xs text-[#1F2937]/75">
            Output locked to {activeWidth} × {activeHeight} px · {preset.minKb}–{preset.maxKb} KB JPG · White background
          </p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Crop & Controls */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between text-xs font-medium text-[#1F2937]">
              <span>Drag to position · Pinch or slide to zoom</span>
              <span className="truncate max-w-[160px]" title={sourceFileName}>
                {sourceFileName}
              </span>
            </div>

            <div className="flex justify-center rounded-xl border border-[#0F1530]/15 bg-[#FFF8EC] p-3">
              <div
                ref={viewportRef}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
                style={{ aspectRatio: `${activeWidth} / ${activeHeight}` }}
                className="relative w-full max-w-[420px] cursor-grab active:cursor-grabbing overflow-hidden rounded-lg border-2 border-[#0F1530] bg-white select-none touch-none"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={sourceDisplayUrl ?? ""}
                  alt={`${preset.label} crop preview`}
                  draggable={false}
                  style={imgDisplayStyle}
                  className="pointer-events-none absolute max-w-none select-none"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 border border-dashed border-[#0F1530]/30"
                />
                {showFaceGuide && (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 100 128"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <ellipse
                      cx="50"
                      cy="48"
                      rx="26"
                      ry="34"
                      fill="none"
                      stroke="#0F1530"
                      strokeOpacity="0.45"
                      strokeWidth="1.4"
                      strokeDasharray="3 3"
                    />
                    <path
                      d="M 16 126 C 18 96, 34 88, 50 88 C 66 88, 82 96, 84 126"
                      fill="none"
                      stroke="#0F1530"
                      strokeOpacity="0.45"
                      strokeWidth="1.4"
                      strokeDasharray="3 3"
                    />
                    <line
                      x1="15"
                      y1="44"
                      x2="85"
                      y2="44"
                      stroke="#0F1530"
                      strokeOpacity="0.25"
                      strokeWidth="0.8"
                    />
                  </svg>
                )}
              </div>
            </div>

            {/* Zoom Controls */}
            <div className="rounded-xl border border-[#0F1530]/10 bg-[#FFF8EC]/50 p-3 space-y-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Zoom out"
                  onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.1).toFixed(2))))}
                  className="min-h-[44px] min-w-[44px] rounded-lg border border-[#0F1530]/20 bg-white font-bold text-[#0F1530]"
                >
                  −
                </button>
                <div className="flex-1">
                  <div className="flex justify-between text-xs font-semibold text-[#0F1530]">
                    <label htmlFor="zoom-range">Zoom</label>
                    <span>{zoom.toFixed(2)}×</span>
                  </div>
                  <input
                    id="zoom-range"
                    type="range"
                    min="0.5"
                    max="4"
                    step="0.05"
                    value={zoom}
                    onChange={(e) => setZoom(Number(e.target.value))}
                    className="mt-1 h-6 w-full accent-[#0F1530]"
                  />
                </div>
                <button
                  type="button"
                  aria-label="Zoom in"
                  onClick={() => setZoom((z) => Math.min(4, Number((z + 0.1).toFixed(2))))}
                  className="min-h-[44px] min-w-[44px] rounded-lg border border-[#0F1530]/20 bg-white font-bold text-[#0F1530]"
                >
                  +
                </button>
              </div>

              {/* Target KB & Paper Clarity */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#0F1530]">
                    <label htmlFor="target-kb-range">
                      Target Size (Min {preset.minKb} – Max {preset.maxKb} KB)
                    </label>
                    <input
                      type="number"
                      aria-label="Target KB value"
                      data-testid="target-kb-input"
                      min={1}
                      max={500}
                      value={targetKb}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (!Number.isNaN(val) && val > 0) setTargetKb(val);
                      }}
                      className="w-16 rounded border border-[#0F1530]/25 bg-white px-1.5 py-1 text-right text-xs font-bold text-[#0F1530]"
                    />
                  </div>
                  <input
                    id="target-kb-range"
                    data-testid="target-kb-slider"
                    type="range"
                    min={sliderMinKb}
                    max={sliderMaxKb}
                    step="1"
                    value={Math.min(sliderMaxKb, Math.max(sliderMinKb, targetKb))}
                    onChange={(e) => setTargetKb(Number(e.target.value))}
                    className="mt-1 h-6 w-full accent-[#0F1530]"
                  />
                  <div className="flex justify-between text-[11px] text-[#1F2937]/75">
                    <span>Min: {preset.minKb} KB</span>
                    <span>Max: {preset.maxKb} KB</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-[#0F1530]">
                    <label htmlFor="contrast-range">Ink Contrast</label>
                    <span>{contrast}%</span>
                  </div>
                  <input
                    id="contrast-range"
                    type="range"
                    min="80"
                    max="180"
                    step="5"
                    value={contrast}
                    onChange={(e) => setContrast(Number(e.target.value))}
                    className="mt-1 h-6 w-full accent-[#0F1530]"
                  />
                </div>
              </div>

              {pixelOptions && pixelOptions.length > 0 && (
                <div className="border-t border-[#0F1530]/10 pt-3">
                  <p className="text-xs font-semibold text-[#0F1530]">
                    Pixel Option (verify in your official notification):
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {pixelOptions.map((opt) => {
                      const selected =
                        opt.widthPx === activeWidth && opt.heightPx === activeHeight;
                      return (
                        <button
                          key={`${opt.widthPx}x${opt.heightPx}`}
                          type="button"
                          onClick={() => {
                            setActiveWidth(opt.widthPx);
                            setActiveHeight(opt.heightPx);
                          }}
                          className={`min-h-[44px] rounded-lg border px-3 py-1.5 text-xs font-bold ${
                            selected
                              ? "border-[#0F1530] bg-[#C8F542] text-[#0F1530]"
                              : "border-[#0F1530]/20 bg-white text-[#0F1530] hover:bg-[#FFF8EC]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {showWhiteBgControls && (
                <div className="border-t border-[#0F1530]/10 pt-3 grid gap-3 sm:grid-cols-2">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-[#0F1530]">
                      <label htmlFor={`brightness-range-${preset.id}`}>
                        Brightness
                      </label>
                      <span>{brightness}%</span>
                    </div>
                    <input
                      id={`brightness-range-${preset.id}`}
                      data-testid="brightness-range"
                      type="range"
                      min="75"
                      max="145"
                      step="5"
                      value={brightness}
                      onChange={(e) => setBrightness(Number(e.target.value))}
                      className="mt-1 h-6 w-full accent-[#0F1530]"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-[#0F1530]">
                      <label htmlFor={`whiten-range-${preset.id}`}>
                        White Wall Clean
                      </label>
                      <span>
                        {whitenThreshold === 0 ? "Off" : `${whitenThreshold}`}
                      </span>
                    </div>
                    <input
                      id={`whiten-range-${preset.id}`}
                      data-testid="whiten-range"
                      type="range"
                      min="0"
                      max="245"
                      step="5"
                      value={whitenThreshold}
                      onChange={(e) => setWhitenThreshold(Number(e.target.value))}
                      className="mt-1 h-6 w-full accent-[#0F1530]"
                    />
                  </div>
                </div>
              )}

              {showNameDateControls && (
                <div className="border-t border-[#0F1530]/10 pt-3 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#0F1530]">
                      Name &amp; Date Stamp on Photo
                    </span>
                    <button
                      type="button"
                      data-testid="toggle-name-date"
                      onClick={() => setStampEnabled((v) => !v)}
                      className={`min-h-[44px] rounded-lg border px-3 py-1.5 text-xs font-bold ${
                        stampEnabled
                          ? "border-[#0F1530] bg-[#C8F542] text-[#0F1530]"
                          : "border-[#0F1530]/20 bg-white text-[#0F1530]"
                      }`}
                    >
                      {stampEnabled ? "Stamp On" : "Stamp Off"}
                    </button>
                  </div>
                  {stampEnabled && (
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor={`stamp-name-${preset.id}`}
                          className="block text-[11px] font-semibold text-[#0F1530]"
                        >
                          Candidate Name
                        </label>
                        <input
                          id={`stamp-name-${preset.id}`}
                          data-testid="stamp-name-input"
                          type="text"
                          value={stampName}
                          onChange={(e) => setStampName(e.target.value)}
                          placeholder="RAHUL SHARMA"
                          className="mt-1 min-h-[44px] w-full rounded-lg border border-[#0F1530]/25 bg-white px-3 text-sm font-semibold text-[#0F1530]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`stamp-date-${preset.id}`}
                          className="block text-[11px] font-semibold text-[#0F1530]"
                        >
                          Date of Photo (DOP)
                        </label>
                        <input
                          id={`stamp-date-${preset.id}`}
                          data-testid="stamp-date-input"
                          type="text"
                          value={stampDate}
                          onChange={(e) => setStampDate(e.target.value)}
                          placeholder="DOP: 03-12-2026"
                          className="mt-1 min-h-[44px] w-full rounded-lg border border-[#0F1530]/25 bg-white px-3 text-sm font-semibold text-[#0F1530]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`stamp-size-${preset.id}`}
                          className="flex justify-between text-[11px] font-semibold text-[#0F1530]"
                        >
                          <span>Stamp Font Size</span>
                          <span>{Math.round(stampFontScale * 100)}%</span>
                        </label>
                        <input
                          id={`stamp-size-${preset.id}`}
                          data-testid="stamp-size-range"
                          type="range"
                          min="0.7"
                          max="1.4"
                          step="0.05"
                          value={stampFontScale}
                          onChange={(e) => setStampFontScale(Number(e.target.value))}
                          className="mt-2 h-6 w-full accent-[#0F1530]"
                        />
                      </div>
                      <div>
                        <span className="block text-[11px] font-semibold text-[#0F1530]">
                          Stamp Position
                        </span>
                        <div className="mt-1 grid grid-cols-2 gap-2">
                          {(["bottom", "top"] as const).map((pos) => (
                            <button
                              key={pos}
                              type="button"
                              data-testid={`stamp-pos-${pos}`}
                              onClick={() => setStampPosition(pos)}
                              className={`min-h-[44px] rounded-lg border px-2 text-xs font-bold capitalize ${
                                stampPosition === pos
                                  ? "border-[#0F1530] bg-[#C8F542] text-[#0F1530]"
                                  : "border-[#0F1530]/20 bg-white text-[#0F1530]"
                              }`}
                            >
                              {pos}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setBrightness(110);
                    setContrast(140);
                  }}
                  className="min-h-[44px] rounded-lg border border-[#0F1530]/20 bg-white px-3 py-2 text-xs font-semibold text-[#0F1530] hover:bg-[#C8F542]/25"
                >
                  Brighten White Paper
                </button>
                <button
                  type="button"
                  onClick={handleResetCrop}
                  className="min-h-[44px] rounded-lg border border-[#0F1530]/20 bg-white px-3 py-2 text-xs font-semibold text-[#0F1530] hover:bg-[#FFF8EC]"
                >
                  Reset Crop
                </button>
              </div>
            </div>
          </div>

          {/* Output Preview & Download */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#0F1530]/15 bg-[#FFF8EC]/60 p-4">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#0F1530]">
                  Final Output Preview
                </h2>
                {result && (
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      result.withinRange
                        ? "bg-[#C8F542] text-[#0F1530]"
                        : "bg-amber-200 text-[#0F1530]"
                    }`}
                  >
                    {result.withinRange ? "Ready to Upload" : "Check Range"}
                  </span>
                )}
              </div>

              <div className="mt-3 flex min-h-[110px] items-center justify-center rounded-lg border border-[#0F1530]/15 bg-white p-4">
                {previewUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={previewUrl}
                    alt="Final resized signature preview"
                    className="max-w-full border border-[#0F1530]/10"
                  />
                ) : (
                  <span className="text-sm text-[#1F2937]/70">
                    Rendering preview…
                  </span>
                )}
              </div>

              {(isBelowMinKb || isAboveMaxKb) && (
                <div
                  role="alert"
                  data-testid="kb-limit-warning"
                  className="mt-3 rounded-xl border border-amber-400 bg-amber-50 p-3 text-xs font-semibold text-[#0F1530]"
                >
                  {isBelowMinKb ? (
                    <p>
                      Warning: Size is below the minimum {preset.minKb} KB limit
                      {result ? ` (${result.sizeKb} KB)` : ""}. {preset.examBody} portal rejects
                      files under {preset.minKb} KB.
                    </p>
                  ) : (
                    <p>
                      Warning: Size exceeds the maximum {preset.maxKb} KB limit
                      {result ? ` (${result.sizeKb} KB)` : ""}. {preset.examBody} portal rejects
                      files over {preset.maxKb} KB.
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => setTargetKb(preset.targetKb)}
                    className="mt-2 min-h-[44px] rounded-lg border border-[#0F1530]/25 bg-white px-3 py-2 text-xs font-bold text-[#0F1530] hover:bg-[#C8F542]"
                  >
                    Snap back to {preset.targetKb} KB
                  </button>
                </div>
              )}

              <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-white p-2.5 border border-[#0F1530]/10">
                  <dt className="text-[11px] font-medium text-[#1F2937]/70">File Size</dt>
                  <dd className="mt-0.5 text-sm font-extrabold text-[#0F1530]" data-testid="output-size">
                    {result ? `${result.sizeKb} KB` : "—"}
                  </dd>
                </div>
                <div className="rounded-lg bg-white p-2.5 border border-[#0F1530]/10">
                  <dt className="text-[11px] font-medium text-[#1F2937]/70">Dimensions</dt>
                  <dd className="mt-0.5 text-sm font-extrabold text-[#0F1530]" data-testid="output-dimensions">
                    {result ? `${result.width}×${result.height}` : `${activeWidth}×${activeHeight}`}
                  </dd>
                </div>
                <div className="rounded-lg bg-white p-2.5 border border-[#0F1530]/10">
                  <dt className="text-[11px] font-medium text-[#1F2937]/70">Format</dt>
                  <dd className="mt-0.5 text-sm font-extrabold text-[#0F1530]">
                    {preset.format === "image/jpeg" ? "JPG" : "PNG"}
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
                {isProcessing ? "Compressing…" : `Download ${preset.label} JPG`}
              </button>
              {enablePrintSheet4x6 && (
                <button
                  type="button"
                  data-testid="download-print-sheet"
                  disabled={!result || isProcessing}
                  onClick={() => void handleDownloadPrintSheet()}
                  className="min-h-[48px] w-full rounded-xl border-2 border-[#0F1530] bg-[#0F1530] px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:opacity-95 disabled:opacity-50"
                >
                  4x6 Print Sheet (8 Photos)
                </button>
              )}
              <p className="text-center text-xs text-[#1F2937]/80">
                Target range: {preset.minKb}–{preset.maxKb} KB · {activeWidth} × {activeHeight} px
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
