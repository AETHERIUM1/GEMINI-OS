
import React, { useState, useEffect } from 'react';
import { StartIcon, SearchIcon, DesksIcon } from './icons/WinIcons';
import { WindowInstance } from '../types';

interface TaskbarProps {
  onStartClick: () => void;
  onDesksClick: () => void;
  openApps: WindowInstance[];
  onAppIconClick: (id: string) => void;
  onAppIconMinimizeToggle: (id: string) => void;
}

const Clock: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  return (
    <div className="text-xs text-white text-center px-3">
      <div>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
      <div>{time.toLocaleDateString()}</div>
    </div>
  );
};

const Taskbar: React.FC<TaskbarProps> = ({ onStartClick, onDesksClick, openApps, onAppIconClick, onAppIconMinimizeToggle }) => {
  const [activeApp, setActiveApp] = useState<string | null>(null);

  useEffect(() => {
    if (openApps.length > 0) {
      const topApp = openApps.reduce((prev, current) => (prev.zIndex > current.zIndex) ? prev : current);
      setActiveApp(topApp.isMinimized ? null : topApp.id);
    } else {
      setActiveApp(null);
    }
  }, [openApps]);

  const handleAppClick = (app: WindowInstance) => {
    if (activeApp === app.id) {
        onAppIconMinimizeToggle(app.id);
    } else {
        onAppIconClick(app.id);
    }
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 h-12 flex items-center z-50">
      <div className="w-full h-full acrylic-dark flex items-center justify-between px-2">
        <div className="flex items-center">
          <button onClick={onStartClick} className="p-3 hover:bg-white/20 rounded-md transition-colors">
            <StartIcon className="w-5 h-5 text-win-blue" />
          </button>
          <button className="p-3 hover:bg-white/20 rounded-md transition-colors">
            <SearchIcon className="w-5 h-5 text-white" />
          </button>
          <button onClick={onDesksClick} className="p-3 hover:bg-white/20 rounded-md transition-colors">
            <DesksIcon className="w-5 h-5 text-white" />
          </button>
          
          <div className="h-6 w-px bg-white/20 mx-1"></div>

          {openApps.map(app => {
            const Icon = app.Icon;
            const isActive = activeApp === app.id;
            return (
              <button 
                key={app.id} 
                onClick={() => handleAppClick(app)}
                className="p-2 relative flex justify-center w-10"
              >
                <Icon className="w-6 h-6" />
                <div className={`absolute bottom-0 h-1 w-4 bg-win-blue rounded-full transition-all duration-200 ${isActive ? 'opacity-100' : 'opacity-0'}`}></div>
              </button>
            )
          })}
        </div>
        <div className="flex items-center pr-2">
            <Clock />
        </div>
      </div>
    </div>
  );
};

export default Taskbar;
