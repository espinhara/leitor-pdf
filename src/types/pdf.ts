// src/types/pdf.ts
export interface PdfTextElement {
  type: 'text';
  content: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontSize: number;
  fontName: string;
  fontWeight: 'normal' | 'bold' | number;
  fontStyle: 'normal' | 'italic';
  color: string;
}

export interface PdfImageElement {
  type: 'image';
  src: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface PdfRectElement {
  type: 'rect';
  x: number;
  y: number;
  width: number;
  height: number;
  borderWidth?: number;
  borderColor?: string;
  backgroundColor?: string;
}

export interface PdfLineElement {
  type: 'line';
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  strokeWidth: number;
  strokeColor: string;  // ← novo
}

export type PdfElement = PdfTextElement | PdfImageElement | PdfRectElement | PdfLineElement;

export interface PdfPage {
  page_num: number;
  width: number;
  height: number;
  elements: PdfElement[];
}

export type PdfData = PdfPage[];
