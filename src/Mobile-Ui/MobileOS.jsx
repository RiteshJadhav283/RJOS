import { useState } from 'react';
import MobileHeader from './MobileHeader';
import MobileLockScreen from './MobileLockScreen';
import MobileHomeScreen from './MobileHomeScreen';
import MobileStartMenu from './MobileStartMenu';
import MobileAbout from './screens/MobileAbout';
import MobileResume from './screens/MobileResume';
import MobileProjects from './screens/MobileProjects';
import MobileProjectDetail from './screens/MobileProjectDetail';
import MobileSkills from './screens/MobileSkills';
import MobileExperience from './screens/MobileExperience';
import MobileTerminal from './screens/MobileTerminal';
import MobileContact from './screens/MobileContact';
import MobileClippy from './screens/MobileClippy';
import MobilePlayground from './screens/MobilePlayground';
import MobileSettings from './screens/MobileSettings';
import MobileLegacyMode from './screens/MobileLegacyMode';
import './mobile.css';

export default function MobileOS({ onSwitchToDesktop }) {
  const [isLocked, setIsLocked] = useState(true);
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'about' | 'resume' | 'projects' | 'project-detail' | 'skills' | 'experience' | 'contact' | 'terminal' | 'playground' | 'settings' | 'clippy' | 'legacy'
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
  const [selectedWallpaper, setSelectedWallpaper] = useState('/bliss.jpg');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [crtEnabled, setCrtEnabled] = useState(false);

  // Play sound helper
  const playSound = (soundName) => {
    if (!soundEnabled) return;
    try {
      const audio = new Audio(`/sounds/${soundName}.mp3`);
      audio.volume = 0.35;
      audio.play().catch(() => {});
    } catch {}
  };

  // Unlock phone
  const handleUnlock = () => {
    playSound('windows-xp-startup');
    setIsLocked(false);
    setCurrentView('home');
  };

  // Lock phone
  const handleLock = () => {
    playSound('Button_Click');
    setIsLocked(true);
    setIsStartMenuOpen(false);
  };

  // Navigation router
  const handleOpenApp = (appId) => {
    playSound('menu-command');
    if (appId === 'clippy') {
      setCurrentView('clippy');
      return;
    }
    setCurrentView(appId);
  };

  const handleSelectProject = (projectId) => {
    playSound('Button_Click');
    setSelectedProjectId(projectId);
    setCurrentView('project-detail');
  };

  const handleBackToHome = () => {
    playSound('Button_Click');
    if (currentView === 'project-detail') {
      setCurrentView('projects');
    } else {
      setCurrentView('home');
    }
  };

  const toggleStartMenu = () => {
    playSound('Button_Click');
    setIsStartMenuOpen(!isStartMenuOpen);
  };

  return (
    <div className={`mobile-os-wrapper ${crtEnabled ? 'crt-screen' : ''}`}>
      {/* Background Wallpaper */}
      <div 
        className="mobile-os-wallpaper" 
        style={{ backgroundImage: `url(${selectedWallpaper})` }} 
      />

      <div className="mobile-os-content-layer">
        {/* Status Bar */}
        <MobileHeader title={isLocked ? 'XP LOCK' : 'XP POCKET'} />

        {/* Dynamic Screen View */}
        {isLocked ? (
          <MobileLockScreen
            onUnlock={handleUnlock}
            onOpenContact={() => {
              setIsLocked(false);
              setCurrentView('contact');
            }}
          />
        ) : (
          <>
            {currentView === 'home' && (
              <MobileHomeScreen
                onOpenApp={handleOpenApp}
                onToggleMenu={toggleStartMenu}
                onOpenClippy={() => setCurrentView('clippy')}
              />
            )}

            {currentView === 'about' && (
              <MobileAbout
                onBack={handleBackToHome}
                onNavigate={handleOpenApp}
                onToggleMenu={toggleStartMenu}
              />
            )}

            {currentView === 'resume' && (
              <MobileResume
                onBack={handleBackToHome}
                onToggleMenu={toggleStartMenu}
                soundEnabled={soundEnabled}
              />
            )}

            {currentView === 'projects' && (
              <MobileProjects
                onBack={handleBackToHome}
                onSelectProject={handleSelectProject}
                onToggleMenu={toggleStartMenu}
              />
            )}

            {currentView === 'project-detail' && (
              <MobileProjectDetail
                projectId={selectedProjectId}
                onBack={handleBackToHome}
                onToggleMenu={toggleStartMenu}
              />
            )}

            {currentView === 'skills' && (
              <MobileSkills
                onBack={handleBackToHome}
                onToggleMenu={toggleStartMenu}
              />
            )}

            {currentView === 'experience' && (
              <MobileExperience
                onBack={handleBackToHome}
                onToggleMenu={toggleStartMenu}
              />
            )}

            {currentView === 'terminal' && (
              <MobileTerminal
                onBack={handleBackToHome}
                onToggleMenu={toggleStartMenu}
              />
            )}

            {currentView === 'contact' && (
              <MobileContact
                onBack={handleBackToHome}
                onToggleMenu={toggleStartMenu}
              />
            )}

            {currentView === 'clippy' && (
              <MobileClippy
                onBack={handleBackToHome}
                onNavigate={handleOpenApp}
                onToggleMenu={toggleStartMenu}
              />
            )}

            {currentView === 'playground' && (
              <MobilePlayground
                onBack={handleBackToHome}
                onToggleMenu={toggleStartMenu}
              />
            )}

            {currentView === 'legacy' && (
              <MobileLegacyMode
                onBack={handleBackToHome}
                onNavigate={handleOpenApp}
                onToggleMenu={toggleStartMenu}
              />
            )}

            {currentView === 'settings' && (
              <MobileSettings
                onBack={handleBackToHome}
                onToggleMenu={toggleStartMenu}
                onLock={handleLock}
                onSwitchToDesktop={onSwitchToDesktop}
                soundEnabled={soundEnabled}
                setSoundEnabled={setSoundEnabled}
                selectedWallpaper={selectedWallpaper}
                setSelectedWallpaper={setSelectedWallpaper}
                crtEnabled={crtEnabled}
                setCrtEnabled={setCrtEnabled}
              />
            )}

            {/* XP Start Menu Drawer */}
            <MobileStartMenu
              isOpen={isStartMenuOpen}
              onClose={() => setIsStartMenuOpen(false)}
              onSelectApp={handleOpenApp}
              onLock={handleLock}
            />
          </>
        )}
      </div>

      {crtEnabled && <div className="crt-overlay" />}
    </div>
  );
}
