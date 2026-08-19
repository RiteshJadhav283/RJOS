import { useState, useEffect, useRef } from 'react';
import { useOS } from '../../context/OSContext';

const SONGS = [
  {
    id: 'adventure',
    title: '8-Bit Adventure',
    genre: 'Chiptune / Retro RPG',
    tempo: 130,
    // Notes: { note: midi/freq, length: beats, type: 'lead' | 'bass' }
    sequence: [
      // Step 0-15 (Measure 1)
      { step: 0, lead: 523.25, bass: 130.81 }, // C5, C3
      { step: 2, lead: 587.33 },               // D5
      { step: 4, lead: 659.25, bass: 164.81 }, // E5, E3
      { step: 6, lead: 698.46 },               // F5
      { step: 8, lead: 783.99, bass: 196.00 }, // G5, G3
      { step: 10, lead: 698.46 },              // F5
      { step: 12, lead: 659.25, bass: 164.81 },// E5, E3
      { step: 14, lead: 587.33 },              // D5
      // Step 16-31 (Measure 2)
      { step: 16, lead: 440.00, bass: 110.00 },// A4, A2
      { step: 18, lead: 493.88 },              // B4
      { step: 20, lead: 523.25, bass: 130.81 },// C5, C3
      { step: 22, lead: 587.33 },              // D5
      { step: 24, lead: 659.25, bass: 146.83 },// E5, D3
      { step: 26, lead: 523.25 },              // C5
      { step: 28, lead: 587.33, bass: 196.00 },// D5, G3
      { step: 30, lead: 493.88 },              // B4
    ]
  },
  {
    id: 'dreams',
    title: 'Neon Dreams',
    genre: 'Synthwave / Ambient',
    tempo: 100,
    sequence: [
      // Measure 1 (Am)
      { step: 0, lead: 440.00, bass: 110.00 }, // A4, A2
      { step: 4, lead: 523.25, bass: 130.81 }, // C5, C3
      { step: 8, lead: 587.33, bass: 110.00 }, // D5, A2
      { step: 12, lead: 659.25, bass: 130.81 },// E5, C3
      // Measure 2 (F)
      { step: 16, lead: 698.46, bass: 87.31 }, // F5, F2
      { step: 20, lead: 659.25, bass: 130.81 },// E5, C3
      { step: 24, lead: 587.33, bass: 87.31 }, // D5, F2
      { step: 28, lead: 523.25, bass: 130.81 },// C5, C3
      // Measure 3 (C)
      { step: 32, lead: 523.25, bass: 130.81 }, // C5, C3
      { step: 36, lead: 587.33, bass: 196.00 }, // D5, G3
      { step: 40, lead: 659.25, bass: 130.81 }, // E5, C3
      { step: 44, lead: 783.99, bass: 196.00 }, // G5, G3
      // Measure 4 (G)
      { step: 48, lead: 783.99, bass: 98.00 },  // G5, G2
      { step: 52, lead: 698.46, bass: 146.83 }, // F5, D3
      { step: 56, lead: 659.25, bass: 98.00 },  // E5, G2
      { step: 60, lead: 587.33, bass: 146.83 }, // D5, D3
    ]
  }
];

export default function MediaPlayer() {
  const { state } = useOS();
  const [songIdx, setSongIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(50); // 0 - 100
  const [timeStr, setTimeStr] = useState('00:00');

  const song = SONGS[songIdx];
  const audioCtxRef = useRef(null);
  const gainNodeRef = useRef(null);
  const analyserRef = useRef(null);
  const activeOscillators = useRef([]);
  const schedulerTimer = useRef(null);

  const nextStepTime = useRef(0);
  const currentStep = useRef(0);
  const isPlayingRef = useRef(isPlaying);
  const volumeRef = useRef(volume);

  const visualizerContainerRef = useRef(null);
  const visualizerLoop = useRef(null);

  // Sync refs for audio callbacks
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    volumeRef.current = volume;
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.setValueAtTime(volume / 200, audioCtxRef.current?.currentTime || 0); // divide by 200 to keep it gentle
    }
  }, [volume]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  const initAudio = () => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
      
      gainNodeRef.current = audioCtxRef.current.createGain();
      gainNodeRef.current.gain.setValueAtTime(volumeRef.current / 200, audioCtxRef.current.currentTime);
      
      analyserRef.current = audioCtxRef.current.createAnalyser();
      analyserRef.current.fftSize = 64; // Small size for visualizer bands
      
      gainNodeRef.current.connect(analyserRef.current);
      analyserRef.current.connect(audioCtxRef.current.destination);
    }

    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  };

  const playOscillator = (freq, type, startTime, duration) => {
    if (!audioCtxRef.current || !gainNodeRef.current) return;
    const ctx = audioCtxRef.current;
    
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    
    // Smooth ADSR Envelope
    oscGain.gain.setValueAtTime(0, startTime);
    oscGain.gain.linearRampToValueAtTime(type === 'triangle' ? 0.35 : 0.18, startTime + 0.02);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration - 0.02);
    
    osc.connect(oscGain);
    oscGain.connect(gainNodeRef.current);
    
    osc.start(startTime);
    osc.stop(startTime + duration);
    
    activeOscillators.current.push(osc);
    // clean up reference
    setTimeout(() => {
      activeOscillators.current = activeOscillators.current.filter(o => o !== osc);
    }, (startTime + duration - ctx.currentTime) * 1000 + 500);
  };

  const scheduleNextStep = () => {
    if (!isPlayingRef.current || !audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    
    const secondsPerBeat = 60.0 / song.tempo;
    const secondsPerStep = secondsPerBeat / 4; // 16th notes
    const scheduleAheadTime = 0.1; // schedule 100ms in advance
    
    while (nextStepTime.current < ctx.currentTime + scheduleAheadTime) {
      const stepTime = nextStepTime.current;
      const totalSteps = song.id === 'dreams' ? 64 : 32;
      const stepIndex = currentStep.current % totalSteps;
      
      // Find note in sequence
      const note = song.sequence.find(n => n.step === stepIndex);
      
      if (note) {
        if (note.lead) {
          playOscillator(note.lead, 'triangle', stepTime, secondsPerStep * 3);
        }
        if (note.bass) {
          playOscillator(note.bass, 'sawtooth', stepTime, secondsPerStep * 4);
        }
      }
      
      // Step increment
      nextStepTime.current += secondsPerStep;
      currentStep.current++;

      // Update timing display
      const elapsedBeats = Math.floor((currentStep.current - 1) / 4);
      const min = String(Math.floor(elapsedBeats / 60)).padStart(2, '0');
      const sec = String(elapsedBeats % 60).padStart(2, '0');
      setTimeStr(`${min}:${sec}`);
    }
  };

  const startAudio = () => {
    initAudio();
    setIsPlaying(true);
    isPlayingRef.current = true;
    
    currentStep.current = 0;
    nextStepTime.current = audioCtxRef.current.currentTime + 0.05;
    
    schedulerTimer.current = setInterval(scheduleNextStep, 25);
    startVisualizer();
  };

  const stopAudio = () => {
    setIsPlaying(false);
    isPlayingRef.current = false;
    
    if (schedulerTimer.current) {
      clearInterval(schedulerTimer.current);
      schedulerTimer.current = null;
    }
    
    activeOscillators.current.forEach(osc => {
      try { osc.stop(); } catch (e) {}
    });
    activeOscillators.current = [];
    
    if (visualizerLoop.current) {
      cancelAnimationFrame(visualizerLoop.current);
      visualizerLoop.current = null;
    }
    
    setTimeStr('00:00');
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  const handleNext = () => {
    stopAudio();
    setSongIdx(prev => (prev + 1) % SONGS.length);
    setTimeout(() => {
      startAudio();
    }, 100);
  };

  const handlePrev = () => {
    stopAudio();
    setSongIdx(prev => (prev - 1 + SONGS.length) % SONGS.length);
    setTimeout(() => {
      startAudio();
    }, 100);
  };

  // Spectrum visualizer loop (direct DOM manipulation for performance)
  const startVisualizer = () => {
    if (visualizerLoop.current) return;
    
    const bars = visualizerContainerRef.current?.querySelectorAll('.vis-bar');
    if (!bars || bars.length === 0) return;
    
    const bufferLength = analyserRef.current?.frequencyBinCount || 0;
    const dataArray = new Uint8Array(bufferLength);
    
    const draw = () => {
      if (!isPlayingRef.current) return;
      visualizerLoop.current = requestAnimationFrame(draw);
      
      if (analyserRef.current) {
        analyserRef.current.getByteFrequencyData(dataArray);
        bars.forEach((bar, i) => {
          // Map frequency data index to bar index
          const valIndex = Math.floor((i / bars.length) * (dataArray.length / 2));
          const val = dataArray[valIndex] || 0;
          const pct = Math.min(100, Math.floor((val / 255) * 100));
          bar.style.height = `${Math.max(5, pct)}%`;
        });
      }
    };
    
    visualizerLoop.current = requestAnimationFrame(draw);
  };

  return (
    <div className="media-player">
      {/* Visualizer and Song Details */}
      <div className="player-display">
        <div className="song-details">
          <div className="song-title">{song.title}</div>
          <div className="song-genre">{song.genre} · {song.tempo} BPM</div>
          <div className="song-time">{timeStr}</div>
        </div>
        
        {/* Real-time spectrum visualizer */}
        <div className="player-visualizer" ref={visualizerContainerRef}>
          {Array.from({ length: 16 }).map((_, i) => (
            <div key={i} className="vis-bar-wrapper">
              <div className="vis-bar" style={{ height: '5%' }} />
            </div>
          ))}
        </div>
      </div>

      {/* Track info bar */}
      <div className="player-trackbar">
        <div className="player-slider">
          <div className="player-slider-thumb" style={{ left: isPlaying ? `${(currentStep.current % (song.id === 'dreams' ? 64 : 32)) * (100 / (song.id === 'dreams' ? 64 : 32))}%` : '0%' }} />
        </div>
      </div>

      {/* Control Buttons & Volume */}
      <div className="player-controls">
        <div className="btn-group-retro">
          <button className="btn-retro" onClick={handlePrev} title="Previous Song">
            ⏮
          </button>
          <button className={`btn-retro primary ${isPlaying ? 'pressed' : ''}`} onClick={togglePlay} title={isPlaying ? 'Pause' : 'Play'}>
            {isPlaying ? '⏸' : '▶'}
          </button>
          <button className="btn-retro" onClick={stopAudio} title="Stop">
            ■
          </button>
          <button className="btn-retro" onClick={handleNext} title="Next Song">
            ⏭
          </button>
        </div>
        
        {/* Volume controls */}
        <div className="player-volume">
          <span style={{ fontSize: 10 }}>🔊</span>
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={e => setVolume(Number(e.target.value))}
            className="volume-slider"
            aria-label="Volume slider"
          />
          <span style={{ fontSize: 10, width: 22, textAlign: 'right', display: 'inline-block' }}>{volume}%</span>
        </div>
      </div>
    </div>
  );
}
