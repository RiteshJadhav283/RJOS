import { useState, useRef } from 'react';
import { useOS } from '../../context/OSContext';
import { person } from '../../data/portfolioData';

const PRESET_SUBJECTS = [
  "💼 Project Collaboration",
  "🚀 Job / Internship Opportunity",
  "☕ Quick Tech Chat",
  "🛠️ Freelance Inquiry"
];

function formatFileSize(bytes) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

export default function Contact() {
  const { state } = useOS();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [attachedFile, setAttachedFile] = useState(null);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError(null);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(person.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSelectPreset = (preset) => {
    setForm((prev) => ({ ...prev, subject: preset }));
    if (error) setError(null);
  };

  const handleFileClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // Formspree free allows up to 10MB
      if (file.size > 10 * 1024 * 1024) {
        setError("File size exceeds 10 MB limit.");
        return;
      }
      setAttachedFile(file);
      setError(null);
    }
  };

  const handleRemoveAttachment = () => {
    setAttachedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClear = () => {
    setForm({ name: '', email: '', subject: '', message: '' });
    setAttachedFile(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill out your Name, Email Address, and Message before sending.");
      return;
    }

    setSending(true);
    setError(null);

    try {
      let response;

      if (attachedFile) {
        // Multi-part Form Data for real file attachment upload
        const formData = new FormData();
        formData.append('name', form.name.trim());
        formData.append('email', form.email.trim());
        formData.append('subject', form.subject.trim() || `Portfolio Inquiry from ${form.name}`);
        formData.append('message', form.message.trim());
        formData.append('_replyto', form.email.trim());
        formData.append('attachment', attachedFile);

        response = await fetch('https://formspree.io/f/xeagwgyw', {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
          },
          body: formData,
        });
      } else {
        // Standard JSON payload
        response = await fetch('https://formspree.io/f/xeagwgyw', {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim() || `Portfolio Inquiry from ${form.name}`,
            message: form.message.trim(),
            _replyto: form.email.trim(),
          }),
        });
      }

      if (response.ok) {
        setSending(false);
        setSent(true);
        if (state?.sound) {
          const audio = new Audio('/sounds/tada.mp3');
          audio.volume = 0.4;
          audio.play().catch(() => {});
        }
      } else {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || 'Unable to transmit message via server. Please try again.');
      }
    } catch (err) {
      console.error('Contact submit error:', err);
      setSending(false);
      setError(err.message || 'Network transmission failed. You can also email directly.');
      if (state?.sound) {
        const audio = new Audio('/sounds/erro.mp3');
        audio.volume = 0.35;
        audio.play().catch(() => {});
      }
    }
  };

  if (sent) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: 24, textAlign: 'center', background: '#f8fafc', gap: 14 }}>
        <div style={{ fontSize: 54, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.15))' }}>✉️</div>
        <div style={{ fontSize: 18, fontWeight: 900, color: '#16a34a', letterSpacing: 0.5 }}>
          MESSAGE TRANSMITTED SUCCESSFULLY!
        </div>
        <div style={{ fontSize: 12, color: '#475569', maxWidth: 380, lineHeight: 1.6 }}>
          Thank you, <strong>{form.name}</strong>! Your email {attachedFile ? `(with attachment: ${attachedFile.name})` : ''} has been delivered directly to <strong>{person.email}</strong> via Formspree. I'll get back to you within 24 hours.
        </div>

        {/* Retro Receipt Card */}
        <div style={{ background: '#ffffff', border: '1px solid #cbd5e1', padding: '10px 16px', borderRadius: 4, width: '100%', maxWidth: 380, textAlign: 'left', fontSize: 11, fontFamily: 'monospace', display: 'flex', flexDirection: 'column', gap: 4, boxShadow: '0 2px 6px rgba(0,0,0,0.06)' }}>
          <div style={{ color: '#0055ea', fontWeight: 700 }}>[DELIVERY RECEIPT]</div>
          <div><strong>TO:</strong> {person.email}</div>
          <div><strong>FROM:</strong> {form.name} &lt;{form.email}&gt;</div>
          <div><strong>SUBJECT:</strong> {form.subject || 'Portfolio Inquiry'}</div>
          {attachedFile && <div><strong>ATTACHED:</strong> {attachedFile.name} ({formatFileSize(attachedFile.size)})</div>}
          <div><strong>STATUS:</strong> 200 OK — DELIVERED ✓</div>
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
          <button
            type="button"
            className="xp-btn primary"
            onClick={() => {
              setSent(false);
              handleClear();
            }}
            style={{ padding: '6px 16px', fontSize: 12 }}
          >
            ✉️ Send Another Message
          </button>
          <a
            href={`mailto:${person.email}`}
            className="xp-btn"
            style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4, padding: '6px 14px', fontSize: 12 }}
          >
            Open Mail Client
          </a>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden', background: '#f5f4ef' }}>
      {/* Hidden File Input for Real Attachments */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />

      {/* ══ OUTLOOK EXPRESS TOP TOOLBAR ══ */}
      <div
        style={{
          background: 'linear-gradient(180deg, #fbfbf9 0%, #ece9d8 100%)',
          borderBottom: '1px solid #d4d0c8',
          padding: '4px 10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 6,
          flexShrink: 0,
          boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button
            type="button"
            className="xp-btn primary"
            onClick={handleSubmit}
            disabled={sending}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 700, padding: '4px 12px', height: 26, fontSize: 11 }}
          >
            {sending ? '⏳ Sending...' : '📨 Send'}
          </button>

          <button
            type="button"
            className="xp-btn"
            onClick={handleFileClick}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 9px', height: 26, fontSize: 11 }}
            title="Attach a real file from your computer"
          >
            📎 {attachedFile ? 'Change File' : 'Attach File'}
          </button>

          <button
            type="button"
            className="xp-btn"
            onClick={handleCopyEmail}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 9px', height: 26, fontSize: 11 }}
            title="Copy email address to clipboard"
          >
            {copied ? '✓ Copied!' : '📋 Copy Email'}
          </button>

          <button
            type="button"
            className="xp-btn"
            onClick={handleClear}
            style={{ padding: '4px 9px', height: 26, fontSize: 11 }}
            title="Clear all fields"
          >
            🧹 Clear
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#555555' }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#16a34a', display: 'inline-block', boxShadow: '0 0 4px #16a34a' }} />
          <span>Formspree SMTP Active</span>
        </div>
      </div>

      {/* ══ MAIN BODY (SIDEBAR + COMPOSER) ══ */}
      <div className="contact-layout" style={{ flex: 1, minHeight: 0, background: '#ffffff' }}>
        {/* Left Sidebar */}
        <div className="contact-sidebar">
          {/* Profile Badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: 12 }}>
            <img
              src="/Profile/profile.png"
              alt={person.name}
              style={{ width: 42, height: 42, borderRadius: 6, objectFit: 'cover', background: '#fff', border: '1.5px solid rgba(255,255,255,0.4)', boxShadow: '0 2px 6px rgba(0,0,0,0.3)' }}
              onError={(e) => { e.target.src = '/profile.jpg'; }}
            />
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>{person.name}</div>
              <div style={{ fontSize: 10, color: '#cfe0fc' }}>{person.title}</div>
            </div>
          </div>

          <div>
            <div className="contact-sidebar-title">Direct Links</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div onClick={handleCopyEmail} className="contact-link" style={{ cursor: 'pointer' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 7l10 6 10-6" />
                </svg>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {copied ? '✓ Copied to clipboard!' : person.email}
                </span>
              </div>
              {person.linkedin && (
                <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  <span>LinkedIn Profile</span>
                </a>
              )}
              {person.github && (
                <a href={person.github} target="_blank" rel="noopener noreferrer" className="contact-link">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                  </svg>
                  <span>GitHub Repository</span>
                </a>
              )}
            </div>
          </div>

          <div className="contact-avail">
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, color: '#ffcc00', marginBottom: 4 }}>
              <span>⚡ Fast Response</span>
            </div>
            {person.available
              ? 'Currently open for new opportunities, full-stack development, and simulations.'
              : 'Feel free to drop a message.'}
            <div style={{ marginTop: 8, fontSize: 10, opacity: 0.8 }}>
              📍 {person.location || 'Mumbai, India'}
            </div>
          </div>
        </div>

        {/* Main Email Composer */}
        <div className="contact-main">
          {/* Header Lines Box */}
          <div style={{ background: '#f5f4ef', border: '1px solid #d4d0c8', borderRadius: 4, padding: '8px 12px', marginBottom: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {/* TO Line */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
              <span style={{ width: 48, fontWeight: 800, color: '#666666', textAlign: 'right' }}>To:</span>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#e0edff', border: '1px solid #7f9db9', borderRadius: 12, padding: '2px 10px', fontSize: 11, color: '#003399', fontWeight: 600 }}>
                <span>Ritesh Jadhav</span>
                <span style={{ opacity: 0.7 }}>&lt;{person.email}&gt;</span>
                <span style={{ fontSize: 9, background: '#16a34a', color: '#fff', padding: '1px 5px', borderRadius: 8, fontWeight: 700 }}>VERIFIED</span>
              </div>
            </div>

            {/* REAL ATTACHMENT Pill (if file selected) */}
            {attachedFile && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                <span style={{ width: 48, fontWeight: 800, color: '#666666', textAlign: 'right' }}>Attach:</span>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#ffffff', border: '1px solid #7f9db9', borderRadius: 4, padding: '3px 10px', fontSize: 11, color: '#111827', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
                  <span>📎</span>
                  <span style={{ fontWeight: 700, color: '#003399' }}>{attachedFile.name}</span>
                  <span style={{ color: '#6b7280', fontSize: 10 }}>({formatFileSize(attachedFile.size)})</span>
                  <button
                    type="button"
                    onClick={handleRemoveAttachment}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', fontWeight: 900, fontSize: 13, padding: '0 2px', lineHeight: 1 }}
                    title="Remove attached file"
                  >
                    ×
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Form Fields */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="c-name">Your Name *</label>
                <input
                  id="c-name"
                  name="name"
                  type="text"
                  className="input-retro"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Alex Smith"
                />
              </div>
              <div className="form-group">
                <label htmlFor="c-email">Your Email Address *</label>
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  className="input-retro"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="e.g. alex@example.com"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="c-subject">Subject</label>
              <input
                id="c-subject"
                name="subject"
                type="text"
                className="input-retro"
                value={form.subject}
                onChange={handleChange}
                placeholder="e.g. Project Inquiry / Collaboration"
              />
              {/* Quick Preset Subject Chips with crisp high-contrast styling */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                {PRESET_SUBJECTS.map((preset, idx) => {
                  const isSelected = form.subject === preset;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectPreset(preset)}
                      className={`preset-chip ${isSelected ? 'active' : ''}`}
                    >
                      {preset}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label htmlFor="c-message">Message *</label>
                <span style={{ fontSize: 10, color: '#6b7280' }}>
                  {form.message.length} chars
                </span>
              </div>
              <textarea
                id="c-message"
                name="message"
                className="input-retro"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Tell me about your project, idea, or just say hello..."
              />
            </div>

            {/* Error Alert Box */}
            {error && (
              <div style={{ background: '#fef2f2', border: '1px solid #f87171', color: '#b91c1c', padding: '8px 12px', borderRadius: 4, fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span>⚠️</span>
                  <span>{error}</span>
                </div>
                <a href={`mailto:${person.email}?subject=${encodeURIComponent(form.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(form.message)}`} style={{ color: '#b91c1c', fontWeight: 700, textDecoration: 'underline' }}>
                  Use Native Email
                </a>
              </div>
            )}

            {/* Action Bar */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="submit"
                  className="xp-btn primary"
                  disabled={sending}
                  style={{ minWidth: 140, height: 32, fontWeight: 800, fontSize: 12, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
                >
                  {sending ? '⏳ Transmitting...' : '📨 Send Message'}
                </button>

                <button
                  type="button"
                  className="xp-btn"
                  onClick={handleFileClick}
                  style={{ height: 32, display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11 }}
                >
                  📎 {attachedFile ? 'Change File' : 'Attach File'}
                </button>

                <button
                  type="button"
                  className="xp-btn"
                  onClick={handleClear}
                  style={{ height: 32, fontSize: 11 }}
                >
                  Clear Form
                </button>
              </div>

              <span style={{ fontSize: 10.5, color: '#6b7280' }}>
                Powered by Formspree API
              </span>
            </div>
          </form>
        </div>
      </div>

      {/* Scoped CSS for XP Buttons and Preset Chips */}
      <style>{`
        .xp-btn {
          background: linear-gradient(180deg, #ffffff 0%, #ece9d8 100%);
          border: 1px solid #7f9db9;
          border-radius: 3px;
          color: #111827;
          font-family: inherit;
          font-size: 11px;
          font-weight: 600;
          padding: 4px 12px;
          cursor: pointer;
          box-shadow: 0 1px 2px rgba(0,0,0,0.08), inset 0 1px 0 #ffffff;
          transition: all 0.1s ease;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          outline: none;
        }

        .xp-btn:hover:not(:disabled) {
          background: linear-gradient(180deg, #eef5ff 0%, #dbe8fb 100%);
          border-color: #3b82f6;
          color: #003399;
          box-shadow: 0 1px 3px rgba(59,130,246,0.2), inset 0 1px 0 #ffffff;
        }

        .xp-btn:active:not(:disabled) {
          background: linear-gradient(180deg, #d2e4fc 0%, #bcd6f9 100%);
          box-shadow: inset 1px 1px 2px rgba(0,0,0,0.25);
          transform: translateY(1px);
        }

        .xp-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .xp-btn.primary {
          background: linear-gradient(180deg, #3d8bfd 0%, #0055ea 60%, #003db3 100%);
          border: 1px solid #002d80;
          color: #ffffff;
          box-shadow: 0 1px 3px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.4);
          text-shadow: 0 1px 1px rgba(0,0,0,0.3);
        }

        .xp-btn.primary:hover:not(:disabled) {
          background: linear-gradient(180deg, #599bff 0%, #1a6df8 60%, #004bd9 100%);
          border-color: #001f5c;
          box-shadow: 0 2px 6px rgba(0,85,234,0.4), inset 0 1px 0 rgba(255,255,255,0.5);
          color: #ffffff;
        }

        .xp-btn.primary:active:not(:disabled) {
          background: linear-gradient(180deg, #0044cc 0%, #003399 100%);
          box-shadow: inset 1px 1px 3px rgba(0,0,0,0.4);
          transform: translateY(1px);
        }

        .preset-chip {
          background: #f1f5f9;
          color: #1e293b;
          border: 1px solid #cbd5e1;
          border-radius: 12px;
          font-size: 11px;
          font-weight: 600;
          padding: 3px 10px;
          cursor: pointer;
          box-shadow: 0 1px 2px rgba(0,0,0,0.04);
          transition: all 0.12s ease;
          outline: none;
        }

        .preset-chip:hover {
          background: #e2e8f0;
          border-color: #3b82f6;
          color: #003399;
          transform: translateY(-1px);
        }

        .preset-chip.active {
          background: linear-gradient(180deg, #3d8bfd 0%, #0055ea 100%);
          color: #ffffff;
          border-color: #003399;
          box-shadow: 0 2px 5px rgba(0,85,234,0.3);
          font-weight: 700;
        }
      `}</style>
    </div>
  );
}
