import React, { useState, useEffect } from 'react';
import { useQuote } from '../context/QuoteContext';

const QuoteModal = () => {
  const { isOpen, prefilledService, closeQuoteModal } = useQuote();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    service: '',
    comments: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Sync prefilled service when modal is opened
  useEffect(() => {
    if (isOpen) {
      setForm(prev => ({
        ...prev,
        service: prefilledService || 'General Inquiry'
      }));
      setSubmitted(false);
      // Disable body scrolling when modal is open
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, prefilledService]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeQuoteModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeQuoteModal]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      // Clear form
      setForm({
        fullName: '',
        email: '',
        phone: '',
        location: '',
        service: '',
        comments: ''
      });
    }, 1200);
  };

  return (
    <div 
      className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={closeQuoteModal}
    >
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-slide-up {
          animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .quote-modal-box {
          background: #ffffff;
          border-radius: 16px;
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.15);
          width: 100%;
          max-width: 580px;
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(17, 94, 59, 0.1);
        }
        .quote-modal-header {
          background: linear-gradient(135deg, #115e3b 0%, #1a8f5c 100%);
          color: #ffffff;
          padding: 24px 28px;
          position: relative;
        }
        .quote-modal-title {
          margin: 0;
          font-size: 22px;
          font-weight: 700;
          letter-spacing: 0.5px;
        }
        .quote-modal-subtitle {
          margin: 4px 0 0;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.85);
        }
        .quote-modal-close {
          position: absolute;
          top: 20px;
          right: 20px;
          background: rgba(255, 255, 255, 0.15);
          border: none;
          border-radius: 50%;
          width: 36px;
          height: 36px;
          color: #ffffff;
          font-size: 18px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.3s ease, transform 0.2s ease;
        }
        .quote-modal-close:hover {
          background: rgba(255, 255, 255, 0.25);
          transform: scale(1.05);
        }
        .quote-modal-body {
          padding: 28px;
          max-height: 75vh;
          overflow-y: auto;
        }
        .qm-field-group {
          margin-bottom: 18px;
        }
        .qm-field-row {
          display: flex;
          gap: 16px;
        }
        .qm-field-row .qm-field-group {
          flex: 1;
        }
        .qm-label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          color: #374151;
          margin-bottom: 6px;
        }
        .qm-input, .qm-select, .qm-textarea {
          width: 100%;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          padding: 10px 14px;
          font-size: 14px;
          color: #1f2937;
          background-color: #f9fafb;
          outline: none;
          transition: all 0.3s ease;
          box-sizing: border-box;
        }
        .qm-input:focus, .qm-select:focus, .qm-textarea:focus {
          border-color: #115e3b;
          background-color: #ffffff;
          box-shadow: 0 0 0 3px rgba(17, 94, 59, 0.12);
        }
        .qm-textarea {
          height: 100px;
          resize: vertical;
        }
        .qm-submit-btn {
          width: 100%;
          background: #115e3b;
          color: #ffffff;
          border: none;
          border-radius: 8px;
          padding: 12px 24px;
          font-size: 15px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 4px 12px rgba(17, 94, 59, 0.2);
        }
        .qm-submit-btn:hover {
          background: #0b3f27;
          box-shadow: 0 6px 16px rgba(17, 94, 59, 0.3);
        }
        .qm-submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        .qm-success-container {
          text-align: center;
          padding: 30px 10px;
        }
        .qm-success-icon {
          width: 64px;
          height: 64px;
          background: #e8f5e9;
          color: #115e3b;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
        }
        .qm-success-title {
          font-size: 20px;
          font-weight: 700;
          color: #115e3b;
          margin: 0 0 8px;
        }
        .qm-success-desc {
          font-size: 14px;
          color: #4b5563;
          line-height: 1.6;
          margin: 0 0 24px;
        }
        @media (max-width: 640px) {
          .qm-field-row {
            flex-direction: column;
            gap: 0;
          }
          .quote-modal-body {
            padding: 20px;
          }
        }
      `}</style>
      
      <div 
        className="quote-modal-box animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="quote-modal-header">
          <h3 className="quote-modal-title">Get a Free Quote</h3>
          <p className="quote-modal-subtitle">Share your requirements and get custom solutions from Pak Decores</p>
          <button className="quote-modal-close" onClick={closeQuoteModal} aria-label="Close modal">✕</button>
        </div>

        <div className="quote-modal-body">
          {submitted ? (
            <div className="qm-success-container">
              <div className="qm-success-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
                </svg>
              </div>
              <h4 className="qm-success-title">Quote Request Received!</h4>
              <p className="qm-success-desc">
                Thank you for reaching out. We have received your request regarding <strong>{prefilledService || 'General Inquiry'}</strong>. Our representative will contact you on your provided phone/email within the next 24 hours.
              </p>
              <button className="qm-submit-btn" onClick={closeQuoteModal}>
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* Name & Email Row */}
              <div className="qm-field-row">
                <div className="qm-field-group">
                  <label className="qm-label">Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    placeholder="Enter your name"
                    value={form.fullName}
                    onChange={handleChange}
                    className="qm-input"
                  />
                </div>
                <div className="qm-field-group">
                  <label className="qm-label">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="name@example.com"
                    value={form.email}
                    onChange={handleChange}
                    className="qm-input"
                  />
                </div>
              </div>

              {/* Phone & Location Row */}
              <div className="qm-field-row">
                <div className="qm-field-group">
                  <label className="qm-label">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="e.g. +92 318 4929544"
                    value={form.phone}
                    onChange={handleChange}
                    className="qm-input"
                  />
                </div>
                <div className="qm-field-group">
                  <label className="qm-label">Your Location/City *</label>
                  <input
                    type="text"
                    name="location"
                    required
                    placeholder="e.g. Lahore, Pakistan"
                    value={form.location}
                    onChange={handleChange}
                    className="qm-input"
                  />
                </div>
              </div>

              {/* Category/Service Selector */}
              <div className="qm-field-group">
                <label className="qm-label">Service / Product Category *</label>
                <select
                  name="service"
                  required
                  value={form.service}
                  onChange={handleChange}
                  className="qm-select"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Interior Designer">Interior Design (Residential)</option>
                  <option value="Office Interior Designer">Office/Commercial Design</option>
                  <option value="Sofa Sets">Sofa Sets & Custom Seating</option>
                  <option value="Beds">Designer Beds & Wardrobes</option>
                  <option value="Dining Tables">Dining Tables & Cabinets</option>
                </select>
              </div>

              {/* Details/Comments */}
              <div className="qm-field-group">
                <label className="qm-label">Brief Details (Optional)</label>
                <textarea
                  name="comments"
                  placeholder="Describe your project, size, customization preferences, etc."
                  value={form.comments}
                  onChange={handleChange}
                  className="qm-textarea"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="qm-submit-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Submitting...
                  </>
                ) : 'Submit Request'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuoteModal;
