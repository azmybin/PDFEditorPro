// src/components/editor/fabricToPdf.ts
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

/* =========================
   TEXT
========================= */

export async function drawText(
  pdfDoc: any,
  page: any,
  obj: any,
  pageHeight: number,
  scale: number
) {
  const x = obj.left / scale;
  const fontSize = obj.fontSize / scale;
  const y = pageHeight - (obj.top + obj.fontSize) / scale;
  // const y =
  //   pageHeight -
  //   (obj.top + obj.getScaledHeight()) / scale +
  //   fontSize;

  // Font mapping
  let fontName = StandardFonts.Helvetica;

  const family = (obj.fontFamily || "").toLowerCase();
  const isBold = obj.fontWeight === "bold";
  const isItalic = obj.fontStyle === "italic";

  if (family.includes("times")) {
    fontName = isBold
      ? isItalic
        ? StandardFonts.TimesRomanBoldItalic
        : StandardFonts.TimesRomanBold
      : isItalic
      ? StandardFonts.TimesRomanItalic
      : StandardFonts.TimesRoman;
  } else if (family.includes("courier")) {
    fontName = isBold
      ? isItalic
        ? StandardFonts.CourierBoldOblique
        : StandardFonts.CourierBold
      : isItalic
      ? StandardFonts.CourierOblique
      : StandardFonts.Courier;
  } else {
    fontName = isBold
      ? isItalic
        ? StandardFonts.HelveticaBoldOblique
        : StandardFonts.HelveticaBold
      : isItalic
      ? StandardFonts.HelveticaOblique
      : StandardFonts.Helvetica;
  }

  const font = await pdfDoc.embedFont(fontName);

  // Text color
  const hex = (obj.fill || "#000000").replace("#", "");
  const color = rgb(
    parseInt(hex.slice(0, 2), 16) / 255,
    parseInt(hex.slice(2, 4), 16) / 255,
    parseInt(hex.slice(4, 6), 16) / 255
  );

  page.drawText(obj.text, {
    x,
    y,
    size: fontSize,
    font,
    color,
    opacity: typeof obj.opacity === "number" ? obj.opacity : 1,
    lineHeight: (obj.lineHeight || 1.2) * fontSize,
    maxWidth: obj.width / scale,
  });

  // Underline (manual, PDF-safe)
  if (obj.underline) {
    const textWidth = font.widthOfTextAtSize(obj.text, fontSize);
    page.drawLine({
      start: { x, y: y - 2 },
      end: { x: x + textWidth, y: y - 2 },
      thickness: fontSize / 12,
      color,
      opacity: typeof obj.opacity === "number" ? obj.opacity : 1,
    });
  }
}

/* =========================
   RECTANGLE
========================= */

export function drawRect(
  page: any,
  obj: any,
  pageHeight: number,
  scale: number
) {
  const x = obj.left / scale;
  const y = pageHeight - (obj.top + obj.getScaledHeight()) / scale;
  const width = obj.getScaledWidth() / scale;
  const height = obj.getScaledHeight() / scale;

  // Fill
  let fillColor;
  if (obj.fill && obj.fill !== "transparent") {
    const c = obj.fill.replace("#", "");
    fillColor = rgb(
      parseInt(c.slice(0, 2), 16) / 255,
      parseInt(c.slice(2, 4), 16) / 255,
      parseInt(c.slice(4, 6), 16) / 255
    );
  }

  // Stroke
  let borderColor;
  if (obj.stroke && obj.strokeWidth > 0) {
    const c = obj.stroke.replace("#", "");
    borderColor = rgb(
      parseInt(c.slice(0, 2), 16) / 255,
      parseInt(c.slice(2, 4), 16) / 255,
      parseInt(c.slice(4, 6), 16) / 255
    );
  }

  page.drawRectangle({
    x,
    y,
    width,
    height,
    color: fillColor,
    borderColor,
    borderWidth: obj.strokeWidth ? obj.strokeWidth / scale : 0,
    opacity: typeof obj.opacity === "number" ? obj.opacity : 1,
  });
}

/* =========================
   LINE
========================= */
export function drawLine(
  page: any,
  obj: any,
  pageHeight: number,
  scale: number
) {
  page.drawLine({
    start: {
      x: obj.x1 / scale,
      y: pageHeight - obj.y1 / scale
    },
    end: {
      x: obj.x2 / scale,
      y: pageHeight - obj.y2 / scale
    },
    thickness: (obj.strokeWidth || 1) / scale,
    color: rgb(0, 0, 0)
  });
}

/* =========================
   GROUP
========================= */
export async function drawGroup(
  pdfDoc: PDFDocument,
  page: any,
  group: any,
  pageHeight: number,
  scale: number
) {
  for (const obj of group._objects) {
    const cloned = obj.clone();
    cloned.left += group.left;
    cloned.top += group.top;

    switch (cloned.type) {
      case "i-text":
        await drawText(pdfDoc, page, cloned, pageHeight, scale);
        break;
      case "rect":
        drawRect(page, cloned, pageHeight, scale);
        break;
      case "line":
        drawLine(page, cloned, pageHeight, scale);
        break;
      case "image":
        await drawImage(pdfDoc, page, cloned, pageHeight, scale);
        break;
    }
  }
}

/* =========================
   IMAGE (SIGNATURE FIX)
========================= */
export async function drawImage(
  pdfDoc: PDFDocument,
  page: any,
  obj: any,
  pageHeight: number,
  scale: number
) {
  const pngBytes = await fetch(
    obj.toDataURL({
      multiplier: obj.data?.editScale || 3, // 🔑 restore original resolution
      enableRetinaScaling: false
    })
  ).then(r => r.arrayBuffer());

  const image = await pdfDoc.embedPng(pngBytes);

  // ✅ SIGNATURE ONLY
  if (obj.data?.isSignature) {
    const editScale = obj.data.editScale || scale;

    const width = obj.getScaledWidth() / editScale;
    const height = obj.getScaledHeight() / editScale;

    const x = obj.left / editScale;
    const y = pageHeight - (obj.top / editScale) - height;

    page.drawImage(image, { x, y, width, height });
    return;
  }

  // ✅ DEFAULT IMAGE (unchanged)
  const x = obj.left / scale;
  const y = pageHeight - (obj.top + obj.getScaledHeight()) / scale;
  const width = obj.getScaledWidth() / scale;
  const height = obj.getScaledHeight() / scale;

  page.drawImage(image, { x, y, width, height });
}
