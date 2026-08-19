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
  const inputRef = useRef();
  const outputRef = useRef();
  const { openWindow } = useWindowManager();

  useEffect(() => {
    outputRef.current?.scrollTo(0, outputRef.current.scrollHeight);
  }, [lines]);

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    setHistory(h => [cmd, ...h]);
    setHistIdx(-1);

    // Add the command line
    setLines(prev => [...prev, { text: `C:\\> ${raw}`, type: 'cmd' }]);

    if (cmd === 'clear') {
      setLines(WELCOME);
      return;
    }

    // Special: sudo hire-me opens contact
    if (cmd === 'sudo hire-me') {
      const response = terminalCommands['sudo hire-me']();
      const responseLines = response.split('\n').map(t => ({ text: t, type: 'res' }));
      setLines(prev => [...prev, ...responseLines, { text: '', type: 'sys' }]);
      setTimeout(() => openWindow('contact'), 1500);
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
      // Tab completion
      const cmds = Object.keys(terminalCommands);
      const match = cmds.find(c => c.startsWith(input));
      if (match) setInput(match);
    }
  };

  return (
    <div className="terminal-body" onClick={() => inputRef.current?.focus()}>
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
