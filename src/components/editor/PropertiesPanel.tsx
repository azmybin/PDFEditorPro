import { useState, useEffect } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bold, Italic, Underline, Trash2, Settings2 } from "lucide-react";
import type { Canvas as FabricCanvas, FabricObject, IText, Rect } from "fabric";
import type { ToolType } from "@/types/editor";

interface PropertiesPanelProps {
  canvas: FabricCanvas | null;
  selectedObject: FabricObject | null;
  onPropertyChange?: () => void;
  activeTool?: ToolType;
  lineThreshold?: number;
  spaceThreshold?: number;
  onLineThresholdChange?: (value: number) => void;
  onSpaceThresholdChange?: (value: number) => void;
}

const fontFamilies = [
  'Arial',
  'Helvetica',
  'Times New Roman',
  'Georgia',
  'Verdana',
  'Courier New',
  'Impact',
  'Comic Sans MS',
];

const fontSizes = [8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 48, 64, 72];

export const PropertiesPanel = ({
  canvas,
  selectedObject,
  onPropertyChange,
  activeTool,
  lineThreshold = 5,
  spaceThreshold = 10,
  onLineThresholdChange,
  onSpaceThresholdChange
}: PropertiesPanelProps) => {
  const [opacity, setOpacity] = useState(100);
  const [fillColor, setFillColor] = useState('#000000');
  const [strokeColor, setStrokeColor] = useState('#000000');
  const [overlayColor, setOverlayColor] = useState('#ffffff');
  const [fontFamily, setFontFamily] = useState('Arial');
  const [fontSize, setFontSize] = useState(16);
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);

  // Shape dimensions
  const [posX, setPosX] = useState(0);
  const [posY, setPosY] = useState(0);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (selectedObject) {
      setOpacity((selectedObject.opacity || 1) * 100);

      // Position
      setPosX(Math.round(selectedObject.left || 0));
      setPosY(Math.round(selectedObject.top || 0));

      // Dimensions
      const scaledWidth = (selectedObject.width || 0) * (selectedObject.scaleX || 1);
      const scaledHeight = (selectedObject.height || 0) * (selectedObject.scaleY || 1);
      setWidth(Math.round(scaledWidth));
      setHeight(Math.round(scaledHeight));

      if ('fill' in selectedObject && typeof selectedObject.fill === 'string') {
        setFillColor(selectedObject.fill || '#000000');
      }

      if ('stroke' in selectedObject && typeof selectedObject.stroke === 'string') {
        setStrokeColor(selectedObject.stroke || '#000000');
      }

      if (selectedObject.type === 'i-text' || selectedObject.type === 'text') {
        const textObj = selectedObject as IText;
        setFontFamily(textObj.fontFamily || 'Arial');
        setFontSize(textObj.fontSize || 16);
        setIsBold(textObj.fontWeight === 'bold');
        setIsItalic(textObj.fontStyle === 'italic');
        setIsUnderline(textObj.underline || false);

        // Check for overlay rect color
        if ((textObj as any).overlayColor) {
          setOverlayColor((textObj as any).overlayColor);
        } else {
          setOverlayColor('#ffffff');
        }
      }
    }
  }, [selectedObject]);

  const updateProperty = (property: string, value: unknown) => {
    if (!canvas || !selectedObject) return;

    selectedObject.set(property as keyof FabricObject, value);
    canvas.renderAll();
    onPropertyChange?.();
  };

  const handleOpacityChange = (value: number[]) => {
    const newOpacity = value[0];
    setOpacity(newOpacity);
    updateProperty('opacity', newOpacity / 100);
  };

  const handleFillColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const color = e.target.value;
    setFillColor(color);
    updateProperty('fill', color);
  };

  const handleStrokeColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const color = e.target.value;
    setStrokeColor(color);
    updateProperty('stroke', color);
  };

  const handleOverlayColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const color = e.target.value;
    setOverlayColor(color);

    // Update the overlay rect if it exists
    if (selectedObject && (selectedObject as any).overlayRect) {
      const bgRect = (selectedObject as any).overlayRect as Rect;
      bgRect.set('fill', color);
      (selectedObject as any).overlayColor = color;
      canvas?.renderAll();
      onPropertyChange?.();
    }
  };

  const handleFontFamilyChange = (value: string) => {
    setFontFamily(value);
    updateProperty('fontFamily', value);
  };

  const handleFontSizeChange = (value: string) => {
    const size = parseInt(value);
    setFontSize(size);
    updateProperty('fontSize', size);
  };

  const toggleBold = () => {
    const newValue = !isBold;
    setIsBold(newValue);
    updateProperty('fontWeight', newValue ? 'bold' : 'normal');
  };

  const toggleItalic = () => {
    const newValue = !isItalic;
    setIsItalic(newValue);
    updateProperty('fontStyle', newValue ? 'italic' : 'normal');
  };

  const toggleUnderline = () => {
    const newValue = !isUnderline;
    setIsUnderline(newValue);
    updateProperty('underline', newValue);
  };

  const handlePosXChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 0;
    setPosX(value);
    updateProperty('left', value);
  };

  const handlePosYChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 0;
    setPosY(value);
    updateProperty('top', value);
  };

  const handleWidthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!selectedObject) return;
    const value = parseInt(e.target.value) || 0;
    setWidth(value);
    const currentWidth = selectedObject.width || 1;
    const newScaleX = value / currentWidth;
    updateProperty('scaleX', newScaleX);
  };

  const handleHeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!selectedObject) return;
    const value = parseInt(e.target.value) || 0;
    setHeight(value);
    const currentHeight = selectedObject.height || 1;
    const newScaleY = value / currentHeight;
    updateProperty('scaleY', newScaleY);
  };

  const handleDelete = () => {
    if (!canvas || !selectedObject) return;

    // Also remove the overlay rect if it exists
    if ((selectedObject as any).overlayRect) {
      canvas.remove((selectedObject as any).overlayRect);
    }

    canvas.remove(selectedObject);
    canvas.discardActiveObject();
    canvas.renderAll();
  };

  const isTextObject = selectedObject?.type === 'i-text' || selectedObject?.type === 'text';
  const isShapeObject = ['rect', 'line'].includes(selectedObject?.type || '');
  const hasOverlayRect = isTextObject && (selectedObject as any)?.overlayRect;
  const showTextDetectionSettings = (activeTool as string) === 'editText';

  if (!selectedObject && !showTextDetectionSettings) {
    return (
      <div className="w-64 bg-editor-sidebar border-l border-editor-border p-4 text-editor-text-muted overflow-y-auto scrollbar-editor">
        <h3 className="font-semibold text-editor-text mb-4">Properties</h3>
        <p className="text-sm">Select an object to view its properties</p>

        {/* Text Detection Settings when Edit Text tool is active */}
        {(activeTool as string) === 'editText' && (
          <>
            <Separator className="bg-editor-border my-4" />
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-3">
                <Settings2 className="h-4 w-4 text-editor-text" />
                <Label className="text-editor-text text-sm font-medium">Text Detection</Label>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-editor-text-muted text-xs">Line Threshold</Label>
                  <span className="text-editor-text-muted text-xs">{lineThreshold}px</span>
                </div>
                <Slider
                  value={[lineThreshold]}
                  onValueChange={(v) => onLineThresholdChange?.(v[0])}
                  min={1}
                  max={20}
                  step={1}
                  className="w-full"
                />
                <p className="text-xs text-editor-text-muted">Vertical distance to group text on same line</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-editor-text-muted text-xs">Space Threshold</Label>
                  <span className="text-editor-text-muted text-xs">{spaceThreshold}px</span>
                </div>
                <Slider
                  value={[spaceThreshold]}
                  onValueChange={(v) => onSpaceThresholdChange?.(v[0])}
                  min={1}
                  max={50}
                  step={1}
                  className="w-full"
                />
                <p className="text-xs text-editor-text-muted">Horizontal gap to separate text blocks</p>
              </div>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="w-64 bg-editor-sidebar border-l border-editor-border p-4 overflow-y-auto scrollbar-editor">
      <h3 className="font-semibold text-editor-text mb-4">Properties</h3>

      <div className="space-y-6">
        {/* Text Detection Settings when Edit Text tool is active */}
        {showTextDetectionSettings && (
          <>
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-3">
                <Settings2 className="h-4 w-4 text-editor-text" />
                <Label className="text-editor-text text-sm font-medium">Text Detection</Label>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-editor-text-muted text-xs">Line Threshold</Label>
                  <span className="text-editor-text-muted text-xs">{lineThreshold}px</span>
                </div>
                <Slider
                  value={[lineThreshold]}
                  onValueChange={(v) => onLineThresholdChange?.(v[0])}
                  min={1}
                  max={20}
                  step={1}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-editor-text-muted text-xs">Space Threshold</Label>
                  <span className="text-editor-text-muted text-xs">{spaceThreshold}px</span>
                </div>
                <Slider
                  value={[spaceThreshold]}
                  onValueChange={(v) => onSpaceThresholdChange?.(v[0])}
                  min={1}
                  max={50}
                  step={1}
                  className="w-full"
                />
              </div>
            </div>

            {selectedObject && <Separator className="bg-editor-border" />}
          </>
        )}

        {selectedObject && (
          <>
            {/* Position & Size for shapes */}
            {(isShapeObject || isTextObject) && (
              <>
                <div className="space-y-4">
                  <Label className="text-editor-text text-sm font-medium">Position</Label>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <Label className="text-editor-text-muted text-xs">X (px)</Label>
                      <Input
                        type="number"
                        value={posX}
                        onChange={handlePosXChange}
                        className="h-8 bg-editor-bg border-editor-border text-editor-text text-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-editor-text-muted text-xs">Y (px)</Label>
                      <Input
                        type="number"
                        value={posY}
                        onChange={handlePosYChange}
                        className="h-8 bg-editor-bg border-editor-border text-editor-text text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <Label className="text-editor-text text-sm font-medium">Size</Label>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <Label className="text-editor-text-muted text-xs">Width (px)</Label>
                      <Input
                        type="number"
                        value={width}
                        onChange={handleWidthChange}
                        className="h-8 bg-editor-bg border-editor-border text-editor-text text-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-editor-text-muted text-xs">Height (px)</Label>
                      <Input
                        type="number"
                        value={height}
                        onChange={handleHeightChange}
                        className="h-8 bg-editor-bg border-editor-border text-editor-text text-sm"
                      />
                    </div>
                  </div>
                </div>

                <Separator className="bg-editor-border" />
              </>
            )}

            {/* Opacity */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-editor-text text-sm">Opacity</Label>
                <span className="text-editor-text-muted text-xs">{Math.round(opacity)}%</span>
              </div>
              <Slider
                value={[opacity]}
                onValueChange={handleOpacityChange}
                min={0}
                max={100}
                step={1}
                className="w-full"
              />
            </div>

            <Separator className="bg-editor-border" />

            {/* Colors */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-editor-text text-sm">Fill Color</Label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={fillColor}
                    onChange={handleFillColorChange}
                    className="w-8 h-8 rounded cursor-pointer border border-editor-border"
                  />
                  <Input
                    value={fillColor}
                    onChange={handleFillColorChange}
                    className="flex-1 h-8 bg-editor-bg border-editor-border text-editor-text text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-editor-text text-sm">Stroke Color</Label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={strokeColor}
                    onChange={handleStrokeColorChange}
                    className="w-8 h-8 rounded cursor-pointer border border-editor-border"
                  />
                  <Input
                    value={strokeColor}
                    onChange={handleStrokeColorChange}
                    className="flex-1 h-8 bg-editor-bg border-editor-border text-editor-text text-sm"
                  />
                </div>
              </div>

              {hasOverlayRect && (
                <div className="space-y-2">
                  <Label className="text-editor-text text-sm">Overlay Color</Label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={overlayColor}
                      onChange={handleOverlayColorChange}
                      className="w-8 h-8 rounded cursor-pointer border border-editor-border"
                    />
                    <Input
                      value={overlayColor}
                      onChange={handleOverlayColorChange}
                      className="flex-1 h-8 bg-editor-bg border-editor-border text-editor-text text-sm"
                    />
                  </div>
                  <p className="text-xs text-editor-text-muted">
                    Auto-detected from PDF. Adjust to match background.
                  </p>
                </div>
              )}
            </div>

            {/* Text Properties */}
            {isTextObject && (
              <>
                <Separator className="bg-editor-border" />

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-editor-text text-sm">Font Family</Label>
                    <Select value={fontFamily} onValueChange={handleFontFamilyChange}>
                      <SelectTrigger className="bg-editor-bg border-editor-border text-editor-text">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {fontFamilies.map((font) => (
                          <SelectItem key={font} value={font} style={{ fontFamily: font }}>
                            {font}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-editor-text text-sm">Font Size</Label>
                    <Select value={fontSize.toString()} onValueChange={handleFontSizeChange}>
                      <SelectTrigger className="bg-editor-bg border-editor-border text-editor-text">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {fontSizes.map((size) => (
                          <SelectItem key={size} value={size.toString()}>
                            {size}px
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className={`tool-btn ${isBold ? 'active' : ''}`}
                      onClick={toggleBold}
                    >
                      <Bold className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className={`tool-btn ${isItalic ? 'active' : ''}`}
                      onClick={toggleItalic}
                    >
                      <Italic className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className={`tool-btn ${isUnderline ? 'active' : ''}`}
                      onClick={toggleUnderline}
                    >
                      <Underline className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </>
            )}

            <Separator className="bg-editor-border" />

            {/* Delete */}
            <Button
              variant="destructive"
              size="sm"
              className="w-full"
              onClick={handleDelete}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete Object
            </Button>
          </>
        )}
      </div>
    </div>
  );
};
