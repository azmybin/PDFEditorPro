import { ToolType } from "@/types/editor";
import {
  MousePointer2,
  Edit3,
  Type,
  Square,
  Minus,
  PenTool,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Download,
  ChevronLeft,
  ChevronRight,
  PanelLeftClose,
  PanelRightClose,
  Home
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface EditorToolbarProps {
  activeTool: ToolType;
  onToolChange: (tool: ToolType) => void;
  zoom: number;
  onZoomChange: (zoom: number) => void;
  showProperties: boolean;
  onToggleProperties: () => void;
  onFinishEdit: () => void;
  onDownload: () => void;
}

const tools: { type: ToolType; icon: React.ComponentType<{ className?: string }>; label: string; shortcut: string }[] = [
  { type: 'select', icon: MousePointer2, label: 'Select', shortcut: 'V' },
  { type: 'editText', icon: Edit3, label: 'Edit Text', shortcut: 'E' },
  { type: 'text', icon: Type, label: 'Add Text', shortcut: 'T' },
  { type: 'rectangle', icon: Square, label: 'Rectangle', shortcut: 'R' },
  { type: 'line', icon: Minus, label: 'Line', shortcut: 'L' },
  { type: 'signature', icon: PenTool, label: 'Signature', shortcut: 'S' },
];

export const EditorToolbar = ({
  activeTool,
  onToolChange,
  zoom,
  onZoomChange,
  showProperties,
  onToggleProperties,
  onFinishEdit,
  onDownload,
}: EditorToolbarProps) => {
  const zoomPercentage = Math.round(zoom * 100);

  const handleGoHome = () => {
    window.location.href = "/dashboard";
  };

  return (
    <div className="flex items-center justify-between h-12 px-4 bg-editor-toolbar border-b border-editor-border">
      {/* Left: Tools */}
      <div className="flex items-center gap-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="tool-btn"
              onClick={handleGoHome}
            >
              <Home className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Open Dashboard</TooltipContent>
        </Tooltip>

        <Separator orientation="vertical" className="h-6 bg-editor-border" />

        {/* Main Tools */}
        {tools.slice(0, 3).map((tool) => (
          <Tooltip key={tool.type}>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={`tool-btn ${activeTool === tool.type ? 'active' : ''}`}
                onClick={() => onToolChange(tool.type)}
              >
                <tool.icon className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{tool.label} ({tool.shortcut})</TooltipContent>
          </Tooltip>
        ))}

        <Separator orientation="vertical" className="h-6 bg-editor-border" />

        {/* Shape Tools */}
        {tools.slice(3).map((tool) => (
          <Tooltip key={tool.type}>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={`tool-btn ${activeTool === tool.type ? 'active' : ''}`}
                onClick={() => onToolChange(tool.type)}
              >
                <tool.icon className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{tool.label} ({tool.shortcut})</TooltipContent>
          </Tooltip>
        ))}
      </div>

      {/* Center: Zoom */}
      <div className="flex items-center gap-4">
        {/* Zoom Controls */}
        <div className="flex items-center gap-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="tool-btn"
                onClick={() => onZoomChange(Math.max(0.25, zoom - 0.25))}
              >
                <ZoomOut className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Zoom Out</TooltipContent>
          </Tooltip>

          <span className="text-editor-text text-sm font-mono w-12 text-center">
            {zoomPercentage}%
          </span>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="tool-btn"
                onClick={() => onZoomChange(Math.min(4, zoom + 0.25))}
              >
                <ZoomIn className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Zoom In</TooltipContent>
          </Tooltip>
        </div>
      </div>

      {/* Right: Actions & Panel Toggle */}
      <div className="flex items-center gap-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="text-editor-text hover:bg-editor-hover gap-2"
              onClick={onFinishEdit}
            >
              <RotateCcw className="h-4 w-4" />
              <span className="hidden sm:inline">Reset View</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Reset canvas position and zoom</TooltipContent>
        </Tooltip>

        <Button
          size="sm"
          className="gap-2"
          onClick={onDownload}
        >
          <Download className="h-4 w-4" />
          <span className="hidden sm:inline">Download PDF</span>
        </Button>

        <Separator orientation="vertical" className="h-6 bg-editor-border" />

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className={`tool-btn ${showProperties ? 'active' : ''}`}
              onClick={onToggleProperties}
            >
              <PanelRightClose className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Toggle Properties</TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
};
