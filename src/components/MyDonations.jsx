import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, ArrowLeft } from 'lucide-react';

export default function MyDonations() {
  const navigate = useNavigate();
  const [donations] = useState([
    { date: 'Dec 01, 2025', amount: 500 },
    { date: 'Dec 10, 2025', amount: 1000 },
  ]);

  useEffect(() => {
    const loggedIn = localStorage.getItem('loggedIn');
    if (!loggedIn || loggedIn !== 'true') {
      navigate('/LogInPage');
    }
  }, [navigate]);

  const total = donations.reduce((sum, d) => sum + d.amount, 0);

  return (
    <>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif; background: #f9fafb; }
        .page { min-height: 100vh; background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%); }

        .back-button {
          background: #f3f4f6;
          border: none;
          border-radius: 0.6rem;
          padding: 0.65rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          color: #374151;
        }

        .back-button:hover {
          background: #e5e7eb;
          transform: translateX(-2px);
        }

        .header-title h1 {
          font-size: 1.55rem;
          font-weight: 600;
          color: #111827;
          letter-spacing: -0.5px;
        }

        .content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2.5rem 1.5rem;
        }

        .card {
          background: white;
          border-radius: 1.2rem;
          padding: 2.5rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .icon-badge {
          background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
          padding: 1rem;
          border-radius: 0.8rem;
          box-shadow: 0 4px 12px rgba(249, 115, 22, 0.3);
        }

        .icon-badge svg {
          width: 2rem;
          height: 2rem;
          color: white;
          stroke-width: 2;
        }

        .card-header h2 {
          font-size: 1.8rem;
          font-weight: 800;
          color: #111827;
          letter-spacing: -0.5px;
        }

        .donation-list {
          margin-top: 2rem;
        }

        .donation-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.2rem;
          background: #fafafa;
          border: 2px solid #ffe8cc;
          border-radius: 0.8rem;
          transition: all 0.3s ease;
          margin-bottom: 1rem;
        }

        .donation-item:hover {
          background: white;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(249, 115, 22, 0.15);
        }

        .donation-info {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex: 1;
        }

        .donation-icon {
          width: 3rem;
          height: 3rem;
          background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
          border-radius: 0.6rem;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 700;
        }

        .donation-details {
          flex: 1;
        }

        .donation-date {
          color: #6b7280;
          font-size: 0.9rem;
          font-weight: 600;
        }

        .donation-status {
          color: #111827;
          font-weight: 700;
          font-size: 0.95rem;
          margin-top: 0.2rem;
        }

        .donation-amount {
          font-weight: 800;
          color: #ea580c;
          font-size: 1.2rem;
        }

        .summary-box {
          background: linear-gradient(135deg, #fed7aa 0%, #fdba74 100%);
          border: 2px solid #fb923c;
          border-radius: 1rem;
          padding: 1.5rem;
          margin-top: 2rem;
          text-align: center;
        }

        .summary-label {
          color: #7c2d12;
          font-weight: 600;
          font-size: 0.95rem;
        }

        .summary-total {
          color: #7c2d12;
          font-size: 2.5rem;
          font-weight: 800;
          margin-top: 0.5rem;
        }

        .button {
          background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
          color: white;
          border: none;
          padding: 0.8rem 1.5rem;
          border-radius: 0.6rem;
          cursor: pointer;
          font-weight: 700;
          transition: all 0.3s ease;
          margin-top: 1.5rem;
        }

        .button:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(249, 115, 22, 0.3);
        }
      `}</style>

      <div className="page">
        <header className="header">
          <div className="header-content">
            <button className="back-button" onClick={() => navigate(-1)} title="Go back">
              <ArrowLeft size={20} />
            </button>
            <h1 className="header-title">My Donations</h1>
          </div>
        </header>

        <div className="content">
          <div className="card">
            <div className="card-header">
              <div className="icon-badge">
                <Heart />
              </div>
              <div>
                <h2>Your Donations</h2>
              </div>
            </div>

            {donations.length > 0 ? (
              <>
                <div className="donation-list">
                  {donations.map((donation, idx) => (
                    <div key={idx} className="donation-item">
                      <div className="donation-info">
                        <div className="donation-icon">❤️</div>
                        <div className="donation-details">
                          <div className="donation-date">{donation.date}</div>
                          <div className="donation-status">Donation received</div>
                        </div>
                      </div>
                      <div className="donation-amount">PHP {donation.amount}</div>
                    </div>
                  ))}
                </div>

                <div className="summary-box">
                  <div className="summary-label">Total Donated</div>
                  <div className="summary-total">PHP {total}</div>
                </div>
              </>
            ) : (
              <p>No donations yet.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
