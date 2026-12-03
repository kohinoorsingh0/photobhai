export interface PdfImagePage {
  dataUrl: string;
  width: number;
  height: number;
  format?: "JPEG" | "PNG";
}

export interface ImagesToPdfOptions {
  pageSize?: "a4" | "fit";
  marginMm?: number;
}

export interface PdfMetadataInfo {
  pageCount: number;
  sizeBytes: number;
}

export interface CompressedPdfResult {
  bytes: Uint8Array;
  blob: Blob;
  sizeBytes: number;
  sizeKb: number;
  pageCount: number;
}

/**
 * Lazy-loads jsPDF only when called and merges images into a client-side PDF.
 */
export async function imagesToPdf(
  images: PdfImagePage[],
  options: ImagesToPdfOptions = {}
): Promise<Blob> {
  if (images.length === 0) {
    throw new Error("Select at least one image to create a PDF.");
  }

  const { jsPDF } = await import("jspdf");
  const pageSize = options.pageSize ?? "a4";
  const margin = options.marginMm ?? 8;

  const first = images[0];
  const initialOrientation = first.width > first.height ? "landscape" : "portrait";

  const doc =
    pageSize === "fit"
      ? new jsPDF({
          orientation: initialOrientation,
          unit: "px",
          format: [first.width, first.height],
        })
      : new jsPDF({
          orientation: initialOrientation,
          unit: "mm",
          format: "a4",
        });

  images.forEach((img, index) => {
    const orientation = img.width > img.height ? "landscape" : "portrait";
    const fmt = img.format ?? "JPEG";

    if (index > 0) {
      if (pageSize === "fit") {
        doc.addPage([img.width, img.height], orientation);
      } else {
        doc.addPage("a4", orientation);
      }
    }

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    if (pageSize === "fit") {
      doc.addImage(img.dataUrl, fmt, 0, 0, pageWidth, pageHeight);
      return;
    }

    const maxW = Math.max(10, pageWidth - margin * 2);
    const maxH = Math.max(10, pageHeight - margin * 2);
    const ratio = Math.min(maxW / img.width, maxH / img.height);
    const drawW = img.width * ratio;
    const drawH = img.height * ratio;
    const x = (pageWidth - drawW) / 2;
    const y = (pageHeight - drawH) / 2;

    doc.addImage(img.dataUrl, fmt, x, y, drawW, drawH);
  });

  return doc.output("blob");
}

/**
 * Lazy-loads pdf-lib to inspect PDF page count and size client-side.
 */
export async function inspectPdf(fileBytes: ArrayBuffer): Promise<PdfMetadataInfo> {
  const { PDFDocument } = await import("pdf-lib");
  const doc = await PDFDocument.load(fileBytes, { ignoreEncryption: true });
  return {
    pageCount: doc.getPageCount(),
    sizeBytes: fileBytes.byteLength,
  };
}

/**
 * Lazy-loads pdf-lib to rebuild and compact PDF object streams inside the browser.
 */
export async function compressPdfBytes(
  fileBytes: ArrayBuffer,
  options: { useObjectStreams?: boolean } = {}
): Promise<CompressedPdfResult> {
  const { PDFDocument } = await import("pdf-lib");
  const sourceDoc = await PDFDocument.load(fileBytes, { ignoreEncryption: true });
  const targetDoc = await PDFDocument.create();

  const pageIndices = sourceDoc.getPageIndices();
  const copiedPages = await targetDoc.copyPages(sourceDoc, pageIndices);
  copiedPages.forEach((page) => targetDoc.addPage(page));

  const bytes = await targetDoc.save({
    useObjectStreams: options.useObjectStreams ?? true,
    addDefaultPage: false,
  });

  const bufferCopy = new Uint8Array(bytes).buffer;
  const blob = new Blob([bufferCopy], { type: "application/pdf" });

  return {
    bytes,
    blob,
    sizeBytes: blob.size,
    sizeKb: Number((blob.size / 1024).toFixed(2)),
    pageCount: targetDoc.getPageCount(),
  };
}
