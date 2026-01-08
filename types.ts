
export interface Slide {
  title: string;
  content: string;
}

export interface CarouselConfig {
  fontFamily: string;
  titleSize: number;
  contentSize: number;
  titleColor: string;
  contentColor: string;
  overlayColor: string;
  lineHeightTitle: number;
  lineHeightContent: number;
  alignment: 'left' | 'center';
  numberTitles: boolean;
  authorHandle: string;
  padding: number;
  width: number;
  height: number;
  maxContentWidth: number;
}

export interface DragState {
  offsetX: number;
  offsetY: number;
}

export type AIModalMode = 'text' | 'image' | 'optimize' | null;

export interface ToastState {
  message: string;
  type: 'success' | 'error' | 'info';
  visible: boolean;
}
