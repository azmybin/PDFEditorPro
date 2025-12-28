// src/components/editor/pdfExport.ts
import { PDFDocument } from "pdf-lib";
import {
  drawText,
  drawRect,
  drawLine,
  drawImage,
  drawGroup
} from "./fabricToPdf";

export async function exportHybridPdf(
  fabricCanvas: any,
  originalPdfBase64: string,
  outputName: string
) {
  const raw = originalPdfBase64.split(",")[1];
  const bytes = Uint8Array.from(atob(raw), c => c.charCodeAt(0));

  const pdfDoc = await PDFDocument.load(bytes);
  const page = pdfDoc.getPage(0);
  const pageHeight = page.getHeight();

  // IMPORTANT: must match Editor.tsx pdfScale
  const scale = 3;

  const objects = fabricCanvas
    .getObjects()
    .filter((o: any) => o !== fabricCanvas.backgroundImage);

  for (const obj of objects) {
    switch (obj.type) {
      case "i-text":
        await drawText(pdfDoc, page, obj, pageHeight, scale);
        break;
      case "rect":
        drawRect(page, obj, pageHeight, scale);
        break;
      case "line":
        drawLine(page, obj, pageHeight, scale);
        break;
      case "group":
        await drawGroup(pdfDoc, page, obj, pageHeight, scale);
        break;
      case "image":
        await drawImage(pdfDoc, page, obj, pageHeight, scale);
        break;
    }
  }

  const finalBytes = await pdfDoc.save();

  // ✅ FORCE a real ArrayBuffer (no SharedArrayBuffer union)
  const buffer = new ArrayBuffer(finalBytes.length);
  new Uint8Array(buffer).set(finalBytes);

  const blob = new Blob([buffer], { type: "application/pdf" });

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = outputName;
  a.click();
  URL.revokeObjectURL(url);

}
