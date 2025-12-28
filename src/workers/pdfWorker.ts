// src/workers/pdfWorker.ts
// This worker handles heavy PDF processing operations in the background

// Listen for messages from the main thread
self.onmessage = function(e) {
  const { type, data } = e.data;

  switch (type) {
    case 'PROCESS_PDF_TEXT':
      processPdfText(data);
      break;
    case 'RESIZE_IMAGE':
      resizeImage(data);
      break;
    default:
      console.warn('Unknown message type:', type);
  }
};

function processPdfText(data: any) {
  try {
    const { textContent, viewport, lineThreshold, spaceThreshold } = data;
    const hitBoxes: any[] = [];
    
    // Group text items by line (same y position within threshold)
    const lineGroups: Map<number, Array<{item: any, x: number, y: number, width: number, height: number}>> = new Map();

    for (const item of textContent.items) {
      if ('str' in item && item.str.trim()) {
        const textItem = item;
        const tx = textItem.transform;
        const x = tx[4] * 1; // Using scale of 1 for worker processing
        const y = viewport.height - (tx[5] * 1);
        const width = textItem.width * 1;
        const height = textItem.height * 1;

        // Find existing line or create new one
        let foundLine = false;
        for (const [lineY] of lineGroups) {
          if (Math.abs(y - lineY) < lineThreshold) {
            lineGroups.get(lineY)!.push({ item: textItem, x, y, width, height });
            foundLine = true;
            break;
          }
        }
        if (!foundLine) {
          lineGroups.set(y, [{ item: textItem, x, y, width, height }]);
        }
      }
    }

    // Process each line group
    for (const [lineY, items] of lineGroups) {
      // Sort by x position
      items.sort((a, b) => a.x - b.x);

      // Group text segments with small gaps (same text block)
      let currentGroup: typeof items = [];

      for (let i = 0; i < items.length; i++) {
        if (currentGroup.length === 0) {
          currentGroup.push(items[i]);
        } else {
          const lastItem = currentGroup[currentGroup.length - 1];
          const gap = items[i].x - (lastItem.x + lastItem.width);

          if (gap > spaceThreshold) {
            // Finalize current group and start new one
            if (currentGroup.length > 0) {
              const groupText = currentGroup.map(g => g.item.str).join(' ');
              const groupX = currentGroup[0].x;
              const groupWidth = (currentGroup[currentGroup.length - 1].x + currentGroup[currentGroup.length - 1].width) - groupX;
              const groupHeight = Math.max(...currentGroup.map(g => g.height));
              const fontSize = currentGroup[0].item.height * 1;
              const fontName = currentGroup[0].item.fontName || 'sans-serif';

              hitBoxes.push({
                text: groupText,
                x: groupX,
                y: lineY - groupHeight,
                width: groupWidth,
                height: groupHeight,
                fontSize: fontSize,
                fontName: fontName
              });
            }
            currentGroup = [items[i]];
          } else {
            currentGroup.push(items[i]);
          }
        }
      }

      // Don't forget the last group
      if (currentGroup.length > 0) {
        const groupText = currentGroup.map(g => g.item.str).join(' ');
        const groupX = currentGroup[0].x;
        const groupWidth = (currentGroup[currentGroup.length - 1].x + currentGroup[currentGroup.length - 1].width) - groupX;
        const groupHeight = Math.max(...currentGroup.map(g => g.height));
        const fontSize = currentGroup[0].item.height * 1;
        const fontName = currentGroup[0].item.fontName || 'sans-serif';

        hitBoxes.push({
          text: groupText,
          x: groupX,
          y: lineY - groupHeight,
          width: groupWidth,
          height: groupHeight,
          fontSize: fontSize,
          fontName: fontName
        });
      }
    }

    // Send the result back to the main thread
    self.postMessage({
      type: 'TEXT_PROCESSED',
      data: hitBoxes
    });
  } catch (error) {
    self.postMessage({
      type: 'ERROR',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}

function resizeImage(data: any) {
  try {
    const { imageData, width, height, quality = 0.8 } = data;
    
    // Create a temporary canvas to resize the image
    const canvas = new OffscreenCanvas(width, height);
    const ctx = canvas.getContext('2d');
    
    if (!ctx) {
      throw new Error('Could not get canvas context');
    }
    
    // Create an image from the provided data
    const img = new Image();
    img.src = imageData;
    
    // Wait for the image to load
    img.onload = () => {
      // Draw the image to the canvas with the new dimensions
      ctx.drawImage(img, 0, 0, width, height);
      
      // Convert back to data URL with specified quality
      canvas.convertToBlob({ type: 'image/jpeg', quality }).then(blob => {
        const reader = new FileReader();
        reader.onload = () => {
          self.postMessage({
            type: 'IMAGE_RESIZED',
            data: reader.result
          });
        };
        reader.readAsDataURL(blob);
      });
    };
  } catch (error) {
    self.postMessage({
      type: 'ERROR',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}