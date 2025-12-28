import { useRef, useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Pencil, Type, Upload, Trash2 } from "lucide-react";

interface SignatureDialogProps {
  open: boolean;
  onClose: () => void;
  onAdd: (signatureData: string) => void;
}

const signatureFonts = [
  { name: "Dancing Script", value: "'Dancing Script', cursive" },
  { name: "Alex Brush", value: "'Alex Brush', cursive" },
  { name: "Great Vibes", value: "'Great Vibes', cursive" },
  { name: "Kalam", value: "'Kalam', cursive" },
];

export const SignatureDialog = ({ open, onClose, onAdd }: SignatureDialogProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [typedSignature, setTypedSignature] = useState("");
  const [selectedFont, setSelectedFont] = useState(signatureFonts[0].value);

  // Initialize canvas context on mount
  useEffect(() => {
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d")!;
      ctx.strokeStyle = "#000000";
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    }
  }, [open]);

  const getCoordinates = (clientX: number, clientY: number, canvas: HTMLCanvasElement) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d")!;
    const { x, y } = getCoordinates(e.clientX, e.clientY, canvasRef.current);

    // Start a new path for each stroke
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d")!;
    e.preventDefault(); // Prevent default to avoid scrolling
    const touch = e.touches[0];
    const { x, y } = getCoordinates(touch.clientX, touch.clientY, canvasRef.current);

    // Start a new path for each stroke
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const handleMouseUp = () => setIsDrawing(false);

  const handleTouchEnd = () => setIsDrawing(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d")!;
    const { x, y } = getCoordinates(e.clientX, e.clientY, canvasRef.current);

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d")!;
    e.preventDefault(); // Prevent default to avoid scrolling
    const touch = e.touches[0];
    const { x, y } = getCoordinates(touch.clientX, touch.clientY, canvasRef.current);

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const clearCanvas = () => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d")!;
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    ctx.beginPath();
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  };

  const handleDrawAdd = () => {
    if (!canvasRef.current) return;
    onAdd(canvasRef.current.toDataURL());
  };

  const handleTypeAdd = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 400;
    canvas.height = 120;
    const ctx = canvas.getContext("2d")!;
    // Use transparent background instead of white
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = `48px ${selectedFont}`;
    ctx.fillStyle = "#000000";
    ctx.textBaseline = "middle";
    ctx.fillText(typedSignature, 20, 60);
    onAdd(canvas.toDataURL("image/png"));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onAdd(reader.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Signature</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="draw">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="draw"><Pencil className="h-4 w-4 mr-2" />Draw</TabsTrigger>
            <TabsTrigger value="type"><Type className="h-4 w-4 mr-2" />Type</TabsTrigger>
            <TabsTrigger value="upload"><Upload className="h-4 w-4 mr-2" />Upload</TabsTrigger>
          </TabsList>

          <TabsContent value="draw" className="space-y-4">
            <div className="border rounded-lg overflow-hidden bg-white">
              <canvas
                ref={canvasRef}
                width={400}
                height={150}
                className="w-full cursor-crosshair"
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onMouseMove={handleMouseMove}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onTouchMove={handleTouchMove}
                onTouchCancel={handleTouchEnd}
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={clearCanvas}><Trash2 className="h-4 w-4 mr-2" />Clear</Button>
              <Button className="flex-1" onClick={handleDrawAdd}>Add Signature</Button>
            </div>
          </TabsContent>

          <TabsContent value="type" className="space-y-4">
            <div className="space-y-3">
              <div className="space-y-2">
                <Label className="text-sm">Font Style</Label>
                <Select value={selectedFont} onValueChange={setSelectedFont}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {signatureFonts.map((font) => (
                      <SelectItem key={font.name} value={font.value} style={{ fontFamily: font.value }}>
                        {font.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm">Your Signature</Label>
                <Input
                  placeholder="Type your signature..."
                  value={typedSignature}
                  onChange={(e) => setTypedSignature(e.target.value)}
                  className="text-2xl h-14"
                  style={{ fontFamily: selectedFont }}
                />
              </div>

              {/* Live Preview */}
              <div className="border rounded-lg p-4 bg-white min-h-[80px] flex items-center">
                <span
                  className="text-4xl text-black"
                  style={{ fontFamily: selectedFont }}
                >
                  {typedSignature || "Preview"}
                </span>
              </div>
            </div>
            <Button className="w-full" onClick={handleTypeAdd} disabled={!typedSignature}>Add Signature</Button>
          </TabsContent>

          <TabsContent value="upload" className="space-y-4">
            <Input type="file" accept="image/*" onChange={handleFileUpload} />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};
