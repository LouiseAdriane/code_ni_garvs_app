import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Users } from 'lucide-react';

export default function Volunteer() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', availability: '', skills: '' });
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
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim() || !form.email.includes('@')) newErrors.email = 'Valid email is required';
    if (!form.availability) newErrors.availability = 'Please select availability';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setSuccessMsg(`✅ Thank you ${form.name}! We'll contact you soon.`);
      setForm({ name: '', email: '', availability: '', skills: '' });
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
        .icon-badge { display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 10px; background: linear-gradient(135deg, #22c55e 0%, #86efac 100%); color: white; }
        .success-message { background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; padding: 0.75rem 1rem; border-radius: 0.6rem; font-weight: 700; margin-bottom: 1rem; }
        .info-box { background: #f3f4f6; border: 1px solid #e5e7eb; color: #374151; padding: 0.75rem 1rem; border-radius: 0.6rem; margin-bottom: 1.2rem; }
        form { margin-top: 0.5rem; }
        .form-group { margin-bottom: 1rem; }
        .form-group label { display: block; font-weight: 700; color: #374151; margin-bottom: 0.5rem; }
        .form-group input, .form-group select, .form-group textarea { width: 100%; padding: 0.75rem; border: 2px solid #e5e7eb; border-radius: 0.6rem; font-size: 0.95rem; outline: none; font-family: inherit; background: #ffffff; }
        .form-group textarea { resize: vertical; min-height: 80px; }
        .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37,99,235,0.1); }
        .error { border-color: #ef4444 !important; background: #fff7f7; }
        .error-message { color: #b91c1c; background: #fee2e2; border: 1px solid #fecaca; padding: 0.5rem 0.75rem; border-radius: 0.5rem; margin-top: 0.5rem; font-weight: 600; }
        .form-actions { display: flex; gap: 1rem; margin-top: 1.2rem; }
        .button { flex: 1; padding: 0.75rem; border: none; border-radius: 0.6rem; font-weight: 700; cursor: pointer; font-size: 0.95rem; }
        .button-submit { background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%); color: white; }
        .button-submit:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(34, 197, 94, 0.35); }
        .button-cancel { background: #f3f4f6; color: #374151; }
        .button-cancel:hover { background: #e5e7eb; }
      `}</style>

      <div className="page">
        <header className="header">
          <div className="header-content">
            <button className="back-button" onClick={() => navigate(-1)} title="Go back">
              <ArrowLeft size={20} />
            </button>
            <h1 className="header-title">Become a Volunteer</h1>
          </div>
        </header>

        <div className="content">
          <div className="card">
            <div className="card-header">
              <div className="icon-badge">
                <Users />
              </div>
              <div>
                <h2>Join Our Team</h2>
              </div>
            </div>

            {successMsg && <div className="success-message">{successMsg}</div>}

            <div className="info-box">
              <p>💚 Help us care for animals in need. Every volunteer makes a difference!</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => { setForm({ ...form, name: e.target.value }); setErrors({ ...errors, name: '' }); }}
                  className={errors.name ? 'error' : ''}
                />
                {errors.name && <div className="error-message">❌ {errors.name}</div>}
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) => { setForm({ ...form, email: e.target.value }); setErrors({ ...errors, email: '' }); }}
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <div className="error-message">❌ {errors.email}</div>}
              </div>

              <div className="form-group">
                <label>Availability</label>
                <select 
                  value={form.availability} 
                  onChange={(e) => { setForm({ ...form, availability: e.target.value }); setErrors({ ...errors, availability: '' }); }}
                  className={errors.availability ? 'error' : ''}
                >
                  <option value="">Select your availability</option>
                  <option value="Weekdays">Weekdays</option>
                  <option value="Weekends">Weekends</option>
                  <option value="Flexible">Flexible</option>
                </select>
                {errors.availability && <div className="error-message">❌ {errors.availability}</div>}
              </div>

              <div className="form-group">
                <label>Skills & Experience</label>
                <textarea
                  placeholder="Tell us about your skills (pet care, cleaning, events, etc.)"
                  value={form.skills}
                  onChange={(e) => setForm({ ...form, skills: e.target.value })}
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="button button-submit">💚 Join as Volunteer</button>
                <button type="button" className="button button-cancel" onClick={() => navigate(-1)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
