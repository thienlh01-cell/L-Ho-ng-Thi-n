
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Slide, CarouselConfig, DragState, AIModalMode, ToastState } from './types';
import { DEFAULT_CONFIG, INITIAL_MARKDOWN } from './constants';
import { drawSlide } from './utils/canvasUtils';
import { generateCarouselContent, optimizeContent, generateBackgroundImage } from './services/gemini';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import PreviewArea from './components/PreviewArea';
import AIModal from './components/AIModal';
import Toast from './components/Toast';

const App: React.FC = () => {
  const [markdown, setMarkdown] = useState(INITIAL_MARKDOWN);
  const [slides, setSlides] = useState<Slide[]>([]);
  const [config, setConfig] = useState<CarouselConfig>(DEFAULT_CONFIG);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [bgImage, setBgImage] = useState<HTMLImageElement | null>(null);
  const [dragState, setDragState] = useState<DragState>({ offsetX: 0, offsetY: 0 });
  const [aiModalMode, setAiModalMode] = useState<AIModalMode>(null);
  const [apiKey, setApiKey] = useState(localStorage.getItem('gemini_api_key') || '');
  const [toast, setToast] = useState<ToastState>({ message: '', type: 'success', visible: false });
  const [isGenerating, setIsGenerating] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Parse markdown whenever it changes
  useEffect(() => {
    const rawSlides = markdown.split('#').filter((s) => s.trim() !== '');
    if (rawSlides.length === 0) {
      setSlides([{ title: 'Untitled Slide', content: 'Add some content...' }]);
    } else {
      const parsed = rawSlides.map((slideText) => {
        const lines = slideText.trim().split('\n');
        const title = lines[0].trim();
        const content = lines.slice(1).map((l) => l.trim()).join('\n');
        return { title, content };
      });
      setSlides(parsed);
      if (currentSlideIndex >= parsed.length) {
        setCurrentSlideIndex(parsed.length - 1);
      }
    }
  }, [markdown]);

  // Initial render and load default background
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => setBgImage(img);
    img.src = 'https://picsum.photos/1080/1080?grayscale&blur=2';
  }, []);

  // Redraw canvas whenever something changes
  useEffect(() => {
    if (canvasRef.current && slides[currentSlideIndex]) {
      drawSlide(
        canvasRef.current,
        slides[currentSlideIndex],
        currentSlideIndex,
        slides.length,
        config,
        bgImage,
        dragState
      );
    }
  }, [slides, config, currentSlideIndex, bgImage, dragState]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type, visible: true });
    setTimeout(() => setToast((prev) => ({ ...prev, visible: false })), 3000);
  };

  const handleAiAction = async (prompt: string) => {
    if (!apiKey) {
      showToast('Please enter an API Key first!', 'error');
      return;
    }
    localStorage.setItem('gemini_api_key', apiKey);
    setIsGenerating(true);

    try {
      if (aiModalMode === 'text') {
        const newContent = await generateCarouselContent(apiKey, prompt);
        setMarkdown(newContent);
        showToast('Carousel content generated!');
      } else if (aiModalMode === 'image') {
        const imageData = await generateBackgroundImage(apiKey, prompt);
        const img = new Image();
        img.onload = () => {
          setBgImage(img);
          showToast('Background generated!');
        };
        img.src = imageData;
      } else if (aiModalMode === 'optimize') {
        const optimized = await optimizeContent(apiKey, markdown);
        setMarkdown(optimized);
        showToast('Content optimized!');
      }
      setAiModalMode(null);
    } catch (error: any) {
      console.error(error);
      showToast(error.message || 'AI generation failed', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-900">
      <Header />
      
      <main className="flex flex-1 overflow-hidden flex-col md:flex-row">
        <Sidebar 
          markdown={markdown}
          setMarkdown={setMarkdown}
          config={config}
          setConfig={setConfig}
          setAiModalMode={setAiModalMode}
          apiKey={apiKey}
          setApiKey={setApiKey}
          slides={slides}
          currentSlideIndex={currentSlideIndex}
          canvasRef={canvasRef}
          setBgImage={setBgImage}
          showToast={showToast}
        />
        
        <PreviewArea 
          canvasRef={canvasRef}
          slides={slides}
          currentIndex={currentSlideIndex}
          setCurrentIndex={setCurrentSlideIndex}
          dragState={dragState}
          setDragState={setDragState}
        />
      </main>

      <AIModal 
        mode={aiModalMode}
        onClose={() => setAiModalMode(null)}
        onConfirm={handleAiAction}
        isGenerating={isGenerating}
      />

      <Toast {...toast} />
    </div>
  );
};

export default App;
