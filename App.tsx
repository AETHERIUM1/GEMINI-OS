
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { AppDefinition, WindowInstance, Desk as DeskType } from './types';
import Desktop from './components/Desktop';
import Taskbar from './components/Taskbar';
import StartMenu from './components/StartMenu';
import Window from './components/Window';
import DesksView from './components/DesksView';
import AiAssistant from './apps/AiAssistant';
import Personalization from './apps/Personalization';
import Notepad from './apps/Notepad';
import Browser from './apps/Browser';
import GoogleDocs from './apps/GoogleDocs';
import Chrome from './apps/Chrome';
import Gmail from './apps/Gmail';
import { AiAssistantIcon, NotepadIcon, SettingsIcon, BrowserIcon, GoogleDocsIcon, ChromeIcon, GmailIcon } from './components/icons/AppIcons';

const appRegistry: { [key: string]: AppDefinition } = {
  AiAssistant: { name: 'Gemini AI', component: AiAssistant, icon: AiAssistantIcon },
  Personalization: { name: 'Personalization', component: Personalization, icon: SettingsIcon },
  Notepad: { name: 'Notepad', component: Notepad, icon: NotepadIcon },
  Browser: { name: 'Browser', component: Browser, icon: BrowserIcon },
  GoogleDocs: { name: 'Google Docs', component: GoogleDocs, icon: GoogleDocsIcon },
  Chrome: { name: 'Chrome', component: Chrome, icon: ChromeIcon },
  Gmail: { name: 'Gmail', component: Gmail, icon: GmailIcon },
};

const App: React.FC = () => {
  const [windows, setWindows] = useState<WindowInstance[]>([]);
  const [isStartMenuOpen, setStartMenuOpen] = useState(false);
  const [isDesksViewOpen, setDesksViewOpen] = useState(false);
  const [wallpaper, setWallpaper] = useState('https://images.unsplash.com/photo-1526498460520-4c246339dccb?q=80&w=1920');
  
  const [desks, setDesks] = useState<DeskType[]>([{ id: 1, name: 'Desk 1' }]);
  const [currentDeskId, setCurrentDeskId] = useState(1);
  const nextDeskId = useRef(2);

  const nextWindowId = useRef(0);
  const maxZIndex = useRef(10);

  const openApp = useCallback((appId: string) => {
    const appDef = appRegistry[appId];
    if (!appDef) return;

    const newWindow: WindowInstance = {
      id: `${appId}-${nextWindowId.current++}`,
      appId,
      deskId: currentDeskId,
      title: appDef.name,
      Icon: appDef.icon,
      position: { x: Math.random() * 200 + 50, y: Math.random() * 200 + 50 },
      size: { width: 800, height: 600 },
      zIndex: ++maxZIndex.current,
      isMinimized: false,
    };

    setWindows(prev => [...prev, newWindow]);
    setStartMenuOpen(false);
    setDesksViewOpen(false);
  }, [currentDeskId]);
  
  const closeApp = useCallback((id: string) => {
    setWindows(prev => prev.filter(win => win.id !== id));
  }, []);

  const focusApp = useCallback((id: string) => {
    maxZIndex.current += 1;
    setWindows(prev => prev.map(win => win.id === id ? { ...win, zIndex: maxZIndex.current, isMinimized: false } : win));
    setDesksViewOpen(false);
  }, []);

  const toggleMinimize = useCallback((id: string) => {
    setWindows(prev => prev.map(win => {
        if (win.id === id) {
            const isMinimized = !win.isMinimized;
            const zIndex = !isMinimized ? ++maxZIndex.current : win.zIndex;
            return { ...win, isMinimized, zIndex };
        }
        return win;
    }));
}, []);


  const updateWindowPosition = useCallback((id: string, position: { x: number; y: number }) => {
    setWindows(prev => prev.map(win => win.id === id ? { ...win, position } : win));
  }, []);

  const updateWindowSize = useCallback((id: string, size: { width: number; height: number }) => {
    setWindows(prev => prev.map(win => win.id === id ? { ...win, size } : win));
  }, []);
  
  const desktopClick = useCallback(() => {
    if (isStartMenuOpen) setStartMenuOpen(false);
    if (isDesksViewOpen) setDesksViewOpen(false);
  }, [isStartMenuOpen, isDesksViewOpen]);

  const addDesk = useCallback(() => {
    const newDesk: DeskType = { id: nextDeskId.current++, name: `Desk ${desks.length + 1}` };
    setDesks(d => [...d, newDesk]);
    setCurrentDeskId(newDesk.id);
  }, [desks.length]);

  const removeDesk = useCallback((deskId: number) => {
    if (desks.length <= 1) return; // Can't remove the last desk

    setWindows(prevWindows => {
      const deskToRemove = desks.find(d => d.id === deskId);
      const deskIndex = desks.indexOf(deskToRemove!);
      const targetDesk = desks[deskIndex > 0 ? deskIndex - 1 : 1]; // Move to left, or to the new first if deleting the first
      
      return prevWindows.map(win => win.deskId === deskId ? { ...win, deskId: targetDesk.id } : win);
    });
    
    setDesks(prevDesks => prevDesks.filter(d => d.id !== deskId));
    if (currentDeskId === deskId) {
       const deskToRemove = desks.find(d => d.id === deskId);
       const deskIndex = desks.indexOf(deskToRemove!);
       const targetDesk = desks[deskIndex > 0 ? deskIndex - 1 : 1];
       setCurrentDeskId(targetDesk.id);
    }
  }, [desks, currentDeskId]);

  const switchDesk = useCallback((deskId: number) => {
    setCurrentDeskId(deskId);
    setDesksViewOpen(false);
  }, []);

  const visibleWindows = windows.filter(win => win.deskId === currentDeskId);

  return (
    <div className="h-screen w-screen overflow-hidden bg-black font-sans">
      <Desktop wallpaper={wallpaper} onDesktopClick={desktopClick} openApp={openApp}>
        {visibleWindows.map(win => {
          const AppToRender = appRegistry[win.appId]?.component;
          if (win.isMinimized || !AppToRender) return null;

          return (
            <Window
              key={win.id}
              instance={win}
              onClose={closeApp}
              onFocus={focusApp}
              onMinimize={toggleMinimize}
              onPositionChange={updateWindowPosition}
              onSizeChange={updateWindowSize}
            >
              {win.appId === 'Personalization' ? 
                <Personalization setWallpaper={setWallpaper} /> : 
                <AppToRender />
              }
            </Window>
          );
        })}
      </Desktop>

      {isStartMenuOpen && <StartMenu openApp={openApp} closeMenu={() => setStartMenuOpen(false)} />}
      {isDesksViewOpen && (
        <DesksView 
          desks={desks}
          currentDeskId={currentDeskId}
          windows={windows}
          wallpaper={wallpaper}
          onSwitchDesk={switchDesk}
          onAddDesk={addDesk}
          onRemoveDesk={removeDesk}
          onClose={() => setDesksViewOpen(false)}
        />
      )}
      
      <Taskbar
        onStartClick={() => { setStartMenuOpen(v => !v); setDesksViewOpen(false); }}
        onDesksClick={() => { setDesksViewOpen(v => !v); setStartMenuOpen(false); }}
        openApps={visibleWindows}
        onAppIconClick={focusApp}
        onAppIconMinimizeToggle={toggleMinimize}
      />
    </div>
  );
};

export default App;
