
import { CarouselConfig } from './types';

export const DEFAULT_CONFIG: CarouselConfig = {
  fontFamily: 'Be Vietnam Pro',
  titleSize: 72,
  contentSize: 42,
  titleColor: '#FACC15',
  contentColor: '#E0E0E0',
  overlayColor: 'rgba(0, 0, 0, 0.4)',
  lineHeightTitle: 1.4,
  lineHeightContent: 1.6,
  alignment: 'left',
  numberTitles: false,
  authorHandle: '',
  padding: 80,
  width: 1080,
  height: 1080,
  maxContentWidth: 920,
};

export const FONT_FAMILIES = [
  'Be Vietnam Pro',
  'Inter',
  'Roboto',
  'Nunito',
  'Montserrat',
  'Playfair Display',
];

export const INITIAL_MARKDOWN = `# Getting Started
Welcome to Carousel Creator! Use AI to generate content or type your own.

# Slide 2: Markdown
Start lines with # to create a new slide. Add content below.

# Drag and Drop
You can drag the text around the preview to adjust its position.

# Download ZIP
Once ready, download all slides at once as a ZIP file.`;

export const GOOGLE_FONTS_MAP: Record<string, string> = {
  'Be Vietnam Pro': "'Be Vietnam Pro', sans-serif",
  'Inter': "'Inter', sans-serif",
  'Roboto': "'Roboto', sans-serif",
  'Nunito': "'Nunito', sans-serif",
  'Montserrat': "'Montserrat', sans-serif",
  'Playfair Display': "'Playfair Display', serif",
};
