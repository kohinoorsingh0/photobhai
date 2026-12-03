export interface CropViewportTransform {
  offsetX: number;
  offsetY: number;
  zoom: number;
  viewportWidth: number;
  viewportHeight: number;
}

export interface CropRect {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
}

export interface NameDateStampOptions {
  name: string;
  dateText: string;
  position?: "bottom" | "top";
  fontScale?: number;
}

export interface CanvasProcessOptions {
  source: HTMLImageElement | HTMLCanvasElement;
  sourceWidth: number;
  sourceHeight: number;
  targetWidth: number;
  targetHeight: number;
  crop?: CropRect;
  transform?: CropViewportTransform;
  fillBackground?: string;
  brightness?: number;
  contrast?: number;
  whitenThreshold?: number;
  nameDateStamp?: NameDateStampOptions;
}

export interface CompressOptions {
  targetKb: number;
  minKb?: number;
  maxKb?: number;
  format?: "image/jpeg" | "image/png";
  maxIterations?: number;
  allowDownscaleOnOverflow?: boolean;
}

export interface CompressedImageResult {
  blob: Blob;
  sizeBytes: number;
  sizeKb: number;
  width: number;
  height: number;
  quality: number;
  withinRange: boolean;
  format: "image/jpeg" | "image/png";
}

/**
 * Loads an image File completely inside the browser using an Object URL.
 * Never uploads or transmits the file anywhere.
 */
export function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Could not decode the selected image file."));
    };

    img.src = objectUrl;
  });
}

/**
 * Computes source crop rectangle from interactive drag + zoom + locked aspect-ratio viewport.
 */
export function computeCropRect(
  sourceWidth: number,
  sourceHeight: number,
  transform: CropViewportTransform
): CropRect {
  const safeZoom = Math.max(0.25, transform.zoom);
  const vpW = Math.max(1, transform.viewportWidth);
  const vpH = Math.max(1, transform.viewportHeight);
  const vpRatio = vpW / vpH;
  const imgRatio = sourceWidth / sourceHeight;

  // Base cover scale: image fills the crop frame at zoom = 1
  const baseScale = imgRatio > vpRatio ? vpH / sourceHeight : vpW / sourceWidth;
  const effectiveScale = baseScale * safeZoom;

  const sw = vpW / effectiveScale;
  const sh = vpH / effectiveScale;

  // Center of source image shifted by inverse of user drag offset
  const centerX = sourceWidth / 2 - transform.offsetX / effectiveScale;
  const centerY = sourceHeight / 2 - transform.offsetY / effectiveScale;

  return {
    sx: centerX - sw / 2,
    sy: centerY - sh / 2,
    sw,
    sh,
  };
}

function applyWhitenThreshold(ctx: CanvasRenderingContext2D, width: number, height: number, threshold: number): void {
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
    if (luminance >= threshold) {
      data[i] = 255;
      data[i + 1] = 255;
      data[i + 2] = 255;
    }
  }

  ctx.putImageData(imageData, 0, 0);
}

function drawNameDateStrip(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  stamp: NameDateStampOptions
): void {
  const nameText = stamp.name.trim().toUpperCase();
  const dateText = stamp.dateText.trim();
  if (!nameText && !dateText) return;

  const fontScale = Math.min(1.5, Math.max(0.7, stamp.fontScale ?? 1));
  const position = stamp.position ?? "bottom";
  const stripHeight = Math.max(30, Math.round(height * 0.18 * (0.85 + fontScale * 0.15)));
  const stripY = position === "top" ? 0 : height - stripHeight;

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, stripY, width, stripHeight);

  ctx.strokeStyle = "#1F2937";
  ctx.lineWidth = Math.max(1, Math.round(height * 0.004));
  const borderY = position === "top" ? stripHeight : stripY;
  ctx.beginPath();
  ctx.moveTo(0, borderY);
  ctx.lineTo(width, borderY);
  ctx.stroke();

  const lines = [nameText, dateText].filter(Boolean);
  const baseFontSize = Math.max(
    9,
    Math.floor((stripHeight / (lines.length === 2 ? 2.4 : 1.6)) * fontScale)
  );

  ctx.fillStyle = "#000000";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `700 ${baseFontSize}px Arial, Helvetica, sans-serif`;

  if (lines.length === 2) {
    ctx.fillText(lines[0], width / 2, stripY + stripHeight * 0.32, width - 10);
    ctx.fillText(lines[1], width / 2, stripY + stripHeight * 0.72, width - 10);
  } else {
    ctx.fillText(lines[0], width / 2, stripY + stripHeight * 0.5, width - 10);
  }
}

/**
 * Renders cropped/transformed image onto an offscreen canvas with white-background fill,
 * optional brightness/contrast adjustments, and optional name-date stamp.
 */
export function renderProcessedCanvas(options: CanvasProcessOptions): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(options.targetWidth));
  canvas.height = Math.max(1, Math.round(options.targetHeight));

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D context is not available in this browser.");
  }

  // Fill solid white background first (handles transparent PNGs or dragged edges)
  ctx.fillStyle = options.fillBackground ?? "#FFFFFF";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const crop =
    options.crop ??
    (options.transform
      ? computeCropRect(options.sourceWidth, options.sourceHeight, options.transform)
      : { sx: 0, sy: 0, sw: options.sourceWidth, sh: options.sourceHeight });

  const brightness = options.brightness ?? 100;
  const contrast = options.contrast ?? 100;
  ctx.save();
  if (brightness !== 100 || contrast !== 100) {
    ctx.filter = `brightness(${brightness}%) contrast(${contrast}%)`;
  }

  // Draw source region mapped onto target canvas, clamping destination proportions safely
  const scaleX = canvas.width / crop.sw;
  const scaleY = canvas.height / crop.sh;

  const srcX = Math.max(0, crop.sx);
  const srcY = Math.max(0, crop.sy);
  const srcRight = Math.min(options.sourceWidth, crop.sx + crop.sw);
  const srcBottom = Math.min(options.sourceHeight, crop.sy + crop.sh);
  const clippedW = srcRight - srcX;
  const clippedH = srcBottom - srcY;

  if (clippedW > 0 && clippedH > 0) {
    const destX = (srcX - crop.sx) * scaleX;
    const destY = (srcY - crop.sy) * scaleY;
    const destW = clippedW * scaleX;
    const destH = clippedH * scaleY;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(options.source, srcX, srcY, clippedW, clippedH, destX, destY, destW, destH);
  }
  ctx.restore();

  if (typeof options.whitenThreshold === "number" && options.whitenThreshold > 0) {
    applyWhitenThreshold(ctx, canvas.width, canvas.height, options.whitenThreshold);
  }

  if (options.nameDateStamp) {
    drawNameDateStrip(ctx, canvas.width, canvas.height, options.nameDateStamp);
  }

  return canvas;
}

function canvasToBlob(canvas: HTMLCanvasElement, format: string, quality?: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Failed to encode image from canvas."));
          return;
        }
        resolve(blob);
      },
      format,
      quality
    );
  });
}

function downscaleCanvas(source: HTMLCanvasElement, scale: number): HTMLCanvasElement {
  const next = document.createElement("canvas");
  next.width = Math.max(32, Math.round(source.width * scale));
  next.height = Math.max(32, Math.round(source.height * scale));
  const ctx = next.getContext("2d");
  if (!ctx) return source;
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, next.width, next.height);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, 0, 0, next.width, next.height);
  return next;
}

/**
 * Inserts standard ISO/IEC 10918-1 JPEG COM (0xFF 0xFE) comment segment(s) after SOI (0xFF 0xD8)
 * when a small exact-pixel JPEG (like a 140x60 signature) compresses below minBytes even at max quality.
 * Preserves 100% valid JPEG decoding and visual pixels without changing dimensions.
 */
async function padJpegToTargetBytes(blob: Blob, desiredBytes: number): Promise<Blob> {
  if (blob.size >= desiredBytes) return blob;
  const original = new Uint8Array(await blob.arrayBuffer());
  if (original.length < 4 || original[0] !== 0xff || original[1] !== 0xd8) {
    return blob;
  }

  let remaining = desiredBytes - original.length;
  const segments: Uint8Array[] = [];

  while (remaining >= 4) {
    // COM segment = FF FE (2) + length (2) + payload (N); length field = N + 2 <= 65535
    const payloadLen = Math.min(65533, remaining - 4);
    const segmentLen = payloadLen + 2;
    const seg = new Uint8Array(4 + payloadLen);
    seg[0] = 0xff;
    seg[1] = 0xfe;
    seg[2] = (segmentLen >> 8) & 0xff;
    seg[3] = segmentLen & 0xff;
    seg.fill(0x20, 4); // ASCII space padding inside standard COM metadata segment
    segments.push(seg);
    remaining -= seg.length;
  }

  const totalExtra = segments.reduce((sum, s) => sum + s.length, 0);
  const out = new Uint8Array(original.length + totalExtra);
  out[0] = original[0];
  out[1] = original[1];

  let offset = 2;
  for (const seg of segments) {
    out.set(seg, offset);
    offset += seg.length;
  }
  out.set(original.subarray(2), offset);

  return new Blob([out.buffer], { type: "image/jpeg" });
}

/**
 * Binary-searches JPEG quality to bring image size to the target KB (or [minKb, maxKb] range).
 * Runs 100% locally inside the browser.
 */
export async function compressCanvasToTargetKb(
  canvas: HTMLCanvasElement,
  options: CompressOptions
): Promise<CompressedImageResult> {
  const format = options.format ?? "image/jpeg";
  const maxKb = options.maxKb ?? options.targetKb;
  const minKb = options.minKb ?? 0;
  const targetBytes = Math.round(options.targetKb * 1024);
  const maxBytes = Math.round(maxKb * 1024);
  const minBytes = Math.round(minKb * 1024);
  const maxIterations = options.maxIterations ?? 14;

  if (format === "image/png") {
    const blob = await canvasToBlob(canvas, "image/png");
    const sizeKb = Number((blob.size / 1024).toFixed(2));
    return {
      blob,
      sizeBytes: blob.size,
      sizeKb,
      width: canvas.width,
      height: canvas.height,
      quality: 1,
      withinRange: blob.size <= maxBytes && blob.size >= minBytes,
      format,
    };
  }

  let workingCanvas = canvas;
  const minQuality = 0.05;
  const maxQuality = 0.98;

  const runSearch = async (targetCanvas: HTMLCanvasElement) => {
    const highBlob = await canvasToBlob(targetCanvas, "image/jpeg", maxQuality);
    if (highBlob.size <= targetBytes && highBlob.size <= maxBytes) {
      return { blob: highBlob, quality: maxQuality };
    }

    const lowBlob = await canvasToBlob(targetCanvas, "image/jpeg", minQuality);
    if (lowBlob.size > maxBytes) {
      return { blob: lowBlob, quality: minQuality };
    }

    let low = minQuality;
    let high = maxQuality;
    let bestBlob = lowBlob;
    let bestQuality = minQuality;

    for (let i = 0; i < maxIterations; i++) {
      const mid = (low + high) / 2;
      const candidate = await canvasToBlob(targetCanvas, "image/jpeg", mid);

      if (candidate.size <= targetBytes && candidate.size <= maxBytes) {
        bestBlob = candidate;
        bestQuality = mid;
        low = mid;
      } else {
        high = mid;
      }
    }

    // If targetKb < maxKb and bestBlob ended up below minBytes, find highest quality <= maxBytes
    if (bestBlob.size < minBytes && maxBytes > targetBytes) {
      let rangeLow = bestQuality;
      let rangeHigh = maxQuality;
      for (let i = 0; i < 8; i++) {
        const mid = (rangeLow + rangeHigh) / 2;
        const candidate = await canvasToBlob(targetCanvas, "image/jpeg", mid);
        if (candidate.size <= maxBytes) {
          bestBlob = candidate;
          bestQuality = mid;
          rangeLow = mid;
        } else {
          rangeHigh = mid;
        }
      }
    }

    return { blob: bestBlob, quality: Number(bestQuality.toFixed(3)) };
  };

  let result = await runSearch(workingCanvas);

  // Optional downscale fallback when caller prioritizes KB limit over exact pixel dimensions
  if (options.allowDownscaleOnOverflow && result.blob.size > maxBytes) {
    for (
      let step = 0;
      step < 14 &&
      result.blob.size > maxBytes &&
      Math.min(workingCanvas.width, workingCanvas.height) > 64;
      step++
    ) {
      workingCanvas = downscaleCanvas(workingCanvas, 0.78);
      result = await runSearch(workingCanvas);
    }
  }

  // If fixed-pixel image is smaller than portal minimum KB even at max quality, pad via valid JPEG COM segment
  if (minBytes > 0 && result.blob.size < minBytes) {
    const desiredBytes = Math.min(maxBytes, Math.max(minBytes + 512, targetBytes));
    const paddedBlob = await padJpegToTargetBytes(result.blob, desiredBytes);
    result = { ...result, blob: paddedBlob };
  }

  const sizeKb = Number((result.blob.size / 1024).toFixed(2));
  const withinRange = result.blob.size <= maxBytes && result.blob.size >= minBytes;

  return {
    blob: result.blob,
    sizeBytes: result.blob.size,
    sizeKb,
    width: workingCanvas.width,
    height: workingCanvas.height,
    quality: result.quality,
    withinRange,
    format: "image/jpeg",
  };
}

/**
 * Builds a 4x6 inch (1800x1200 px at 300 DPI) landscape print sheet containing 8 passport photos (4x2 grid)
 * with light-grey cut borders. Runs 100% client-side.
 */
export async function createPrintSheet4x6(
  photoCanvas: HTMLCanvasElement,
  options: { cols?: number; rows?: number; sheetWidthPx?: number; sheetHeightPx?: number } = {}
): Promise<Blob> {
  const cols = options.cols ?? 4;
  const rows = options.rows ?? 2;
  const sheetW = options.sheetWidthPx ?? 1800; // 6 inches * 300 DPI
  const sheetH = options.sheetHeightPx ?? 1200; // 4 inches * 300 DPI

  const sheet = document.createElement("canvas");
  sheet.width = sheetW;
  sheet.height = sheetH;
  const ctx = sheet.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D context is not available.");
  }

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, sheetW, sheetH);

  // Preserve exact photo aspect; fit cleanly inside 4x2 grid with comfortable cut margins
  const maxCellW = Math.floor((sheetW - 80) / cols);
  const maxCellH = Math.floor((sheetH - 80) / rows);
  const scale = Math.min(1, maxCellW / photoCanvas.width, maxCellH / photoCanvas.height);
  const drawW = Math.round(photoCanvas.width * scale);
  const drawH = Math.round(photoCanvas.height * scale);

  const gapX = Math.floor((sheetW - drawW * cols) / (cols + 1));
  const gapY = Math.floor((sheetH - drawH * rows) / (rows + 1));

  ctx.strokeStyle = "#CBD5E1";
  ctx.lineWidth = 2;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = gapX + c * (drawW + gapX);
      const y = gapY + r * (drawH + gapY);
      ctx.drawImage(photoCanvas, x, y, drawW, drawH);
      ctx.strokeRect(x, y, drawW, drawH);
    }
  }

  return canvasToBlob(sheet, "image/jpeg", 0.95);
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
