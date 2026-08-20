import { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import { terminalCommands, person, skills } from '../../data/portfolioData';
import { Icons } from '../../components/Icons';
import MobileSoftKeys from '../MobileSoftKeys';

const INITIAL_LOGS = [
  "Microsoft Windows XP [Version 5.1.2600]",
  "(C) Copyright 1985-2001 Microsoft Corp.",
  "",
  "C:\\XP> whoami",
  `${person.name} — ${person.title} (${person.location})`,
  "",
  "C:\\XP> cat passion.txt",
  "Building things that solve real problems, hardware simulation & delightful web systems.",
  "",
  "Type 'help' or tap below to run commands."
];

export default function MobileTerminal({ onBack, onToggleMenu }) {
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [inputVal, setInputVal] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const handleRunCommand = (cmdText) => {
    const trimmed = cmdText.trim();
    if (!trimmed) return;

    if (trimmed.toLowerCase() === 'clear') {
      setLogs([]);
      setInputVal('');
      return;
    }

    let output = '';
    const cmdLower = trimmed.toLowerCase();

    if (terminalCommands[cmdLower]) {
      output = terminalCommands[cmdLower]();
    } else if (cmdLower === 'skills --list' || cmdLower === 'skills') {
      output = `FRONTEND:  ${skills.frontend.map(s => s.name).join(', ')}\nBACKEND:   ${skills.backend.map(s => s.name).join(', ')}\nDATABASE:  ${skills.database.map(s => s.name).join(', ')}`;
    } else if (cmdLower === 'neofetch') {
      output = `OS: RJOS XP Pocket Edition\nHost: Web Browser Runtime\nKernel: React 19.2 + Vite\nUptime: 100%\nShell: cmd.exe\nMemory: 512MB / 1024MB`;
    } else if (cmdLower === 'matrix') {
      output = `01001000 01100101 01101100 01101100 01101111\nWake up, Neo...\nThe Matrix has you... 🟢`;
    } else {
      output = `'${trimmed}' is not recognized as an internal or external command. Type 'help' for options.`;
    }

    setLogs((prev) => [...prev, `C:\\XP> ${trimmed}`, output, '']);
    setInputVal('');
  };

  return (
    <div className="mobile-view-container">
      {/* Retro Window Header */}
      <div className="mobile-window-header">
        <div className="mobile-header-title">
          <div style={{ width: 16, height: 16, display: 'flex', alignItems: 'center' }}>
            {Icons.terminal}
          </div>
          <span>C:\WINDOWS\system32\cmd.exe</span>
        </div>
        <div className="mobile-header-controls">
          <div className="retro-btn-box close" onClick={onBack}>×</div>
        </div>
      </div>

      {/* Terminal View Body */}
      <div className="mobile-view-body" style={{ padding: 8 }}>
        <div className="mobile-terminal-screen">
          <div className="terminal-scroll-area" ref={scrollRef}>
            {logs.map((line, idx) => (
              <div key={idx} style={{ color: line.startsWith('C:\\XP>') ? '#ffff55' : '#33ff33' }}>
                {line}
              </div>
            ))}
          </div>

          {/* Quick Tap Command Chips */}
          <div className="terminal-quick-chips">
            {['whoami', 'skills', 'projects', 'contact', 'neofetch', 'matrix', 'clear', 'help'].map((cmd) => (
              <button
                key={cmd}
                className="terminal-chip"
                onClick={() => handleRunCommand(cmd)}
                type="button"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Input Prompt */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleRunCommand(inputVal);
            }}
            style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, borderTop: '1px solid #223344', paddingTop: 6 }}
          >
            <span style={{ color: '#ffff55', fontSize: 11 }}>C:\XP&gt;</span>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="type command..."
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                color: '#33ff33',
                fontFamily: 'inherit',
                fontSize: 12,
                outline: 'none'
              }}
              autoCapitalize="none"
              autoCorrect="off"
            />
            <button
              type="submit"
              style={{ background: '#1a2636', border: '1px solid #33ff33', color: '#33ff33', borderRadius: 4, padding: '2px 6px', cursor: 'pointer' }}
            >
              <Send size={12} />
            </button>
          </form>
        </div>
      </div>

      <MobileSoftKeys
        leftLabel="Menu"
        rightLabel="Back"
        onLeftClick={onToggleMenu}
        onRightClick={onBack}
        onHomeClick={onBack}
      />
    </div>
  );
}
