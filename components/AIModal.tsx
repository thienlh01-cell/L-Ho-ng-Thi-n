
import React, { useState } from 'react';
import { AIModalMode } from '../types';

interface AIModalProps {
  mode: AIModalMode;
  onClose: () => void;
  onConfirm: (prompt: string) => void;
  isGenerating: boolean;
}

const AIModal: React.FC<AIModalProps> = ({ mode, onClose, onConfirm, isGenerating }) => {
  const [prompt, setPrompt] = useState('');

  if (!mode) return null;

  const getTitle = () => {
    switch (mode) {
      case 'text': return 'AI Magic Writer';
      case 'image': return 'Background Generator';
      case 'optimize': return 'Optimization Helper';
      default: return 'AI Assistant';
    }
  };

  const getDescription = () => {
    switch (mode) {
      case 'text': return 'Enter a topic, idea, or draft, and Gemini will create a multi-slide carousel for you.';
      case 'image': return 'Describe the visual style or mood you want for your carousel background.';
      case 'optimize': return 'No prompt needed! Gemini will analyze your current slides and polish the language.';
      default: return 'How can I help you?';
    }
  };

  const getPlaceholder = () => {
    switch (mode) {
      case 'text': return 'e.g., 5 productivity hacks for remote workers...';
      case 'image': return 'e.g., Dark blue futuristic abstract background with subtle glowing lines...';
      default: return 'Type your request here...';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'optimize') {
      onConfirm('');
    } else {
      onConfirm(prompt);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative w-full max-w-md bg-slate-800 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden transform transition-all">
        <div className="p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${mode === 'image' ? 'bg-pink-600' : 'bg-indigo-600'} shadow-lg`}>
              <i className={`fas ${mode === 'image' ? 'fa-paint-brush' : 'fa-robot'} text-white text-xl`}></i>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">{getTitle()}</h2>
              <p className="text-xs text-slate-400 font-medium">Powered by Gemini AI</p>
            </div>
          </div>

          <p className="text-sm text-slate-300 mb-6 leading-relaxed">
            {getDescription()}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode !== 'optimize' && (
              <div>
                <label className="block text-[10px] text-slate-500 font-bold uppercase mb-2 ml-1">Your Prompt</label>
                <textarea
                  autoFocus
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full h-32 bg-slate-900 border border-slate-700 rounded-xl p-4 text-sm text-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                  placeholder={getPlaceholder()}
                  required
                />
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-3 rounded-xl border border-slate-700 text-slate-300 font-bold text-sm hover:bg-slate-700 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isGenerating}
                className={`flex-[2] px-4 py-3 rounded-xl ${mode === 'image' ? 'bg-pink-600 hover:bg-pink-500' : 'bg-indigo-600 hover:bg-indigo-500'} text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50`}
              >
                {isGenerating ? (
                  <i className="fas fa-circle-notch fa-spin"></i>
                ) : (
                  <i className="fas fa-bolt"></i>
                )}
                <span>{isGenerating ? 'Processing...' : 'Generate Now'}</span>
              </button>
            </div>
          </form>
        </div>
        
        <div className="bg-slate-900/50 p-4 text-center border-t border-slate-700">
           <p className="text-[10px] text-slate-500 flex items-center justify-center gap-1">
             <i className="fas fa-lock"></i> Your API Key is stored locally in your browser
           </p>
        </div>
      </div>
    </div>
  );
};

export default AIModal;
