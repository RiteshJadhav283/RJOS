const DEFAULT_FS = {
  name: 'root',
  type: 'dir',
  children: {
    'Documents': {
      type: 'dir',
      children: {
        'todo.txt': { type: 'file', content: '• Polish portfolio design\n• Expand technical skills showcase\n• Write retro chiptunes\n• Apply for exciting opportunities!' },
        'welcome.txt': { type: 'file', content: 'Welcome to RJOS! A retro OS developer portfolio built with React and Vite.\n\nCreated by Ritesh Jadhav.' }
      }
    },
    'Notes': {
      type: 'dir',
      children: {
        'why-retro.txt': { type: 'file', content: 'Retro operating systems recall a time when software felt tangible. The chunky borders, pixel icons, and responsive desktop metaphors remind us of the sheer magic of early computing. That is why I built RJOS!' }
      }
    }
  }
};

export function getFS() {
  const stored = localStorage.getItem('rjos-fs');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error('Error parsing files:', e);
    }
  }
  localStorage.setItem('rjos-fs', JSON.stringify(DEFAULT_FS));
  return DEFAULT_FS;
}

export function saveFS(fs) {
  localStorage.setItem('rjos-fs', JSON.stringify(fs));
}
