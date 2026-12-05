import { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
import './ServiceModal.css';

const EMAILJS_SERVICE_ID = 'service_vbhljvh';
const EMAILJS_TEMPLATE_ID = 'template_ewkdule';
const EMAILJS_PUBLIC_KEY = 'vyI92rZeZimYN6_Ud';

export default function ServiceModal({ isOpen, onClose, serviceName = 'General Inquiry' }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const resetAndClose = () => {
    setSubmitted(false);
    setLoading(false);
    setErrorMessage('');
    setFormData({ name: '', email: '', message: '' });
    onClose();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setSubmitted(false);
      setLoading(false);
      setErrorMessage('');
      setFormData({ name: '', email: '', message: '' });
      onClose();
    };

    dialog.addEventListener('close', handleClose);

    let cleanupLightDismiss = null;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onPointerDown = (e) => {
        if (e.target !== dialog) {
          pressedOutside = false;
          return;
        }
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && e.target === dialog && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupLightDismiss = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      if (cleanupLightDismiss) cleanupLightDismiss();
    };
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    const templateParams = {
      name: formData.name,
      user_name: formData.name,
      from_name: formData.name,
      email: formData.email,
      user_email: formData.email,
      from_email: formData.email,
      service_name: serviceName,
      service: serviceName,
      message: formData.message,
    };

    emailjs
      .send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setLoading(false);
          setSubmitted(true);
        },
        (error) => {
          setLoading(false);
          setErrorMessage(
            'Unable to send inquiry right now. Please try again or email patrick.carpio1604@gmail.com directly.'
          );
          console.error('EmailJS Error:', error);
        }
      );
  };

  return (
    <dialog
      ref={dialogRef}
      className="service-dialog"
      closedby="any"
      aria-labelledby="smod-title"
    >
      {isOpen && (
        <div className="smod-card">
          {!submitted ? (
            <>
              <header className="smod-header">
                <div className="smod-header-glow" aria-hidden="true" />

                <button
                  type="button"
                  className="smod-close-btn"
                  onClick={resetAndClose}
                  aria-label="Close service inquiry dialog"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>

                <span className="smod-badge">Project Inquiry</span>
                <h1 id="smod-title" className="smod-title">{serviceName}</h1>
                <p className="smod-subtitle">
                  Share your goals, timeline, or idea. I&apos;ll review and reply within 24 hours.
                </p>
              </header>

              <form
                onSubmit={handleSubmit}
                method="POST"
                aria-labelledby="smod-title"
                className="smod-form"
              >
                {errorMessage && (
                  <div className="smod-error-banner" role="alert">
                    {errorMessage}
                  </div>
                )}

                <div className="smod-field">
                  <label htmlFor="smod-name">
                    Full Name <span className="smod-required" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="smod-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    enterKeyHint="next"
                    required
                    autoFocus
                    placeholder="e.g. Jane Doe"
                    value={formData.name}
                    onChange={(e) => {
                      if (errorMessage) setErrorMessage('');
                      setFormData({ ...formData, name: e.target.value });
                    }}
                  />
                </div>

                <div className="smod-field">
                  <label htmlFor="smod-email">
                    Work Email <span className="smod-required" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="smod-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    required
                    placeholder="jane@company.com"
                    value={formData.email}
                    onChange={(e) => {
                      if (errorMessage) setErrorMessage('');
                      setFormData({ ...formData, email: e.target.value });
                    }}
                  />
                </div>

                <div className="smod-field">
                  <label htmlFor="smod-message">Project Scope &amp; Timeline (Optional)</label>
                  <textarea
                    id="smod-message"
                    name="message"
                    rows="3"
                    placeholder="Tell me what you're building, target launch window, or key features..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="smod-submit-pill" disabled={loading}>
                  <span>{loading ? 'Sending Inquiry...' : 'Send Inquiry'}</span>
                  <span className="smod-submit-circle" aria-hidden="true">
                    {loading ? (
                      <span className="smod-spinner" />
                    ) : (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 17L17 7M9 7h8v8" />
                      </svg>
                    )}
                  </span>
                </button>
              </form>
            </>
          ) : (
            <div className="smod-success" role="status">
              <div className="smod-header-glow" aria-hidden="true" />
              <div className="smod-success-icon" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h1 id="smod-title" className="smod-success-title">Inquiry Sent</h1>
              <p className="smod-success-desc">
                Thanks for reaching out about <strong>{serviceName}</strong>. I&apos;ll review your details and get back to you within 24 hours.
              </p>

              <button type="button" onClick={resetAndClose} className="smod-submit-pill">
                <span>Back to Portfolio</span>
                <span className="smod-submit-circle" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
              </button>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
