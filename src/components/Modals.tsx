import { useEffect, useState } from 'react';
import { Check, Copy, Download, ExternalLink, Github, Linkedin, Code2, X } from 'lucide-react';
import { assetUrl } from '../utils/assetUrl';

interface ModalProps {
  onClose: () => void;
}

export function ContactModal({ onClose }: ModalProps) {
  const [copied, setCopied] = useState(false);
  const email = 'singhranjeet8810@gmail.com';

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="contact-title" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="contact-title" className="modal-title">
            Contact
          </h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close contact dialog">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="contact-row">
            <a href={`mailto:${email}`} className="contact-link">
              {email}
            </a>
            <button type="button" className="icon-btn" onClick={copyEmail} aria-label="Copy email address" title="Copy email">
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </div>

          <div className="contact-row">
            <a href="https://github.com/ranjeet22" target="_blank" rel="noreferrer" className="contact-link">
              <Github size={16} />
              <span>github.com/ranjeet22</span>
            </a>
            <ExternalLink size={14} aria-hidden="true" />
          </div>

          <div className="contact-row">
            <a
              href="https://www.linkedin.com/in/ranjeet-singh-a08961305/"
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              <Linkedin size={16} />
              <span>LinkedIn Profile</span>
            </a>
            <ExternalLink size={14} aria-hidden="true" />
          </div>

          <div className="contact-row">
            <a href="https://leetcode.com/u/ranjeet8810/" target="_blank" rel="noreferrer" className="contact-link">
              <Code2 size={16} />
              <span>leetcode.com/u/ranjeet8810</span>
            </a>
            <ExternalLink size={14} aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ResumeModal({ onClose }: ModalProps) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-title"
      onClick={onClose}
    >
      <div className="resume-modal-window" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="resume-title" className="modal-title">
            Resume — Ranjeet Singh
          </h2>

          <div className="resume-modal-actions">
            <a
              href={assetUrl('/resume.pdf')}
              download="Ranjeet_Singh_Resume.pdf"
              className="btn btn-primary resume-header-btn"
            >
              <Download size={14} aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <a
              href={assetUrl('/resume.pdf')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary resume-header-btn"
              title="Open raw PDF in new tab"
            >
              <ExternalLink size={14} aria-hidden="true" />
              <span className="resume-open-label">Open PDF</span>
            </a>
            <button
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label="Close resume preview"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="resume-pdf-container">
          <iframe
            src={`${assetUrl('/resume.pdf')}#view=FitH`}
            title="Ranjeet Singh Resume PDF"
            className="resume-pdf-frame"
          />
        </div>
      </div>
    </div>
  );
}
