import { useState, useRef, useEffect } from 'react';
import { useOS } from '../../context/OSContext';
import { playSound } from '../../utils/sound';

const COLORS = [
  '#000000', '#7b7b7b', '#800000', '#808000', '#008000', '#008080', '#000080', '#800080', '#808040', '#004040', '#0080ff', '#004080', '#4000ff', '#804000',
  '#ffffff', '#c0c0c0', '#ff0000', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#ff00ff', '#ffff80', '#00ff80', '#80ffff', '#8080ff', '#ff8000', '#ff80ff'
];

export default function Paint() {
  const { state } = useOS();
  const [color, setColor] = useState('#000000');
  const [tool, setTool] = useState('brush'); // brush | eraser | bucket
  const [brushSize, setBrushSize] = useState(4);
  const canvasRef = useRef(null);
  const isDrawing = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });

  // Initialize canvas background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  }, []);

  const getCoordinates = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    
    // Factor in visual scaling vs internal coordinate resolution
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    // Support touch events
    if (e.touches && e.touches[0]) {
      return {
        x: Math.floor((e.touches[0].clientX - rect.left) * scaleX),
        y: Math.floor((e.touches[0].clientY - rect.top) * scaleY)
      };
    }
    return {
      x: Math.floor((e.clientX - rect.left) * scaleX),
      y: Math.floor((e.clientY - rect.top) * scaleY)
    };
  };

  const handleMouseDown = (e) => {
    const coords = getCoordinates(e);
    
    if (tool === 'bucket') {
      floodFill(coords.x, coords.y, color);
      return;
    }

    isDrawing.current = true;
    lastPos.current = coords;
  };

  const handleMouseMove = (e) => {
    if (!isDrawing.current) return;
    const coords = getCoordinates(e);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    ctx.beginPath();
    ctx.moveTo(lastPos.current.x, lastPos.current.y);
    ctx.lineTo(coords.x, coords.y);
    ctx.strokeStyle = tool === 'eraser' ? '#ffffff' : color;
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    lastPos.current = coords;
  };

  const stopDrawing = () => {
    isDrawing.current = false;
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'rjpaint_drawing.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  // BFS Flood Fill algorithm
  const floodFill = (startX, startY, fillColor) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    const imgData = ctx.getImageData(0, 0, width, height);
    const data = imgData.data;

    const startIdx = (startY * width + startX) * 4;
    const startR = data[startIdx];
    const startG = data[startIdx + 1];
    const startB = data[startIdx + 2];
    const startA = data[startIdx + 3];

    // Convert hex color to RGBA values
    const hex = fillColor.replace('#', '');
    const fillR = parseInt(hex.substring(0, 2), 16);
    const fillG = parseInt(hex.substring(2, 4), 16);
    const fillB = parseInt(hex.substring(4, 6), 16);
    const fillA = 255;

    // Avoid infinite loop if colors match
    if (startR === fillR && startG === fillG && startB === fillB && startA === fillA) return;

    // Use a flat coordinate index array as a queue to improve speed and memory
    const queue = [startX + startY * width];
    const visited = new Uint8Array(width * height);
    visited[startX + startY * width] = 1;

    while (queue.length > 0) {
      const current = queue.shift();
      const cx = current % width;
      const cy = Math.floor(current / width);
      const cIdx = current * 4;

      if (
        data[cIdx] === startR &&
        data[cIdx + 1] === startG &&
        data[cIdx + 2] === startB &&
        data[cIdx + 3] === startA
      ) {
        data[cIdx] = fillR;
        data[cIdx + 1] = fillG;
        data[cIdx + 2] = fillB;
        data[cIdx + 3] = fillA;

        // Add neighbors
        const neighbors = [];
        if (cx > 0) neighbors.push((cx - 1) + cy * width);
        if (cx < width - 1) neighbors.push((cx + 1) + cy * width);
        if (cy > 0) neighbors.push(cx + (cy - 1) * width);
        if (cy < height - 1) neighbors.push(cx + (cy + 1) * width);

        for (let i = 0; i < neighbors.length; i++) {
          const n = neighbors[i];
          if (!visited[n]) {
            visited[n] = 1;
            queue.push(n);
          }
        }
      }
    }

    ctx.putImageData(imgData, 0, 0);
  };

  return (
    <div className="paint-container">
      {/* Canvas Area */}
      <div className="paint-canvas-wrap">
        <canvas
          ref={canvasRef}
          width={620}
          height={380}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={handleMouseDown}
          onTouchMove={handleMouseMove}
          onTouchEnd={stopDrawing}
        />
      </div>

      {/* Toolbox Panel */}
      <div className="paint-toolbox">
        <div className="paint-tool-section">
          <div className="paint-section-label">Tools</div>
          <div className="paint-tools">
            <button
              className={`btn-retro tool-btn${tool === 'brush' ? ' active primary' : ''}`}
              onClick={() => { setTool('brush'); playSound('click', state.sound); }}
              title="Pencil / Brush Tool"
            >
              ✏️ Brush
            </button>
            <button
              className={`btn-retro tool-btn${tool === 'eraser' ? ' active primary' : ''}`}
              onClick={() => { setTool('eraser'); playSound('click', state.sound); }}
              title="Eraser Tool"
            >
              🧽 Eraser
            </button>
            <button
              className={`btn-retro tool-btn${tool === 'bucket' ? ' active primary' : ''}`}
              onClick={() => { setTool('bucket'); playSound('click', state.sound); }}
              title="Flood Fill Bucket"
            >
              🪣 Bucket
            </button>
          </div>
        </div>

        <div className="paint-tool-section">
          <div className="paint-section-label">Brush Size</div>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            {[2, 4, 8, 16].map(sz => (
              <button
                key={sz}
                className={`btn-retro size-btn${brushSize === sz ? ' active' : ''}`}
                style={{ width: 26, height: 26, minWidth: 26, padding: 0 }}
                onClick={() => { setBrushSize(sz); playSound('click', state.sound); }}
              >
                <div style={{
                  width: sz + 1,
                  height: sz + 1,
                  borderRadius: '50%',
                  background: 'var(--rj-text)',
                  margin: '0 auto'
                }} />
              </button>
            ))}
          </div>
        </div>

        <div className="paint-tool-section" style={{ flexGrow: 1 }}>
          <div className="paint-section-label">Color Palette</div>
          <div className="paint-palette">
            <div className="current-color-box" style={{ background: color }} title="Selected Color" />
            <div className="color-grid">
              {COLORS.map(c => (
                <div
                  key={c}
                  className={`color-swatch${color === c ? ' selected' : ''}`}
                  style={{ background: c }}
                  onClick={() => { setColor(c); playSound('click', state.sound); }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="paint-actions">
          <button className="btn-retro" onClick={() => { handleClear(); playSound('click', state.sound); }} title="Clear whole canvas">
            🧹 Clear
          </button>
          <button className="btn-retro primary" onClick={() => { handleDownload(); playSound('click', state.sound); }} title="Save drawing as PNG image">
            💾 Save PNG
          </button>
        </div>
      </div>
    </div>
  );
}
