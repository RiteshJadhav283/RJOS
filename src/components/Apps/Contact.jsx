import { useState } from 'react';
import { person } from '../../data/portfolioData';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); }, 1200);
  };

  if (sent) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: 32, textAlign: 'center', background: 'var(--rj-surface)', gap: 16 }}>
        <div style={{ fontSize: 64 }}>✉️</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--rj-success)' }}>MESSAGE SENT SUCCESSFULLY</div>
        <div style={{ fontSize: 13, color: 'var(--rj-text-muted)', maxWidth: 280, lineHeight: 1.6 }}>
          Thanks for reaching out! I'll get back to you within 24 hours.
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, background: 'var(--rj-bg)', padding: '8px 16px', boxShadow: 'var(--rj-sunken)', color: 'var(--rj-success)' }}>
          STATUS: DELIVERED ✓
        </div>
        <button className="btn-retro" onClick={() => { setSent(false); setForm({ name:'', email:'', subject:'', message:'' }); }}>
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <div className="contact-layout">
      {/* Sidebar */}
      <div className="contact-sidebar">
        <div>
          <div className="contact-sidebar-title">Get In Touch</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <a href={`mailto:${person.email}`} className="contact-link">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 6 10-6"/></svg>
              <span>{person.email}</span>
            </a>
            <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              <span>LinkedIn</span>
            </a>
            <a href={person.github} target="_blank" rel="noopener noreferrer" className="contact-link">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
              <span>GitHub</span>
            </a>
          </div>
        </div>
        <div className="contact-avail">
          {person.available
            ? '✓ Currently available for new opportunities and freelance projects.'
            : 'Not currently available for new work.'}
        </div>
      </div>

      {/* Form */}
      <div className="contact-main">
        <div className="contact-main-title">Let's build something amazing together!</div>
        <div className="contact-main-sub">Fill out the form below and I'll get back to you within 24 hours.</div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="c-name">Your Name *</label>
              <input id="c-name" name="name" type="text" className="input-retro"
                     value={form.name} onChange={handleChange} required placeholder="John Doe" />
            </div>
            <div className="form-group">
              <label htmlFor="c-email">Email Address *</label>
              <input id="c-email" name="email" type="email" className="input-retro"
                     value={form.email} onChange={handleChange} required placeholder="you@example.com" />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="c-subject">Subject</label>
            <input id="c-subject" name="subject" type="text" className="input-retro"
                   value={form.subject} onChange={handleChange} placeholder="Project Inquiry / Hello / etc." />
          </div>

          <div className="form-group">
            <label htmlFor="c-message">Message *</label>
            <textarea id="c-message" name="message" className="input-retro"
                      value={form.message} onChange={handleChange} required
                      placeholder="Tell me about your project, idea, or just say hi..." />
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="submit"
              className="btn-retro primary"
              disabled={sending}
              style={{ minWidth: 140, height: 32 }}
            >
              {sending ? '⏳ Sending...' : '📨 Send Message'}
            </button>
            <button type="button" className="btn-retro" onClick={() => setForm({ name:'', email:'', subject:'', message:'' })}>
              Clear
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
