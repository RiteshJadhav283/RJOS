import { useState, useEffect } from 'react';
import { useOS } from '../../context/OSContext';
import { getFS, saveFS } from '../../utils/fs';

export default function Notepad({ windowId }) {
  const { state, dispatch } = useOS();
  const [content, setContent] = useState('');
  const [fileName, setFileName] = useState('');
  const [folderPath, setFolderPath] = useState('Documents'); // Default directory for new files
  const [isSaving, setIsSaving] = useState(false);
  const [saveName, setSaveName] = useState('');

  const win = state.windows[windowId];
  const params = win?.params;

  // Load file content when window params change
  useEffect(() => {
    if (params && params.file) {
      const fs = getFS();
      const folder = fs.children[params.path];
      if (folder && folder.children[params.file]) {
        setContent(folder.children[params.file].content);
        setFileName(params.file);
        setFolderPath(params.path);
        setSaveName(params.file);
      }
    } else {
      setContent('');
      setFileName('');
      setFolderPath('Documents');
      setSaveName('');
    }
  }, [params]);

  const handleNew = () => {
    setContent('');
    setFileName('');
    setSaveName('');
    setIsSaving(false);
  };

  const handleSaveClick = () => {
    if (fileName) {
      // Save directly
      saveFile(folderPath, fileName, content);
    } else {
      // Prompt for filename
      setSaveName('untitled.txt');
      setIsSaving(true);
    }
  };

  const saveFile = (folder, name, fileContent) => {
    const fs = getFS();
    if (!fs.children[folder]) {
      fs.children[folder] = { type: 'dir', children: {} };
    }
    fs.children[folder].children[name] = { type: 'file', content: fileContent };
    saveFS(fs);
    
    setFileName(name);
    setFolderPath(folder);
    setIsSaving(false);

    // Notify user
    dispatch({
      type: 'ADD_NOTIFICATION',
      notification: {
        title: 'Notepad',
        message: `File '${name}' saved successfully to ${folder}.`,
        duration: 3000
      }
    });

    import('../../utils/sound').then(({ playSound }) => playSound('click', state.sound));
  };

  const handleSaveSubmit = (e) => {
    e.preventDefault();
    if (!saveName.trim()) return;
    
    let formattedName = saveName.trim();
    if (!formattedName.endsWith('.txt')) {
      formattedName += '.txt';
    }
    saveFile(folderPath, formattedName, content);
  };

  return (
    <div className="notepad-container">
      {/* File Action Menu */}
      <div className="notepad-menu">
        <button className="notepad-menu-btn" onClick={handleNew}>New</button>
        <button className="notepad-menu-btn" onClick={handleSaveClick}>Save</button>
        <div style={{ flexGrow: 1 }} />
        <div className="notepad-status">
          {fileName ? `📄 ${folderPath}/${fileName}` : '📝 New File'}
        </div>
      </div>

      {/* Editor Content */}
      <div className="notepad-body">
        <textarea
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder="Type your notes here..."
          className="notepad-textarea"
          spellCheck={false}
          aria-label="Notepad text area"
        />
      </div>

      {/* Retro Save Dialog Overlay */}
      {isSaving && (
        <div className="notepad-save-dialog">
          <div className="notepad-dialog-box">
            <div className="notepad-dialog-header">Save File</div>
            <form onSubmit={handleSaveSubmit} className="notepad-dialog-body">
              <label htmlFor="save-file-name" style={{ fontSize: 11, display: 'block', marginBottom: 4 }}>
                Enter File Name:
              </label>
              <input
                id="save-file-name"
                type="text"
                value={saveName}
                onChange={e => setSaveName(e.target.value)}
                className="input-retro"
                required
                autoFocus
                style={{ marginBottom: 12 }}
              />
              <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                <button type="submit" className="btn-retro primary">Save</button>
                <button type="button" className="btn-retro" onClick={() => setIsSaving(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
