
import React from 'react';
import { AiAssistantIcon, NotepadIcon, SettingsIcon, BrowserIcon, GoogleDocsIcon, ChromeIcon, GmailIcon } from './icons/AppIcons';

interface DesktopProps {
  wallpaper: string;
  children: React.ReactNode;
  onDesktopClick: () => void;
  openApp: (appId: string) => void;
}

const DesktopIcon: React.FC<{ 
  Icon: React.FC<{className?: string}>; 
  label: string; 
  onClick: () => void 
}> = ({ Icon, label, onClick }) => (
  <div 
    className="flex flex-col items-center gap-1 p-2 rounded-md hover:bg-white/10 transition-colors cursor-pointer"
    onDoubleClick={onClick}
    onTouchEnd={onClick}
  >
    <Icon className="w-10 h-10" />
    <span className="text-white text-xs shadow-black [text-shadow:1px_1px_2px_var(--tw-shadow-color)]">{label}</span>
  </div>
);

const Desktop: React.FC<DesktopProps> = ({ wallpaper, children, onDesktopClick, openApp }) => {
  return (
    <div
      className="absolute inset-0 w-full h-full bg-cover bg-center"
      style={{ backgroundImage: `url(${wallpaper})` }}
      onClick={onDesktopClick}
    >
        <div className="p-4 flex flex-col items-start gap-4">
            <DesktopIcon Icon={AiAssistantIcon} label="Gemini AI" onClick={() => openApp('AiAssistant')} />
            <DesktopIcon Icon={NotepadIcon} label="Notepad" onClick={() => openApp('Notepad')} />
            <DesktopIcon Icon={ChromeIcon} label="Chrome" onClick={() => openApp('Chrome')} />
            <DesktopIcon Icon={GmailIcon} label="Gmail" onClick={() => openApp('Gmail')} />
            <DesktopIcon Icon={BrowserIcon} label="Browser" onClick={() => openApp('Browser')} />
            <DesktopIcon Icon={GoogleDocsIcon} label="Google Docs" onClick={() => openApp('GoogleDocs')} />
            <DesktopIcon Icon={SettingsIcon} label="Personalize" onClick={() => openApp('Personalization')} />
        </div>
      {children}
    </div>
  );
};

export default Desktop;
