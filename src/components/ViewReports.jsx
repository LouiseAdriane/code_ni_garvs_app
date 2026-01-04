import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import { Heart, ArrowLeft, Search } from 'lucide-react';

export default function ViewReports() {
  const navigate = useNavigate();
  const { } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [reports] = useState([
    { id: 'R-001', petName: 'Stray Dog Spotted', location: 'Downtown GenSan', reporter: 'Maria Santos', date: 'Dec 15, 2025', status: 'Pending', description: 'Brown dog with collar spotted near City Hall' },
    { id: 'R-002', petName: 'Cat in Need of Help', location: 'Lagao District', reporter: 'Juan Dela Cruz', date: 'Dec 14, 2025', status: 'In Progress', description: 'Injured cat found by the road, needs medical attention' },
    { id: 'R-003', petName: 'Injured Bird Found', location: 'City Park', reporter: 'Ana Luna', date: 'Dec 13, 2025', status: 'Resolved', description: 'Wing injury, successfully treated and released' },
    { id: 'R-004', petName: 'Lost Puppy', location: 'Barangay 2-A', reporter: 'Carlos Reyes', date: 'Dec 12, 2025', status: 'Resolved', description: 'Puppy reunited with owner' },
  ]);

  useEffect(() => {
    const loggedIn = localStorage.getItem('loggedIn') === 'true';
    const userRole = localStorage.getItem('userRole');
    if (!loggedIn || userRole !== 'admin') {
      navigate('/LogInPage');
    }
  }, [navigate]);

  const filteredReports = reports.filter(report =>
    report.petName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.reporter.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif; background: #f9fafb; }
        .page { min-height: 100vh; background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%); }
        .header { background: white; box-shadow: 0 4px 16px rgba(0,0,0,0.1); border-bottom: 2px solid #e5e7eb; }
        .header-content { max-width: 1400px; margin: 0 auto; padding: 1.5rem 2rem; display: flex; align-items: center; justify-content: space-between; }
        .header-left { display: flex; align-items: center; gap: 1.2rem; }
        .back-button { background: none; border: none; cursor: pointer; padding: 0.6rem; display: flex; align-items: center; gap: 0.5rem; color: #2563eb; font-weight: 700; transition: all 0.3s; }
        .back-button:hover { color: #1d4ed8; transform: translateX(-2px); }
        .logo { background: linear-gradient(135deg, #ec4899 0%, #f97316 100%); padding: 0.7rem; border-radius: 0.8rem; box-shadow: 0 4px 12px rgba(236, 72, 153, 0.3); }
        .header-title { font-size: 1.8rem; font-weight: 800; color: #111827; }
        .main-content { max-width: 1400px; margin: 0 auto; padding: 2.5rem 2rem; }
        .page-header { margin-bottom: 2.5rem; }
        .page-title { font-size: 2.5rem; font-weight: 900; color: #111827; margin-bottom: 0.6rem; letter-spacing: -0.5px; }
        .page-description { font-size: 1.1rem; color: #6b7280; font-weight: 500; }
        .search-section { display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; margin-bottom: 2.5rem; }
        .search-box { position: relative; flex: 1; max-width: 500px; }
        .search-icon { position: absolute; left: 1.2rem; top: 50%; transform: translateY(-50%); width: 1.3rem; height: 1.3rem; color: #9ca3af; }
        .search-input { width: 100%; padding: 0.85rem 1.2rem 0.85rem 3rem; border: 2.5px solid #e5e7eb; border-radius: 0.8rem; outline: none; font-size: 1rem; background: white; transition: all 0.3s; font-weight: 500; }
        .search-input:focus { border-color: #2563eb; box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1); }
        .reports-count { background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%); color: white; padding: 0.75rem 1.5rem; border-radius: 0.8rem; font-weight: 800; font-size: 0.95rem; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3); }
        .reports-container { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 1.5rem; }
        .report-card { background: white; border: 1px solid #e5e7eb; border-radius: 1rem; padding: 1.5rem; box-shadow: 0 2px 12px rgba(0,0,0,0.05); transition: all 0.3s; }
        .report-card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(0,0,0,0.1); border-color: #2563eb; }
        .report-header { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 1rem; gap: 1rem; }
        .report-title { font-weight: 800; color: #111827; font-size: 1.15rem; flex: 1; line-height: 1.4; }
        .status-badge { display: inline-block; padding: 0.45rem 1rem; border-radius: 9999px; font-size: 0.8rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.3px; white-space: nowrap; }
        .status-pending { background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); color: #78350f; border: 1px solid #fcd34d; }
        .status-progress { background: linear-gradient(135deg, #e0f2fe 0%, #cffafe 100%); color: #0c4a6e; border: 1px solid #a5f3fc; }
        .status-resolved { background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%); color: #065f46; border: 1px solid #6ee7b7; }
        .report-details { display: grid; grid-template-columns: 1fr 1fr; gap: 1.2rem; margin-bottom: 1.2rem; padding: 1.2rem; background: #f9fafb; border-radius: 0.8rem; border: 1px solid #f3f4f6; }
        .report-details > div:last-child { grid-column: 1 / -1; }
        .detail-item { display: flex; flex-direction: column; }
        .detail-label { color: #9ca3af; font-size: 0.75rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 0.4rem; }
        .detail-value { color: #111827; font-weight: 700; font-size: 1rem; }
        .report-description { color: #374151; font-size: 0.95rem; line-height: 1.6; padding: 1rem; background: #f9fafb; border-left: 3px solid #2563eb; border-radius: 0.4rem; }
        .empty-state { text-align: center; background: white; border: 2px dashed #e5e7eb; border-radius: 1rem; padding: 3rem 2rem; }
        .empty-state h3 { font-size: 1.3rem; font-weight: 800; color: #374151; margin-bottom: 0.5rem; }
        .empty-state p { color: #6b7280; }
        @media (max-width: 768px) { .search-section { flex-direction: column; } .search-box { max-width: 100%; } .reports-container { grid-template-columns: 1fr; } .report-details { grid-template-columns: 1fr; } .report-details > div:last-child { grid-column: 1; } }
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
                <h1 className="header-title">View Reports</h1>
              </div>
            </div>
          </div>
        </header>

        <main className="main-content">
          <div className="page-header">
            <h2 className="page-title">Pet Reports</h2>
            <p className="page-description">View and manage all pet reports submitted by the community</p>
          </div>

          <div className="search-section">
            <div className="search-box">
              <Search className="search-icon" />
              <input
                type="text"
                placeholder="Search by pet name, location, or reporter..."
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="reports-count">
              {filteredReports.length} Report{filteredReports.length !== 1 ? 's' : ''}
            </div>
          </div>

          {filteredReports.length > 0 ? (
            <div className="reports-container">
              {filteredReports.map((report) => (
                <div key={report.id} className="report-card">
                  <div className="report-header">
                    <h3 className="report-title">{report.petName}</h3>
                    <span className={`status-badge ${
                      report.status === 'Pending' ? 'status-pending' :
                      report.status === 'In Progress' ? 'status-progress' :
                      'status-resolved'
                    }`}>
                      {report.status}
                    </span>
                  </div>

                  <div className="report-details">
                    <div className="detail-item">
                      <span className="detail-label">Location</span>
                      <span className="detail-value">{report.location}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Reporter</span>
                      <span className="detail-value">{report.reporter}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Report Date</span>
                      <span className="detail-value">{report.date}</span>
                    </div>
                  </div>

                  <div className="report-description">
                    {report.description}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No reports found</h3>
              <p>Try adjusting your search criteria</p>
            </div>
          )}
        </main>
      </div>
    </>
  );
}
