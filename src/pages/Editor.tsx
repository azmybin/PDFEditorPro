import { useEffect, useRef, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { Canvas as FabricCanvas, IText, Rect, Circle, Line, FabricImage, Group, Triangle } from "fabric";
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";
import type { PDFDocumentProxy, TextItem, TextMarkedContent } from "pdfjs-dist/types/src/display/api";
import { exportHybridPdf } from "@/components/editor/pdfExport";
import { toast } from "sonner";
import { EditorToolbar } from "@/components/editor/EditorToolbar";
import { PropertiesPanel } from "@/components/editor/PropertiesPanel";
import { SignatureDialog } from "@/components/editor/SignatureDialog";
import { ThankYouDialog } from "@/components/editor/ThankYouDialog";
import type { ToolType } from "@/types/editor";
import type { FabricObject } from "fabric";
import { Loader2 } from "lucide-react";

GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`;  //This is the version that actually works

interface TextHitBox {
  text: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontName: string;
  fontSize: number;
}

const Editor = () => {
  const { t } = useTranslation();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pdfCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fabricCanvas, setFabricCanvas] = useState<FabricCanvas | null>(null);
  const [activeTool, setActiveTool] = useState<ToolType>('select');
  const [zoom, setZoom] = useState(1);
  const [showProperties, setShowProperties] = useState(true);
  const [selectedObject, setSelectedObject] = useState<FabricObject | null>(null);
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [showSignatureDialog, setShowSignatureDialog] = useState(false);
  const [showThankYouDialog, setShowThankYouDialog] = useState(false);
  const [textHitBoxes, setTextHitBoxes] = useState<TextHitBox[]>([]);
  const [pdfScale, setPdfScale] = useState(3);
  const [isLoading, setIsLoading] = useState(true);

  // Configurable text grouping thresholds
  const [lineThreshold, setLineThreshold] = useState(5);
  const [spaceThreshold, setSpaceThreshold] = useState(10);

  // Shape drawing refs
  const isDrawingRef = useRef(false);
  const startPointRef = useRef({ x: 0, y: 0 });
  const currentShapeRef = useRef<FabricObject | null>(null);

  // Load PDF - only first page for single-page editor
  useEffect(() => {
    const pdfData = localStorage.getItem("pdfFile");
    if (!pdfData) {
      toast.error("No PDF file loaded. Please open a PDF from the dashboard.");
      setIsLoading(false);
      return;
    }

    const loadPDF = async () => {
      try {
        const base64 = pdfData.split(",")[1];
        const binaryString = atob(base64);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }

        const pdf = await getDocument({ data: bytes }).promise;
        setPdfDoc(pdf);

        toast.success("PDF loaded successfully");
      } catch (error) {
        console.error("Failed to load PDF:", error);
        toast.error("Failed to load PDF");
      } finally {
        setIsLoading(false);
      }
    };

    loadPDF();
  }, []);

  // Initialize Fabric canvas
  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const canvas = new FabricCanvas(canvasRef.current, {
      width: containerRef.current.clientWidth,
      height: containerRef.current.clientHeight,
      backgroundColor: "#525659",
      selection: true,
    });

    setFabricCanvas(canvas);

    // Selection events
    canvas.on("selection:created", (e) => setSelectedObject(e.selected?.[0] || null));
    canvas.on("selection:updated", (e) => setSelectedObject(e.selected?.[0] || null));
    canvas.on("selection:cleared", () => setSelectedObject(null));

    return () => {
      // Clean up canvas and objects
      canvas.getObjects().forEach((obj) => canvas.remove(obj));
      canvas.dispose();
    };
  }, []);

  // Render PDF page and extract text positions - only first page
  useEffect(() => {
    if (!pdfDoc || !fabricCanvas) return;

    const renderPage = async () => {
      const page = await pdfDoc.getPage(1); // Always render first page
      const scale = pdfScale;
      const viewport = page.getViewport({ scale });

      const canvas = document.createElement("canvas");
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      const ctx = canvas.getContext("2d")!;

      await page.render({ canvasContext: ctx, viewport }).promise;

      // Store the PDF canvas for pixel sampling
      pdfCanvasRef.current = canvas;

      const imgUrl = canvas.toDataURL();
      const img = await FabricImage.fromURL(imgUrl);

      fabricCanvas.setWidth(viewport.width);
      fabricCanvas.setHeight(viewport.height);
      fabricCanvas.backgroundImage = img;

      // Extract text content with positions for Edit Text tool
      const textContent = await page.getTextContent();
      const hitBoxes: TextHitBox[] = [];

      // Group text items by line (same y position within threshold)
      const lineGroups: Map<number, Array<{item: TextItem, x: number, y: number, width: number, height: number}>> = new Map();

      for (const item of textContent.items) {
        if ('str' in item && item.str.trim()) {
          const textItem = item as TextItem;
          const tx = textItem.transform;
          const x = tx[4] * scale;
          const y = viewport.height - (tx[5] * scale);
          const width = textItem.width * scale;
          const height = textItem.height * scale;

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
                const fontSize = currentGroup[0].item.height * scale;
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
          const fontSize = currentGroup[0].item.height * scale;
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

      setTextHitBoxes(hitBoxes);
      fabricCanvas.renderAll();
    };

    renderPage();
  }, [pdfDoc, fabricCanvas, pdfScale, lineThreshold, spaceThreshold]);

  // Sample pixel color from PDF canvas at a given position
  const samplePixelColor = (x: number, y: number): string => {
    if (!pdfCanvasRef.current) return '#ffffff';

    const ctx = pdfCanvasRef.current.getContext("2d");
    if (!ctx) return '#ffffff';

    try {
      // Sample a small area around the point to get average color
      const imageData = ctx.getImageData(Math.floor(x), Math.floor(y), 1, 1);
      const [r, g, b] = imageData.data;
      return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
    } catch {
      return '#ffffff';
    }
  };

  // Handle tool change
  const handleToolChange = useCallback((tool: ToolType) => {
    if (tool === 'signature') {
      setShowSignatureDialog(true);
      return;
    }
    setActiveTool(tool);
    if (fabricCanvas) {
      fabricCanvas.isDrawingMode = false;
      fabricCanvas.selection = tool === 'select';
    }
  }, [fabricCanvas]);

  // Create arrow shape with arrowhead
  const createArrow = (x1: number, y1: number, x2: number, y2: number) => {
    const headLength = 15;
    const angle = Math.atan2(y2 - y1, x2 - x1);

    // Main line
    const line = new Line([x1, y1, x2, y2], {
      stroke: '#000000',
      strokeWidth: 2,
      selectable: false,
      evented: false,
    });

    // Arrowhead
    const arrowHead = new Triangle({
      left: x2,
      top: y2,
      width: headLength,
      height: headLength,
      fill: '#000000',
      angle: (angle * 180 / Math.PI) + 90,
      originX: 'center',
      originY: 'center',
      selectable: false,
      evented: false,
    });

    // Group them together
    const group = new Group([line, arrowHead], {
      selectable: true,
      evented: true,
    });

    return group;
  };

  // Snap angle to nearest 45 degrees
  const snapAngle = (x1: number, y1: number, x2: number, y2: number, snap: boolean): { x: number, y: number } => {
    if (!snap) return { x: x2, y: y2 };

    const dx = x2 - x1;
    const dy = y2 - y1;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < 5) return { x: x2, y: y2 };

    const angle = Math.atan2(dy, dx);
    const snapAngle = Math.round(angle / (Math.PI / 4)) * (Math.PI / 4);

    return {
      x: x1 + distance * Math.cos(snapAngle),
      y: y1 + distance * Math.sin(snapAngle)
    };
  };

  // Canvas click handler for tools
  useEffect(() => {
    if (!fabricCanvas) return;

    const handleMouseDown = (opt: any) => {
      const pointer = fabricCanvas.getPointer(opt.e);

      // Edit Text Tool - detect and convert PDF text
      if (activeTool === 'editText') {
        const clickX = pointer.x;
        const clickY = pointer.y;

        // Find if we clicked on a text hit box
        for (const hitBox of textHitBoxes) {
          if (
            clickX >= hitBox.x &&
            clickX <= hitBox.x + hitBox.width &&
            clickY >= hitBox.y &&
            clickY <= hitBox.y + hitBox.height
          ) {
            // Sample actual pixel color from PDF at the hitbox location
            const bgColor = samplePixelColor(
              hitBox.x + hitBox.width / 2,
              hitBox.y + hitBox.height / 2
            );


            // Create background rectangle to cover original text
            const bgRect = new Rect({
              left: hitBox.x - 2,
              top: hitBox.y - 2,
              width: hitBox.width + 4,
              height: hitBox.height + 4,

              // ✅ PURE FILL ONLY
              fill: bgColor,
              stroke: undefined,
              strokeWidth: 0,
              opacity: 1,

              selectable: false,
              evented: false,
              hasBorders: false,
              hasControls: false,
              hoverCursor: "default",

              // 🔑 IMPORTANT
              excludeFromExport: false,
            });



            // Create editable text at exact position (no backgroundColor on text)
            const text = new IText(hitBox.text, {
              left: hitBox.x,
              top: hitBox.y,
              fontSize: hitBox.fontSize || 16,
              fontFamily: 'Arial',
              fill: '#000000',
              lockMovementX: true,
              lockMovementY: true,
              lockScalingX: true,
              lockScalingY: true,
              lockRotation: true,
              hasControls: false,
              editable: true,
            });

            // Store reference to bgRect on the text object for Properties Panel
            (text as any).overlayRect = bgRect;
            (text as any).overlayColor = bgColor;

            fabricCanvas.add(bgRect);
            fabricCanvas.add(text);

            fabricCanvas.setActiveObject(text);
            text.enterEditing();
            text.selectAll();

            setActiveTool('select');
            toast.success("Text converted to editable. Edit and press Escape when done.");
            return;
          }
        }

        toast.info("No text detected at this position. Click directly on PDF text.");
        return;
      }

      // Text Tool - create new text
      if (activeTool === 'text') {
        const text = new IText('Type here', {
          left: pointer.x,
          top: pointer.y,
          fontSize: 16,
          fontFamily: 'Arial',
          fill: '#000000',
        });
        fabricCanvas.add(text);
        fabricCanvas.setActiveObject(text);
        text.enterEditing();
        setActiveTool('select');
        return;
      }

      // Shape tools - start drawing
      if (['rectangle', 'line'].includes(activeTool)) {
        isDrawingRef.current = true;
        startPointRef.current = { x: pointer.x, y: pointer.y };
        fabricCanvas.selection = false;

        if (activeTool === 'rectangle') {
          const rect = new Rect({
            left: pointer.x,
            top: pointer.y,
            width: 0,
            height: 0,
            fill: 'transparent',
            stroke: '#000000',
            strokeWidth: 2,
            selectable: false,
          });
          fabricCanvas.add(rect);
          currentShapeRef.current = rect;
        } else if (activeTool === 'line') {
          const line = new Line([pointer.x, pointer.y, pointer.x, pointer.y], {
            stroke: '#000000',
            strokeWidth: 2,
            selectable: false,
          });
          fabricCanvas.add(line);
          currentShapeRef.current = line;
        }
      }
    };

    const handleMouseMove = (opt: any) => {
      if (!isDrawingRef.current || !currentShapeRef.current) return;

      const pointer = fabricCanvas.getPointer(opt.e);
      const startX = startPointRef.current.x;
      const startY = startPointRef.current.y;

      // Check if Shift is held (disable snapping)
      const shiftHeld = opt.e.shiftKey;

      if (activeTool === 'rectangle' && currentShapeRef.current) {
        const rect = currentShapeRef.current as Rect;
        const width = pointer.x - startX;
        const height = pointer.y - startY;

        rect.set({
          left: width > 0 ? startX : pointer.x,
          top: height > 0 ? startY : pointer.y,
          width: Math.abs(width),
          height: Math.abs(height),
        });
      } else if (activeTool === 'line' && currentShapeRef.current) {
        const line = currentShapeRef.current as Line;
        // Snap to 45-degree angles unless Shift is held
        const snapped = snapAngle(startX, startY, pointer.x, pointer.y, !shiftHeld);
        line.set({
          x2: snapped.x,
          y2: snapped.y,
        });
      }

      fabricCanvas.renderAll();
    };

    const handleMouseUp = (opt: any) => {
      if (!isDrawingRef.current) return;

      isDrawingRef.current = false;
      const pointer = fabricCanvas.getPointer(opt.e);

      if (currentShapeRef.current) {
        currentShapeRef.current.set({ selectable: true });
        fabricCanvas.setActiveObject(currentShapeRef.current);
      }

      currentShapeRef.current = null;
      fabricCanvas.selection = true;
      setActiveTool('select');
      fabricCanvas.renderAll();
    };

    fabricCanvas.on("mouse:down", handleMouseDown);
    fabricCanvas.on("mouse:move", handleMouseMove);
    fabricCanvas.on("mouse:up", handleMouseUp);

    return () => {
      fabricCanvas.off("mouse:down", handleMouseDown);
      fabricCanvas.off("mouse:move", handleMouseMove);
      fabricCanvas.off("mouse:up", handleMouseUp);
    };
  }, [fabricCanvas, activeTool, textHitBoxes]);

  // Zoom handler
  useEffect(() => {
    if (!fabricCanvas) return;

    const handleWheel = (opt: any) => {
      opt.e.preventDefault();
      const delta = opt.e.deltaY;
      let newZoom = fabricCanvas.getZoom() * (delta > 0 ? 0.9 : 1.1);
      newZoom = Math.min(Math.max(0.25, newZoom), 4);

      const pointer = fabricCanvas.getPointer(opt.e);
      fabricCanvas.zoomToPoint(pointer, newZoom);
      setZoom(newZoom);
    };

    fabricCanvas.on("mouse:wheel", handleWheel);
    return () => fabricCanvas.off("mouse:wheel", handleWheel);
  }, [fabricCanvas]);

  const handleZoomChange = (newZoom: number) => {
    if (!fabricCanvas) return;
    fabricCanvas.setZoom(newZoom);
    setZoom(newZoom);
  };

  const handleFinishEdit = () => {
    if (!fabricCanvas) return;
    fabricCanvas.setViewportTransform([1, 0, 0, 1, 0, 0]);
    setZoom(1);
  };

  const handleDownload = async () => {
    if (!fabricCanvas) return;

    toast.info(t("editor.messages.generatingPdf"));

    const originalPdf = localStorage.getItem("pdfFile");
    if (!originalPdf) {
      toast.error("Original PDF not found");
      return;
    }

    const fileName =
      localStorage.getItem("pdfFileName") || "edited-document.pdf";

    await exportHybridPdf(
      fabricCanvas,
      originalPdf,
      fileName.replace(".pdf", "-edited.pdf")
    );

    toast.success(t("editor.messages.downloadSuccess"));
    setShowThankYouDialog(true);
  };


  const handleSignatureAdd = async (signatureData: string) => {
    if (!fabricCanvas) return;

    const img = await FabricImage.fromURL(signatureData);

    img.scaleToWidth(150); // keep UI exactly the same

    img.set({
      left: 100,
      top: 100,
      selectable: true,
      evented: true,

      // 🔑 ADD THESE (export-only metadata)
      data: {
        isSignature: true,
        editScale: pdfScale
      }
    });

    fabricCanvas.add(img);
    fabricCanvas.setActiveObject(img);
    setShowSignatureDialog(false);
    setActiveTool('select');
  };


  const handlePropertyChange = useCallback(() => {
    if (fabricCanvas) {
      fabricCanvas.renderAll();
    }
  }, [fabricCanvas]);

  return (
    <div className="h-screen flex flex-col bg-editor-bg">
      <EditorToolbar
        activeTool={activeTool}
        onToolChange={handleToolChange}
        zoom={zoom}
        onZoomChange={handleZoomChange}
        showProperties={showProperties}
        onToggleProperties={() => setShowProperties(!showProperties)}
        onFinishEdit={handleFinishEdit}
        onDownload={handleDownload}
      />

      <div className="flex-1 flex overflow-hidden">
        <div ref={containerRef} className="flex-1 overflow-hidden relative bg-canvas-bg">
          <canvas ref={canvasRef} className="absolute inset-0" />
        </div>

        {showProperties && (
          <PropertiesPanel
            canvas={fabricCanvas}
            selectedObject={selectedObject}
            onPropertyChange={handlePropertyChange}
            activeTool={activeTool}
            lineThreshold={lineThreshold}
            spaceThreshold={spaceThreshold}
            onLineThresholdChange={setLineThreshold}
            onSpaceThresholdChange={setSpaceThreshold}
          />
        )}
      </div>

      <SignatureDialog
        open={showSignatureDialog}
        onClose={() => setShowSignatureDialog(false)}
        onAdd={handleSignatureAdd}
      />

      <ThankYouDialog
        open={showThankYouDialog}
        onClose={() => setShowThankYouDialog(false)}
      />
    </div>
  );
};

export default Editor;