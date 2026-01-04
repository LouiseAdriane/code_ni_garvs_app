import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft } from 'lucide-react';

export default function MyReports() {
  const navigate = useNavigate();
  const [myReports, setMyReports] = useState([
    { id: 'R-001', petName: 'Stray Dog', location: 'Downtown', date: 'Dec 12, 2025', status: 'Pending', description: 'Brown dog with white spots' },
    { id: 'R-002', petName: 'Lost Cat', location: 'Lagao District', date: 'Dec 08, 2025', status: 'Resolved', description: 'Orange tabby cat, very friendly' }
  ]);

  useEffect(() => {
    const loggedIn = localStorage.getItem('loggedIn');
    if (!loggedIn || loggedIn !== 'true') {
      navigate('/LogInPage');
    }
  }, [navigate]);

  const handleDeleteReport = (id) => {
    setMyReports(myReports.filter(r => r.id !== id));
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
        .header-title h1 { font-size: 1.65rem; font-weight: 800; color: #111827; }
        .content { max-width: 900px; margin: 0 auto; padding: 2rem 1.5rem; }
        .card { background: white; border-radius: 1rem; padding: 2rem; box-shadow: 0 2px 12px rgba(0,0,0,0.06); border: 1px solid rgba(0,0,0,0.05); }
        .card-header { display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem; }
        .card-header h2 { font-size: 1.5rem; font-weight: 800; color: #111827; }
        .icon-badge { display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 10px; background: linear-gradient(135deg, #ef4444 0%, #f59e0b 100%); color: white; }
        .report-list { margin-top: 1rem; }
        .report-item { display: flex; align-items: center; justify-content: space-between; padding: 1rem; border: 1px solid #e5e7eb; border-radius: 0.8rem; background: #fafafa; margin-bottom: 0.8rem; }
        .report-info { display: flex; align-items: center; gap: 0.8rem; flex: 1; }
        .report-icon { width: 2.2rem; height: 2.2rem; background: #fef3c7; color: #92400e; display: flex; align-items: center; justify-content: center; border-radius: 0.6rem; font-size: 1rem; font-weight: 800; }
        .report-details { flex: 1; }
        .report-name { font-weight: 800; color: #111827; }
        .report-meta { color: #6b7280; font-size: 0.9rem; }
        .report-desc { color: #374151; font-size: 0.95rem; margin-top: 0.4rem; }
        .report-status { display: inline-block; padding: 0.35rem 0.8rem; border-radius: 9999px; font-size: 0.8rem; font-weight: 700; }
        .status-pending { background: #fff4e6; color: #92400e; }
        .status-resolved { background: #d1fae5; color: #065f46; }
        .report-actions { border-top: 1px solid #e5e7eb; padding-top: 0.8rem; margin-top: 0.8rem; display: flex; justify-content: flex-end; }
        .btn { border: none; padding: 0.6rem 1rem; border-radius: 0.6rem; font-weight: 700; cursor: pointer; }
        .btn-delete { background: #fee2e2; color: #991b1b; }
        .btn-delete:hover { background: #fecaca; }
        .empty-state { text-align: center; padding: 1.5rem; }
        .empty-icon { font-size: 2rem; }
        .btn-primary { border: none; background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%); color: white; padding: 0.7rem 1rem; border-radius: 0.6rem; font-weight: 700; display: inline-flex; align-items: center; gap: 0.4rem; cursor: pointer; }
      `}</style>

      <div className="page">
        <header className="header">
          <div className="header-content">
            <button className="back-button" onClick={() => navigate(-1)}>
              <ArrowLeft size={20} />
            </button>
            <div className="header-title">
              <h1>My Reports</h1>
            </div>
          </div>
        </header>

        <main className="content">
          <div className="card">
            <div className="card-header">
              <div className="icon-badge">
                <AlertCircle />
              </div>
              <h2>Submitted Reports</h2>
            </div>

            {myReports.length > 0 ? (
              <div className="report-list">
                {myReports.map((report) => (
                  <div key={report.id} className="report-item">
                    <div className="report-info">
                      <div className="report-icon">📋</div>
                      <div className="report-details">
                        <div className="report-name">{report.petName}</div>
                        <div className="report-meta">📍 {report.location}</div>
                        <div className="report-meta">📅 {report.date}</div>
                        {report.description && <div className="report-desc">{report.description}</div>}
                      </div>
                    </div>
                    <span className={`report-status ${report.status === 'Pending' ? 'status-pending' : 'status-resolved'}`}>
                      {report.status}
                    </span>
                  </div>
                ))}
                <div className="report-actions" style={{marginTop: '0.5rem', borderTop: 'none', paddingTop: '0'}}>
                  <button className="btn btn-delete" onClick={() => handleDeleteReport(myReports[myReports.length - 1].id)}>
                    Delete Last Report
                  </button>
                </div>
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">📋</div>
                <p>You haven't submitted any reports yet.</p>
                <button className="btn-primary" onClick={() => navigate('/ReportPet')}>
                  <AlertCircle size={18} />
                  Submit Your First Report
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
