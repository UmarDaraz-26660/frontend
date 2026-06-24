import React, { useState } from 'react';

const ContactForm = () => {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    comments: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div style={{ padding: '35px 0 0 0' }}>
      <style>{`
        .cf2-heading { font-size: 20px; font-weight: 700; color: #c6261d; margin-bottom: 18px; margin-top: 0; }
        .cf2-row { display: flex; gap: 12px; margin-bottom: 0; }
        .cf2-col { flex: 1; margin-bottom: 12px; }
        .cf2-col-full { width: 100%; margin-bottom: 12px; }
        .cf2-input {
          width: 100%; height: 40px; line-height: 40px; padding: 0 12px;
          font-size: 14px; font-family: 'Saira', sans-serif;
          border: 1px solid #ccc; background: #fff; color: #363636;
          outline: none; box-sizing: border-box;
          transition: border-color 0.3s;
        }
        .cf2-input:focus { border-color: #c6261d; }
        .cf2-input::placeholder { color: #888; }
        .cf2-textarea {
          width: 100%; padding: 10px 12px;
          font-size: 14px; font-family: 'Saira', sans-serif;
          border: 1px solid #ccc; background: #fff; color: #363636;
          outline: none; box-sizing: border-box;
          height: 110px; resize: vertical; line-height: 1.5;
          transition: border-color 0.3s;
        }
        .cf2-textarea:focus { border-color: #c6261d; }
        .cf2-textarea::placeholder { color: #888; }

        .cf2-captcha {
          display: flex; align-items: center; gap: 12px;
          border: 1px solid #d3d3d3; padding: 12px 15px;
          background: #f9f9f9; width: fit-content;
          margin-bottom: 16px; margin-top: 4px;
          font-size: 14px; color: #555;
          border-radius: 3px;
        }
        .cf2-captcha input[type="checkbox"] { width: 20px; height: 20px; cursor: pointer; accent-color: #c6261d; }
        .cf2-captcha-logo { display: flex; flex-direction: column; align-items: center; gap: 2px; margin-left: 10px; }
        .cf2-captcha-logo span { font-size: 9px; color: #999; }

        .cf2-submit {
          min-width: 140px; height: 44px; line-height: 44px;
          display: inline-flex; align-items: center; justify-content: center;
          text-transform: uppercase; font-size: 14px; font-weight: 600;
          font-family: 'Saira', sans-serif;
          color: #fff; background: #c6261d;
          border: none; cursor: pointer;
          position: relative; z-index: 1;
          overflow: hidden; transition: background 0.3s;
          padding: 0 20px;
        }
        .cf2-submit:hover { background: #a01d15; }
        .cf2-submit:disabled { opacity: 0.7; cursor: not-allowed; }

        .cf2-success {
          background: #e8f5e9; border: 1px solid #a5d6a7; color: #2e7d32;
          padding: 18px 20px; font-size: 15px; font-weight: 600;
          display: flex; align-items: center; gap: 10px;
          border-radius: 2px;
        }
      `}</style>

      <h2 className="cf2-heading">We want to hear from you!</h2>

      {submitted ? (
        <div className="cf2-success">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
          </svg>
          Thank you! Your enquiry has been sent. Our team will contact you shortly.
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          {/* Row 1: Full Name | Email */}
          <div className="cf2-row">
            <div className="cf2-col">
              <input
                id="cf2-fullname"
                name="fullName"
                type="text"
                required
                value={form.fullName}
                onChange={handleChange}
                placeholder="Full Name*"
                className="cf2-input"
              />
            </div>
            <div className="cf2-col">
              <input
                id="cf2-email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="Email ID*"
                className="cf2-input"
              />
            </div>
          </div>

          {/* Row 2: Phone | Location */}
          <div className="cf2-row">
            <div className="cf2-col">
              <input
                id="cf2-phone"
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone No*"
                className="cf2-input"
              />
            </div>
            <div className="cf2-col">
              <input
                id="cf2-location"
                name="location"
                type="text"
                value={form.location}
                onChange={handleChange}
                placeholder="Location*"
                className="cf2-input"
              />
            </div>
          </div>

          {/* Row 3: Comments */}
          <div className="cf2-col-full">
            <textarea
              id="cf2-comments"
              name="comments"
              required
              value={form.comments}
              onChange={handleChange}
              placeholder="Comments Here*"
              className="cf2-textarea"
            />
          </div>

          {/* reCAPTCHA-style checkbox */}
          <div className="cf2-captcha">
            <input type="checkbox" id="cf2-robot" required />
            <label htmlFor="cf2-robot" style={{ cursor: 'pointer', userSelect: 'none' }}>I'm not a robot</label>
            <div className="cf2-captcha-logo">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 64 64">
                <circle cx="32" cy="32" r="30" fill="#4285F4" opacity="0.15"/>
                <text x="32" y="38" textAnchor="middle" fontSize="22" fill="#4285F4" fontFamily="sans-serif">rC</text>
              </svg>
              <span>reCAPTCHA</span>
              <span>Privacy · Terms</span>
            </div>
          </div>

          {/* Submit */}
          <button
            id="cf2-submit-btn"
            type="submit"
            className="cf2-submit"
            disabled={loading}
          >
            {loading ? 'Sending...' : 'Submit'}
          </button>
        </form>
      )}
    </div>
  );
};

export default ContactForm;
