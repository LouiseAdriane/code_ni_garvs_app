import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import { Heart, ArrowLeft, Plus } from 'lucide-react';

export default function ManageDonations() {
  const navigate = useNavigate();
  const { } = useAuth();
  const [donationForm, setDonationForm] = useState({ donor: '', amount: '', date: '', message: '' });
  const [donations, setDonations] = useState([
    { id: 'D-001', donor: 'John Reyes', amount: 500, date: 'Dec 10, 2025', message: 'For medical supplies' },
    { id: 'D-002', donor: 'Maria Gonzales', amount: 250, date: 'Dec 8, 2025', message: 'General support' },
    { id: 'D-003', donor: 'Anonymous', amount: 1000, date: 'Dec 5, 2025', message: 'Food and shelter' },
    { id: 'D-004', donor: 'Carlos Santos', amount: 150, date: 'Dec 1, 2025', message: 'Volunteer supplies' },
  ]);

  useEffect(() => {
    const loggedIn = localStorage.getItem('loggedIn') === 'true';
    const userRole = localStorage.getItem('userRole');
    if (!loggedIn || userRole !== 'admin') {
      navigate('/LogInPage');
    }
  }, [navigate]);

  const handleAddDonation = () => {
    if (donationForm.donor && donationForm.amount && donationForm.date) {
      setDonations([...donations, {
        id: `D-${Math.floor(Math.random() * 10000)}`,
        donor: donationForm.donor,
        amount: parseFloat(donationForm.amount),
        date: donationForm.date,
        message: donationForm.message || 'No message'
      }]);
      setDonationForm({ donor: '', amount: '', date: '', message: '' });
    }
  };

  const totalDonations = donations.reduce((sum, d) => sum + d.amount, 0);

  return (
    <>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif; background: #f9fafb; }
        .page { min-height: 100vh; background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%); }
        .header { background: white; box-shadow: 0 2px 8px rgba(0,0,0,0.08); border-bottom: 1px solid #e5e7eb; }
        .header-content { max-width: 1280px; margin: 0 auto; padding: 1.2rem 1.5rem; display: flex; align-items: center; justify-content: space-between; }
        .header-left { display: flex; align-items: center; gap: 1rem; }
        .back-button { background: none; border: none; cursor: pointer; padding: 0.5rem; display: flex; align-items: center; gap: 0.5rem; color: #2563eb; font-weight: 600; }
        .back-button:hover { color: #1d4ed8; }
        .logo { background: linear-gradient(135deg, #ec4899 0%, #f97316 100%); padding: 0.6rem; border-radius: 0.6rem; }
        .header-title h1 { font-size: 1.65rem; font-weight: 800; color: #111827; }
        .main-content { max-width: 1200px; margin: 0 auto; padding: 2rem 1.5rem; }
        .page-header { margin-bottom: 2rem; }
        .page-title { font-size: 2.2rem; font-weight: 800; color: #111827; margin-bottom: 0.5rem; }
        .page-description { font-size: 1.05rem; color: #6b7280; }
        .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 2rem; }
        .stat-card { background: white; border-radius: 1rem; padding: 1.8rem; box-shadow: 0 2px 12px rgba(0,0,0,0.06); border: 1px solid rgba(0,0,0,0.05); }
        .stat-label { font-size: 0.9rem; color: #6b7280; margin-bottom: 0.5rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.3px; }
        .stat-value { font-size: 2.5rem; font-weight: 800; color: #10b981; }
        .stat-change { font-size: 0.85rem; color: #6b7280; margin-top: 0.5rem; }
        .content-wrapper { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
        @media (max-width: 1024px) { .content-wrapper { grid-template-columns: 1fr; } }
        .form-section { background: white; border-radius: 1rem; padding: 2rem; box-shadow: 0 2px 12px rgba(0,0,0,0.06); border: 1px solid rgba(0,0,0,0.05); }
        .form-section h2 { font-size: 1.5rem; font-weight: 800; color: #111827; margin-bottom: 1.5rem; }
        .form-group { margin-bottom: 1.5rem; }
        .form-group label { display: block; font-weight: 700; color: #374151; margin-bottom: 0.5rem; }
        .form-group input, .form-group select, .form-group textarea { width: 100%; padding: 0.75rem; border: 2px solid #e5e7eb; border-radius: 0.6rem; font-size: 0.95rem; outline: none; font-family: inherit; }
        .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37,99,235,0.1); }
        .form-group textarea { resize: vertical; min-height: 80px; }
        .form-actions { display: flex; gap: 1rem; margin-top: 2rem; }
        .btn { flex: 1; padding: 0.75rem; border: none; border-radius: 0.6rem; font-weight: 700; cursor: pointer; font-size: 0.95rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem; }
        .btn-primary { background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%); color: white; }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(37,99,235,0.3); }
        .btn-secondary { background: #f3f4f6; color: #374151; }
        .btn-secondary:hover { background: #e5e7eb; }
        .donations-list { background: white; border-radius: 1rem; padding: 2rem; box-shadow: 0 2px 12px rgba(0,0,0,0.06); border: 1px solid rgba(0,0,0,0.05); }
        .donations-list h2 { font-size: 1.5rem; font-weight: 800; color: #111827; margin-bottom: 1.5rem; }
        .donation-items { display: flex; flex-direction: column; gap: 1rem; }
        .donation-item { border: 1px solid #e5e7eb; border-radius: 0.8rem; padding: 1.5rem; background: #fafafa; display: flex; justify-content: space-between; align-items: center; transition: all 0.3s; }
        .donation-item:hover { background: white; border-color: #2563eb; }
        .donation-info { flex: 1; }
        .donor-name { font-weight: 700; color: #111827; font-size: 1rem; }
        .donation-date { font-size: 0.85rem; color: #6b7280; margin-top: 0.25rem; }
        .donation-msg { font-size: 0.9rem; color: #6b7280; margin-top: 0.5rem; }
        .donation-amount { font-size: 1.4rem; font-weight: 800; color: #10b981; }
      `}</style>

      <div className="page">
        <header className="header">
          <div className="header-content">
            <div className="header-left">
              <button className="back-button" onClick={() => navigate('/AdminDashboard')}>
                <ArrowLeft size={20} />
              </button>
              <div className="logo">
                <Heart fill="white" />
              </div>
              <div>
                <h1 className="header-title">Manage Donations</h1>
              </div>
            </div>
          </div>
        </header>

        <main className="main-content">
          <div className="page-header">
            <h2 className="page-title">Donation Management</h2>
            <p className="page-description">Track and manage all donations received</p>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <p className="stat-label">Total Donations</p>
              <p className="stat-value">${totalDonations.toLocaleString()}</p>
              <p className="stat-change">All-time total</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Total Donors</p>
              <p className="stat-value">{donations.length}</p>
              <p className="stat-change">Generous supporters</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Average Donation</p>
              <p className="stat-value">${(totalDonations / donations.length).toLocaleString()}</p>
              <p className="stat-change">Per donation</p>
            </div>
          </div>

          <div className="content-wrapper">
            <div className="form-section">
              <h2>Add New Donation</h2>
              
              <div className="form-group">
                <label>Donor Name *</label>
                <input
                  type="text"
                  placeholder="Enter donor name"
                  value={donationForm.donor}
                  onChange={(e) => setDonationForm({...donationForm, donor: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label>Amount ($) *</label>
                <input
                  type="number"
                  placeholder="Enter donation amount"
                  value={donationForm.amount}
                  onChange={(e) => setDonationForm({...donationForm, amount: e.target.value})}
                  min="0"
                />
              </div>

              <div className="form-group">
                <label>Date *</label>
                <input
                  type="date"
                  value={donationForm.date}
                  onChange={(e) => setDonationForm({...donationForm, date: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  placeholder="Optional message or note..."
                  value={donationForm.message}
                  onChange={(e) => setDonationForm({...donationForm, message: e.target.value})}
                />
              </div>

              <div className="form-actions">
                <button className="btn btn-primary" onClick={handleAddDonation}>
                  <Plus size={18} />
                  Add Donation
                </button>
                <button className="btn btn-secondary" onClick={() => setDonationForm({ donor: '', amount: '', date: '', message: '' })}>Clear</button>
              </div>
            </div>

            <div className="donations-list">
              <h2>Recent Donations</h2>
              <div className="donation-items">
                {donations.slice().reverse().map((donation) => (
                  <div key={donation.id} className="donation-item">
                    <div className="donation-info">
                      <p className="donor-name">{donation.donor}</p>
                      <p className="donation-date">{donation.date}</p>
                      {donation.message && <p className="donation-msg">{donation.message}</p>}
                    </div>
                    <p className="donation-amount">${donation.amount}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
