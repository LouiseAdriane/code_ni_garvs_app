import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart } from 'lucide-react';

export default function GiveDonation() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ amount: '', message: '', cardName: '', cardNumber: '' });
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const loggedIn = localStorage.getItem('loggedIn');
    if (!loggedIn || loggedIn !== 'true') {
      navigate('/LogInPage');
    }
  }, [navigate]);

  const validateForm = () => {
    const newErrors = {};
    if (!form.amount || parseFloat(form.amount) <= 0) newErrors.amount = 'Valid amount is required';
    if (!form.cardName.trim()) newErrors.cardName = 'Cardholder name is required';
    if (!form.cardNumber.trim()) newErrors.cardNumber = 'Card number is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setSuccessMsg(`✅ Thank you! Donation of PHP ${form.amount} received!`);
      setForm({ amount: '', message: '', cardName: '', cardNumber: '' });
      setTimeout(() => navigate('/PetDashboard'), 1500);
    }
  };

  return (
    <>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif; background: #f9fafb; }
        .page { min-height: 100vh; background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%); }
        .header { background: white; box-shadow: 0 2px 8px rgba(0,0,0,0.08); border-bottom: 1px solid #e5e7eb; }
        .header-content { max-width: 1280px; margin: 0 auto; padding: 1.2rem 1.5rem; display: flex; align-items: center; justify-content: space-between; }
        .back-button { background: none; border: none; cursor: pointer; padding: 0.5rem; display: flex; align-items: center; gap: 0.5rem; color: #2563eb; font-weight: 600; }
        .back-button:hover { color: #1d4ed8; }
        .header-title { font-size: 1.65rem; font-weight: 800; color: #111827; }
        .content { max-width: 900px; margin: 0 auto; padding: 2rem 1.5rem; }
        .card { background: white; border-radius: 1rem; padding: 2rem; box-shadow: 0 2px 12px rgba(0,0,0,0.06); border: 1px solid rgba(0,0,0,0.05); }
        .card-header { display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem; }
        .card-header h2 { font-size: 1.5rem; font-weight: 800; color: #111827; }
        .icon-badge { display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 10px; background: linear-gradient(135deg, #f97316 0%, #fdba74 100%); color: white; }
        .success-message { background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; padding: 0.75rem 1rem; border-radius: 0.6rem; font-weight: 700; margin-bottom: 1rem; }
        .info-box { background: #f3f4f6; border: 1px solid #e5e7eb; color: #374151; padding: 0.75rem 1rem; border-radius: 0.6rem; margin-bottom: 1.2rem; }
        form { margin-top: 0.5rem; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .form-row.full { grid-template-columns: 1fr; }
        @media (max-width: 768px) { .form-row { grid-template-columns: 1fr; } }
        .form-group { margin-bottom: 1rem; }
        .form-group label { display: block; font-weight: 700; color: #374151; margin-bottom: 0.5rem; }
        .form-group input, .form-group select, .form-group textarea { width: 100%; padding: 0.75rem; border: 2px solid #e5e7eb; border-radius: 0.6rem; font-size: 0.95rem; outline: none; font-family: inherit; background: #ffffff; }
        .form-group textarea { resize: vertical; min-height: 80px; }
        .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37,99,235,0.1); }
        .error { border-color: #ef4444 !important; background: #fff7f7; }
        .error-message { color: #b91c1c; background: #fee2e2; border: 1px solid #fecaca; padding: 0.5rem 0.75rem; border-radius: 0.5rem; margin-top: 0.5rem; font-weight: 600; }
        .form-actions { display: flex; gap: 1rem; margin-top: 1.2rem; }
        .button { flex: 1; padding: 0.75rem; border: none; border-radius: 0.6rem; font-weight: 700; cursor: pointer; font-size: 0.95rem; }
        .button-submit { background: linear-gradient(135deg, #ef4444 0%, #f97316 100%); color: white; }
        .button-submit:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(249, 115, 22, 0.35); }
        .button-cancel { background: #f3f4f6; color: #374151; }
        .button-cancel:hover { background: #e5e7eb; }
      `}</style>

      <div className="page">
        <header className="header">
          <div className="header-content">
            <button className="back-button" onClick={() => navigate(-1)} title="Go back">
              <ArrowLeft size={20} />
            </button>
            <h1 className="header-title">Give a Donation</h1>
          </div>
        </header>

        <div className="content">
          <div className="card">
            <div className="card-header">
              <div className="icon-badge">
                <Heart />
              </div>
              <div>
                <h2>Support Our Mission</h2>
              </div>
            </div>

            {successMsg && <div className="success-message">{successMsg}</div>}

            <div className="info-box">
              <p>❤️ Every donation helps us rescue, care for, and find homes for pets in need!</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="Cardholder name"
                    value={form.cardName}
                    onChange={(e) => { setForm({ ...form, cardName: e.target.value }); setErrors({ ...errors, cardName: '' }); }}
                    className={errors.cardName ? 'error' : ''}
                  />
                  {errors.cardName && <div className="error-message">❌ {errors.cardName}</div>}
                </div>
                <div className="form-group">
                  <label>Donation Amount (PHP)</label>
                  <input
                    type="number"
                    placeholder="100.00"
                    value={form.amount}
                    onChange={(e) => { setForm({ ...form, amount: e.target.value }); setErrors({ ...errors, amount: '' }); }}
                    className={errors.amount ? 'error' : ''}
                  />
                  {errors.amount && <div className="error-message">❌ {errors.amount}</div>}
                </div>
              </div>

              <div className="form-row full">
                <div className="form-group">
                  <label>Card Number</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={form.cardNumber}
                    onChange={(e) => { setForm({ ...form, cardNumber: e.target.value }); setErrors({ ...errors, cardNumber: '' }); }}
                    className={errors.cardNumber ? 'error' : ''}
                  />
                  {errors.cardNumber && <div className="error-message">❌ {errors.cardNumber}</div>}
                </div>
              </div>

              <div className="form-group">
                <label>Message (Optional)</label>
                <textarea
                  placeholder="Add a message with your donation..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="button button-submit">❤️ Donate Now</button>
                <button type="button" className="button button-cancel" onClick={() => navigate(-1)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
