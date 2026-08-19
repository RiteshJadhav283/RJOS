export function playSound(type, isSoundEnabled) {
  if (!isSoundEnabled) return;
  try {
    const theme = localStorage.getItem('rjos-theme') || 'retro';
    
    const soundMap = {
      boot: theme === 'xp' ? '/sounds/windows-xp-startup.mp3' : '/sounds/tada.mp3',
      shutdown: '/sounds/ShutDown.mp3',
      click: '/sounds/Button_Click.mp3',
      close: '/sounds/restore.mp3',
      error: '/sounds/erro.mp3',
      trash: '/sounds/recycle.mp3',
      menu: '/sounds/menu-command.mp3'
    };

    const src = soundMap[type];
    if (src) {
      const audio = new Audio(src);
      // Adjust volumes slightly so they are comfortable
      if (type === 'boot') audio.volume = 0.35;
      else if (type === 'shutdown') audio.volume = 0.35;
      else if (type === 'error') audio.volume = 0.30;
      else if (type === 'trash') audio.volume = 0.40;
      else audio.volume = 0.25;

      audio.play().catch(err => {
        // Safe catch for browsers blocking autoplay before user interaction
        console.warn('Audio autoplay blocked or failed:', err);
      });
    }
  } catch (err) {
    console.error('Sound playback error:', err);
  }
}
