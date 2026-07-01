export type Tool = 'select' | 'frame' | 'rectangle' | 'ellipse' | 'line' | 'text' | 'hand' | 'zoom';
export type LeftPanelTab = 'templates' | 'elements' | 'library' | 'layers' | 'files';

export type ElementType = 'rectangle' | 'ellipse' | 'line' | 'text' | 'frame';

export interface CanvasElement {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  fill: string;
  stroke: string;
  strokeWidth: number;
  opacity: number;
  borderRadius: number;
  locked: boolean;
  visible: boolean;
  name: string;
}

export interface TextElement extends CanvasElement {
  type: 'text';
  text: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  textAlign: 'left' | 'center' | 'right';
  textColor: string;
}

export interface FrameElement extends CanvasElement {
  type: 'frame';
  children: string[];
}

export type DesignElement = CanvasElement | TextElement | FrameElement;

export type ResizeHandle = 'nw' | 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w';
