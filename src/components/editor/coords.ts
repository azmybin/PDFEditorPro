export function fabricToPdfY(
  fabricY: number,
  objectHeight: number,
  pageHeight: number,
  scale: number = 1 // Scale factor used in the editor
) {
  // Convert from scaled fabric coordinates back to original PDF coordinates
  const originalY = fabricY / scale;
  const originalHeight = objectHeight / scale;
  return pageHeight - originalY - originalHeight;
}

export function fabricToPdfX(
  fabricX: number,
  scale: number = 1 // Scale factor used in the editor
) {
  // Convert from scaled fabric coordinates back to original PDF coordinates
  return fabricX / scale;
}
