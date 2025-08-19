
import React from 'react';
import { AiAssistantIcon, NotepadIcon, SettingsIcon, BrowserIcon, GoogleDocsIcon, ChromeIcon, GmailIcon } from './icons/AppIcons';

interface StartMenuProps {
  openApp: (appId: string) => void;
  closeMenu: () => void;
}

const AppLauncher: React.FC<{
  Icon: React.FC<{ className?: string }>;
  label: string;
  onClick: () => void;
}> = ({ Icon, label, onClick }) => (
  <div 
    className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-white/20 transition-colors cursor-pointer w-24 h-24 justify-center"
    onClick={onClick}
  >
    <Icon className="w-8 h-8" />
    <span className="text-white text-xs text-center">{label}</span>
  </div>
);

const StartMenu: React.FC<StartMenuProps> = ({ openApp, closeMenu }) => {
  return (
    <div 
      className="absolute bottom-14 left-2 w-auto max-w-[600px] h-auto p-6 acrylic-dark rounded-xl z-40"
      style={{ animation: 'fadeInUp 0.3s ease-out' }}
    >
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-white text-sm font-semibold">Pinned</h2>
        <button className="text-xs text-white bg-white/10 px-3 py-1 rounded-md hover:bg-white/20">All apps &gt;</button>
      </div>

      <div className="grid grid-cols-6 gap-4">
        <AppLauncher Icon={AiAssistantIcon} label="Gemini AI" onClick={() => openApp('AiAssistant')} />
        <AppLauncher Icon={ChromeIcon} label="Chrome" onClick={() => openApp('Chrome')} />
        <AppLauncher Icon={GmailIcon} label="Gmail" onClick={() => openApp('Gmail')} />
        <AppLauncher Icon={NotepadIcon} label="Notepad" onClick={() => openApp('Notepad')} />
        <AppLauncher Icon={BrowserIcon} label="Browser" onClick={() => openApp('Browser')} />
        <AppLauncher Icon={GoogleDocsIcon} label="Google Docs" onClick={() => openApp('GoogleDocs')} />
        <AppLauncher Icon={SettingsIcon} label="Personalize" onClick={() => openApp('Personalization')} />
      </div>

       <div className="h-px bg-white/20 my-6"></div>

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-white text-sm font-semibold">Recommended</h2>
      </div>
      {/* Mock recommended items */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3 p-2 hover:bg-white/10 rounded-md cursor-pointer">
            <NotepadIcon className="w-6 h-6"/>
            <div className="text-white text-sm">
                <p>My travel plans</p>
                <p className="text-xs text-gray-400">Recently opened</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default StartMenu;
