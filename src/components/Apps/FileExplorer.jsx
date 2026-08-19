import { useState, useEffect } from 'react';
import { useOS } from '../../context/OSContext';
import { useWindowManager } from '../../hooks/useWindowManager';
import { getFS } from '../../utils/fs';
import { projects } from '../../data/portfolioData';
import { playSound } from '../../utils/sound';

export default function FileExplorer() {
  const { state } = useOS();
  const { openWindow } = useWindowManager();
  const [currentPath, setCurrentPath] = useState(['C:']); // Breadcrumb path
  const [items, setItems] = useState([]);

  // Fetch directory items on path change
  useEffect(() => {
    const fs = getFS();
    
    // Root level C:\
    if (currentPath.length === 1) {
      const rootItems = [
        { name: 'Documents', type: 'dir', pathKey: 'Documents' },
        { name: 'Notes', type: 'dir', pathKey: 'Notes' },
        { name: 'Projects', type: 'dir', pathKey: 'Projects' },
        { name: 'Trash', type: 'dir', pathKey: 'Trash' }
      ];
      setItems(rootItems);
      return;
    }

    const currentFolder = currentPath[1];

    if (currentFolder === 'Projects') {
      // Map portfolio projects as virtual files
      const projectFiles = projects.map(p => ({
        name: `${p.shortName}.project`,
        type: 'project',
        projectData: p
      }));
      setItems(projectFiles);
    } else if (currentFolder === 'Trash') {
      setItems([]);
    } else {
      // Get directory children from simulated filesystem
      const folder = fs.children[currentFolder];
      if (folder && folder.children) {
        const fileItems = Object.keys(folder.children).map(name => ({
          name,
          type: folder.children[name].type,
          pathKey: currentFolder
        }));
        setItems(fileItems);
      } else {
        setItems([]);
      }
    }
  }, [currentPath]);

  const handleDoubleClick = (item) => {
    playSound('click', state.sound);
    if (item.type === 'dir') {
      setCurrentPath([...currentPath, item.name]);
    } else if (item.type === 'file') {
      // Open file in Notepad
      openWindow('notepad', { file: item.name, path: item.pathKey });
    } else if (item.type === 'project') {
      if (item.projectData?.demo && item.projectData.demo.startsWith('http')) {
        openWindow('browser', { url: item.projectData.demo, title: `Internet Explorer — ${item.projectData.shortName}` });
      } else {
        openWindow('mywork');
      }
    }
  };

  const handleBack = () => {
    if (currentPath.length > 1) {
      playSound('click', state.sound);
      setCurrentPath(currentPath.slice(0, -1));
    }
  };

  return (
    <div className="explorer-container">
      {/* Address / Toolbar */}
      <div className="explorer-toolbar">
        <button
          className="btn-retro"
          onClick={handleBack}
          disabled={currentPath.length === 1}
          style={{ height: 22, minWidth: 40, padding: 0 }}
          title="Back"
        >
          ⬆ Up
        </button>
        <div className="explorer-address-bar">
          <span style={{ fontSize: 10, color: 'var(--rj-text-muted)', marginRight: 4 }}>Address:</span>
          <input
            type="text"
            readOnly
            value={currentPath.join('\\')}
            className="input-retro explorer-address-input"
            aria-label="File explorer address"
          />
        </div>
      </div>

      <div className="explorer-layout">
        {/* Sidebar directory tree */}
        <div className="explorer-sidebar">
          <div className="tree-item root" onClick={() => { playSound('click', state.sound); setCurrentPath(['C:']); }}>
            💻 C:\
          </div>
          <div style={{ paddingLeft: 12 }}>
            {['Documents', 'Notes', 'Projects', 'Trash'].map(dir => (
              <div
                key={dir}
                className={`tree-item${currentPath[1] === dir ? ' active' : ''}`}
                onClick={() => { playSound('click', state.sound); setCurrentPath(['C:', dir]); }}
              >
                📁 {dir}
              </div>
            ))}
          </div>
        </div>

        {/* Main Grid View */}
        <div className="explorer-main">
          {items.length === 0 ? (
            <div className="explorer-empty">This folder is empty.</div>
          ) : (
            <div className="explorer-grid">
              {items.map(item => {
                let iconContent = null;
                if (item.type === 'project' && item.projectData) {
                  if (item.projectData.thumb) {
                    iconContent = (
                      <div className="explorer-project-thumb-wrap">
                        <img
                          src={item.projectData.thumb}
                          alt={item.projectData.name}
                          className="explorer-project-thumb-img"
                        />
                      </div>
                    );
                  } else {
                    iconContent = (
                      <div className="explorer-project-thumb-wrap" style={{ background: item.projectData.color || '#1a3a6c' }}>
                        <span style={{ fontSize: 28 }}>{item.projectData.emoji || '⚡'}</span>
                      </div>
                    );
                  }
                } else if (item.type === 'file') {
                  iconContent = <span className="explorer-grid-icon">📄</span>;
                } else {
                  iconContent = <span className="explorer-grid-icon">📁</span>;
                }

                return (
                  <div
                    key={item.name}
                    className={`explorer-grid-item${item.type === 'project' ? ' project-item' : ''}`}
                    onClick={() => playSound('click', state.sound)}
                    onDoubleClick={() => handleDoubleClick(item)}
                    onTouchEnd={() => handleDoubleClick(item)}
                    tabIndex={0}
                    role="button"
                    aria-label={`Open ${item.name}`}
                    onKeyDown={e => e.key === 'Enter' && handleDoubleClick(item)}
                  >
                    {iconContent}
                    <span className="explorer-grid-label">{item.name}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
