import { useState } from 'react';
import { Copy, Check, Send, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../SocialIcons';
import { person } from '../../data/portfolioData';
import { Icons } from '../../components/Icons';
import MobileSoftKeys from '../MobileSoftKeys';

export default function MobileContact({ onBack, onToggleMenu }) {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(person.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSendMail = (e) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${person.email}?subject=${encodeURIComponent(subject || 'Hello Ritesh!')}&body=${encodeURIComponent(message)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <div className="mobile-view-container">
      {/* Retro Window Header */}
      <div className="mobile-window-header">
        <div className="mobile-header-title">
          <div style={{ width: 16, height: 16, display: 'flex', alignItems: 'center' }}>
            {Icons.mail}
          </div>
          <span>CONTACT ME</span>
        </div>
        <div className="mobile-header-controls">
          <div className="retro-btn-box close" onClick={onBack}>×</div>
        </div>
      </div>

      {/* Contact Body */}
      <div className="mobile-view-body">
        {/* Email Copy Card */}
        <div className="retro-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ background: '#e6f0ff', padding: 6, borderRadius: 6, border: '1px solid #b8d0f8', width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: 20, height: 20, display: 'flex', alignItems: 'center' }}>
                {Icons.mail}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, color: '#003399' }}>Email Address</div>
              <div style={{ fontSize: 11, color: '#333' }}>{person.email}</div>
            </div>
          </div>
          <button
            className="soft-key-btn"
            onClick={handleCopyEmail}
            style={{ fontSize: 10, padding: '4px 8px' }}
            type="button"
          >
            {copied ? <Check size={12} color="#16a34a" /> : <Copy size={12} />}
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>
        </div>

        {/* Social Links Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {person.github && (
            <a
              href={person.github}
              target="_blank"
              rel="noopener noreferrer"
              className="retro-card"
              style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <GithubIcon size={18} color="#111" />
                <div>
                  <div style={{ fontSize: 12, fontWeight: 800, color: '#111' }}>GitHub</div>
                  <div style={{ fontSize: 10, color: '#666' }}>github.com/RiteshJadhav283</div>
                </div>
              </div>
              <ExternalLink size={14} color="#666" />
            </a>
          )}

          {person.linkedin && (
            <a
              href={person.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="retro-card"
              style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <LinkedinIcon size={18} color="#0077b5" />
                <div>
                  <div style={{ fontSize: 12, fontWeight: 800, color: '#0077b5' }}>LinkedIn</div>
                  <div style={{ fontSize: 10, color: '#666' }}>linkedin.com/in/ritesh-jadhav</div>
                </div>
              </div>
              <ExternalLink size={14} color="#666" />
            </a>
          )}
        </div>

        {/* Quick Message Form */}
        <div className="retro-card">
          <div className="retro-card-title">
            <Send size={14} />
            <span>Send Direct Message</span>
          </div>
          <form onSubmit={handleSendMail} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <input
              type="text"
              placeholder="Subject (e.g. Project Opportunity)"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              style={{
                padding: '6px 8px',
                border: '1px solid #7f9db9',
                borderRadius: 4,
                fontSize: 11,
                fontFamily: 'inherit'
              }}
            />
            <textarea
              placeholder="Your message..."
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={{
                padding: '6px 8px',
                border: '1px solid #7f9db9',
                borderRadius: 4,
                fontSize: 11,
                fontFamily: 'inherit',
                resize: 'none'
              }}
            />
            <button
              type="submit"
              className="soft-key-btn"
              style={{ justifyContent: 'center', background: 'linear-gradient(180deg, #3d8bfd 0%, #0055ea 100%)', color: '#fff', padding: '8px' }}
            >
              <Send size={13} />
              <span>Launch Mail Client</span>
            </button>
          </form>
        </div>
      </div>

      {copied && (
        <div className="mobile-toast">
          <Check size={14} color="#4ade80" />
          <span>Email copied to clipboard!</span>
        </div>
      )}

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
