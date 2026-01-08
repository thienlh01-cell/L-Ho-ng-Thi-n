
import { CarouselConfig, Slide, DragState } from '../types';
import { GOOGLE_FONTS_MAP } from '../constants';

export const wrapText = (
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  fontSize: number,
  isBold: boolean,
  fontFamily: string
): number => {
  const fontFace = GOOGLE_FONTS_MAP[fontFamily] || fontFamily;
  ctx.font = `${isBold ? '700' : '400'} ${fontSize}px ${fontFace}`;
  
  const paragraphs = text.split('\n');
  let currentY = y;
  const step = fontSize * lineHeight;

  paragraphs.forEach((paragraph) => {
    const words = paragraph.split(' ');
    let line = '';

    if (words.length === 1 && words[0] === '') {
      currentY += step;
      return;
    }

    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      const testWidth = metrics.width;
      
      if (testWidth > maxWidth && n > 0) {
        ctx.fillText(line.trim(), x, currentY);
        line = words[n] + ' ';
        currentY += step;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line.trim(), x, currentY);
    currentY += step;
  });

  return currentY;
};

export const drawSlide = (
  canvas: HTMLCanvasElement,
  slide: Slide,
  index: number,
  total: number,
  config: CarouselConfig,
  bgImage: HTMLImageElement | null,
  dragState: DragState
) => {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const { width, height, padding, maxContentWidth, overlayColor, titleColor, contentColor, titleSize, contentSize, lineHeightTitle, lineHeightContent, fontFamily, alignment, numberTitles, authorHandle } = config;

  // Clear
  ctx.clearRect(0, 0, width, height);

  // Background
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, width, height);

  if (bgImage && bgImage.complete) {
    const imgRatio = bgImage.width / bgImage.height;
    const canvasRatio = width / height;
    let renderW, renderH, offsetX, offsetY;

    if (imgRatio > canvasRatio) {
      renderH = height;
      renderW = bgImage.width * (height / bgImage.height);
      offsetX = (width - renderW) / 2;
      offsetY = 0;
    } else {
      renderW = width;
      renderH = bgImage.height * (width / bgImage.width);
      offsetX = 0;
      offsetY = (height - renderH) / 2;
    }
    ctx.drawImage(bgImage, offsetX, offsetY, renderW, renderH);
  }

  // Overlay
  ctx.fillStyle = overlayColor;
  ctx.fillRect(0, 0, width, height);

  // Author Handle / Brand
  if (authorHandle) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.font = `600 28px ${GOOGLE_FONTS_MAP[fontFamily]}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText(authorHandle, padding, height - padding);
  }

  // Page Numbers
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.font = `500 24px ${GOOGLE_FONTS_MAP[fontFamily]}`;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'bottom';
  ctx.fillText(`${index + 1} / ${total}`, width - padding, height - padding);

  // Layout Calculations
  let startX = alignment === 'left' ? padding : width / 2;
  let startY = 220 + dragState.offsetY;
  startX += dragState.offsetX;

  ctx.textAlign = alignment === 'left' ? 'left' : 'center';
  ctx.textBaseline = 'top';

  // Title
  let displayTitle = slide.title;
  if (numberTitles) {
    displayTitle = `${index + 1}. ${displayTitle}`;
  }

  ctx.fillStyle = titleColor;
  const titleEndY = wrapText(
    ctx,
    displayTitle,
    startX,
    startY,
    maxContentWidth,
    lineHeightTitle,
    titleSize,
    true,
    fontFamily
  );

  // Content
  ctx.fillStyle = contentColor;
  const gap = titleSize * 0.5;
  wrapText(
    ctx,
    slide.content,
    startX,
    titleEndY + gap,
    maxContentWidth,
    lineHeightContent,
    contentSize,
    false,
    fontFamily
  );
};
