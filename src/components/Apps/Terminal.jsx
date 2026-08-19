import { useState, useRef, useEffect } from 'react';
import { terminalCommands, person } from '../../data/portfolioData';
import { useWindowManager } from '../../hooks/useWindowManager';

const WELCOME = [
  { text: `RJOS Terminal v1.0.0 — ${person.name}`, type: 'sys' },
  { text: `Type 'help' for available commands.`, type: 'sys' },
  { text: '', type: 'sys' },
];

export default function Terminal() {
  const [lines, setLines] = useState(WELCOME);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [matrixActive, setMatrixActive] = useState(false);
  const inputRef = useRef();
  const outputRef = useRef();
  const matrixCanvasRef = useRef(null);
  const { openWindow } = useWindowManager();

  useEffect(() => {
    outputRef.current?.scrollTo(0, outputRef.current.scrollHeight);
  }, [lines]);

  // Matrix falling rain animation loop
  useEffect(() => {
    if (!matrixActive) return;
    const canvas = matrixCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;

    const fontSize = 12;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array(columns).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#0f0';
      ctx.font = `${fontSize}px Courier New`;

      for (let i = 0; i < drops.length; i++) {
        const char = String.fromCharCode(33 + Math.floor(Math.random() * 93));
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillText(char, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 33);

    const handleExit = () => {
      setMatrixActive(false);
    };

    canvas.addEventListener('click', handleExit);
    const exitOnKeyDown = (e) => {
      e.stopPropagation();
      handleExit();
    };
    window.addEventListener('keydown', exitOnKeyDown);

    return () => {
      clearInterval(interval);
      window.removeEventListener('keydown', exitOnKeyDown);
    };
  }, [matrixActive]);

  const runCommand = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory(h => [raw, ...h]);
    setHistIdx(-1);

    // Add the command line
    setLines(prev => [...prev, { text: `C:\\> ${raw}`, type: 'cmd' }]);

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1).join(' ');

    if (cmd === 'clear') {
      setLines(WELCOME);
      return;
    }

    if (cmd === 'matrix') {
      setMatrixActive(true);
      return;
    }

    // Special: sudo hire-me opens contact
    if (cmd === 'sudo' && parts[1]?.toLowerCase() === 'hire-me') {
      const response = terminalCommands['sudo hire-me']();
      const responseLines = response.split('\n').map(t => ({ text: t, type: 'res' }));
      setLines(prev => [...prev, ...responseLines, { text: '', type: 'sys' }]);
      setTimeout(() => openWindow('contact'), 1500);
      return;
    }

    if (cmd === 'cowsay') {
      const text = args || 'Moo!';
      const border = '-'.repeat(text.length + 2);
      const cow = `
 /${border}\\
 | ${text} |
 \\${border}/
        \\   ^__^
         \\  (oo)\\_______
            (__)\\       )\\/\\
                ||----w |
                ||     ||
      `;
      const cowLines = cow.split('\n').map(t => ({ text: t, type: 'res' }));
      setLines(prev => [...prev, ...cowLines, { text: '', type: 'sys' }]);
      return;
    }

    if (cmd === 'neofetch' || cmd === 'sysinfo') {
      const specs = `
       .---.        OS: RJOS v1.0.0
      /     \\       Kernel: RetroCoreJS 1.0.2
      | () () |      Uptime: 2 mins
       \\  ^  /       Shell: RJ-Bash v1.0
        |||||        CPU: Virtual React Core
        |||||        Memory: 256MB / 1024MB (Simulated)
      `;
      const specsLines = specs.split('\n').map(t => ({ text: t, type: 'res' }));
      setLines(prev => [...prev, ...specsLines, { text: '', type: 'sys' }]);
      return;
    }

    const handler = terminalCommands[cmd];
    if (handler) {
      const result = handler();
      if (result === '__CLEAR__') {
        setLines(WELCOME);
        return;
      }
      const resultLines = result.split('\n').map(t => ({ text: t, type: 'res' }));
      setLines(prev => [...prev, ...resultLines, { text: '', type: 'sys' }]);
    } else {
      setLines(prev => [
        ...prev,
        { text: `'${cmd}' is not recognized as a command.`, type: 'err' },
        { text: `Type 'help' for a list of commands.`, type: 'sys' },
        { text: '', type: 'sys' },
      ]);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      runCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const newIdx = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(newIdx);
      if (history[newIdx]) setInput(history[newIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const newIdx = Math.max(histIdx - 1, -1);
      setHistIdx(newIdx);
      setInput(newIdx === -1 ? '' : history[newIdx]);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      // Tab completion (including new commands)
      const allCmds = [...Object.keys(terminalCommands), 'matrix', 'cowsay', 'neofetch', 'sysinfo'];
      const match = allCmds.find(c => c.startsWith(input));
      if (match) setInput(match);
    }
  };

  return (
    <div className="terminal-body" onClick={() => inputRef.current?.focus()}>
      {matrixActive && (
        <canvas
          ref={matrixCanvasRef}
          style={{
            position: 'absolute',
            inset: 0,
            background: '#000',
            zIndex: 1000,
            cursor: 'pointer'
          }}
        />
      )}

      <div className="term-output" ref={outputRef}>
        {lines.map((line, i) => (
          <div key={i} className={`term-line ${line.type}`}>
            {line.text}
          </div>
        ))}
      </div>

      <div className="term-prompt">
        <span className="term-prompt-label">C:\&gt;&nbsp;</span>
        <input
          ref={inputRef}
          className="term-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          spellCheck={false}
          autoComplete="off"
          aria-label="Terminal input"
        />
      </div>
    </div>
  );
}
