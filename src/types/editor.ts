export type ToolType =
  | 'select'
  | 'editText'
  | 'text'
  | 'rectangle'
  | 'line'
  | 'signature';

// Extended type for PropertiesPanel that includes editText
export type ExtendedToolType = ToolType;

export interface EditorState {
  activeTool: ToolType;
  zoom: number;
  currentPage: number;
  totalPages: number;
  showPagePreview: boolean;
  showProperties: boolean;
  isPanning: boolean;
}

export interface TextProperties {
  fontFamily: string;
  fontSize: number;
  fill: string;
  fontWeight: string;
  fontStyle: string;
  underline: boolean;
  opacity: number;
  backgroundColor: string;
}

export interface ShapeProperties {
  fill: string;
  stroke: string;
  strokeWidth: number;
  opacity: number;
}

export interface PDFTextItem {
  str: string;
  transform: number[];
  width: number;
  height: number;
  dir: string;
  fontName: string;
}

export interface TextLine {
  text: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontSize: number;
  fontFamily: string;
}
