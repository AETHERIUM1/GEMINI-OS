
import React, { useRef, useCallback, useState, useEffect } from 'react';
import { WindowInstance } from '../types';
import { MinimizeIcon, MaximizeIcon, CloseIcon } from './icons/WinIcons';

interface WindowProps {
  instance: WindowInstance;
  children: React.ReactNode;
  onClose: (id: string) => void;
  onFocus: (id: string) => void;
  onMinimize: (id: string) => void;
  onPositionChange: (id: string, pos: { x: number; y: number }) => void;
  onSizeChange: (id: string, size: { width: number; height: number }) => void;
}

const Window: React.FC<WindowProps> = ({
  instance,
  children,
  onClose,
  onFocus,
  onMinimize,
  onPositionChange,
  onSizeChange,
}) => {
  const { id, title, Icon, position, size, zIndex } = instance;
  
  const [isDragging, setIsDragging] = useState(false);
  const dragOffset = useRef({ x: 0, y: 0 });

  const handleDragStart = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    onFocus(id);
    setIsDragging(true);
    dragOffset.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
  }, [id, onFocus, position]);

  const handleDrag = useCallback((e: MouseEvent) => {
    let newX = e.clientX - dragOffset.current.x;
    let newY = e.clientY - dragOffset.current.y;
    // Clamp position to be within viewport
    newX = Math.max(0, Math.min(newX, window.innerWidth - size.width));
    newY = Math.max(0, Math.min(newY, window.innerHeight - 48)); // 48 is taskbar height
    onPositionChange(id, { x: newX, y: newY });
  }, [id, onPositionChange, size.width]);

  const handleDragEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleDrag);
      document.addEventListener('mouseup', handleDragEnd);
    }
    return () => {
      document.removeEventListener('mousemove', handleDrag);
      document.removeEventListener('mouseup', handleDragEnd);
    };
  }, [isDragging, handleDrag, handleDragEnd]);
  
  return (
    <div
      className="absolute flex flex-col acrylic-light rounded-lg shadow-2xl border border-gray-400/50"
      style={{
        left: position.x,
        top: position.y,
        width: size.width,
        height: size.height,
        zIndex: zIndex,
        minWidth: '300px',
        minHeight: '200px',
      }}
      onMouseDown={() => onFocus(id)}
    >
      <div
        className="h-9 flex items-center justify-between pl-2 pr-1 select-none cursor-grab rounded-t-lg"
        onMouseDown={handleDragStart}
      >
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4" />
          <span className="text-xs text-black font-semibold">{title}</span>
        </div>
        <div className="flex items-center">
          <button className="p-2 rounded-sm hover:bg-black/10" onClick={() => onMinimize(id)}>
            <MinimizeIcon className="w-3 h-3 text-black" />
          </button>
          <button className="p-2 rounded-sm hover:bg-black/10">
            <MaximizeIcon className="w-3 h-3 text-black" />
          </button>
          <button className="p-2 rounded-sm hover:bg-red-600 hover:text-white" onClick={() => onClose(id)}>
            <CloseIcon className="w-3 h-3 text-black" />
          </button>
        </div>
      </div>
      <div className="flex-grow bg-white/80 rounded-b-lg overflow-hidden">
        {children}
      </div>
    </div>
  );
};

export default Window;
