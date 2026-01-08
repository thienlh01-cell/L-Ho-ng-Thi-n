
import React, { useState } from 'react';
import { Slide, DragState } from '../types';

interface PreviewAreaProps {
  canvasRef: React.RefObject<HTMLCanvasElement>;
  slides: Slide[];
  currentIndex: number;
  setCurrentIndex: (i: number) => void;
  dragState: DragState;
  setDragState: React.Dispatch<React.SetStateAction<DragState>>;
}

const PreviewArea: React.FC<PreviewAreaProps> = ({ 
  canvasRef, slides, currentIndex, setCurrentIndex, dragState, setDragState 
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [lastPos, setLastPos] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setLastPos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    
    const dx = e.clientX - lastPos.x;
    const dy = e.clientY - lastPos.y;

    // We scale the delta based on canvas vs client size ratio
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const scale = 1080 / rect.width;

    setDragState({
      offsetX: dragState.offsetX + dx * scale,
      offsetY: dragState.offsetY + dy * scale,
    });
    setLastPos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => setIsDragging(false);

  return (
    <div className="flex-1 bg-black/40 relative flex flex-col items-center justify-center p-8 overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#6366f1 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="relative z-10 w-full max-w-[600px] aspect-square shadow-2xl rounded-xl overflow-hidden group">
        <canvas
          ref={canvasRef}
          width={1080}
          height={1080}
          className="w-full h-full cursor-move object-contain bg-slate-800"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        />
        
        {/* Reset Position Button */}
        {(dragState.offsetX !== 0 || dragState.offsetY !== 0) && (
          <button 
            onClick={() => setDragState({ offsetX: 0, offsetY: 0 })}
            className="absolute top-4 right-4 bg-slate-900/80 hover:bg-slate-900 text-white text-[10px] px-3 py-1 rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 border border-slate-700"
          >
            <i className="fas fa-undo"></i> Reset Position
          </button>
        )}
      </div>

      <div className="mt-8 flex items-center gap-4 z-10">
        <button 
          onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
          disabled={currentIndex === 0}
          className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 text-slate-300 flex items-center justify-center hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-xl"
        >
          <i className="fas fa-chevron-left"></i>
        </button>
        
        <div className="px-6 py-2 bg-slate-800 border border-slate-700 rounded-full text-sm font-bold text-white shadow-xl flex items-center gap-3">
          <span className="text-indigo-400">Slide</span>
          <span>{currentIndex + 1} / {slides.length}</span>
        </div>

        <button 
          onClick={() => setCurrentIndex(Math.min(slides.length - 1, currentIndex + 1))}
          disabled={currentIndex === slides.length - 1}
          className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 text-slate-300 flex items-center justify-center hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-xl"
        >
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-slate-500 font-medium uppercase tracking-[0.2em]">
        1080 x 1080 • HD Rendering
      </div>
    </div>
  );
};

export default PreviewArea;
