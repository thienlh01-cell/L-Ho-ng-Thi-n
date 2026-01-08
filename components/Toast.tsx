
import React from 'react';

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info';
  visible: boolean;
}

const Toast: React.FC<ToastProps> = ({ message, type, visible }) => {
  const getColors = () => {
    switch (type) {
      case 'success': return 'bg-emerald-600 border-emerald-500';
      case 'error': return 'bg-red-600 border-red-500';
      case 'info': return 'bg-indigo-600 border-indigo-500';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'success': return 'fa-check-circle';
      case 'error': return 'fa-exclamation-circle';
      case 'info': return 'fa-info-circle';
    }
  };

  return (
    <div 
      className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] transition-all duration-300 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
      }`}
    >
      <div className={`${getColors()} border text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 backdrop-blur-md`}>
        <i className={`fas ${getIcon()}`}></i>
        <span className="text-sm font-bold tracking-tight">{message}</span>
      </div>
    </div>
  );
};

export default Toast;
