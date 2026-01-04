import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { useAuth } from '../App';
import { Heart, AlertCircle, Users, Calendar, Search, LogOut, BarChart3 } from 'lucide-react';

export default function PetDashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [verifiedReports, setVerifiedReports] = useState([]);
  const [verifiedModal, setVerifiedModal] = useState({ open: false, report: null });
  const [comments, setComments] = useState({});
  const [commentText, setCommentText] = useState('');
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editingCommentText, setEditingCommentText] = useState('');

  const recentPets = [
    { id: 'P-001', name: 'Max', type: 'Dog', status: 'Available', days: 3 },
    { id: 'P-002', name: 'Luna', type: 'Cat', status: 'Reported', days: 1 },
    { id: 'P-003', name: 'Rocky', type: 'Dog', status: 'Medical Care', days: 5 },
    { id: 'P-004', name: 'Bella', type: 'Cat', status: 'Available', days: 2 }
  ];

  const upcomingEvents = [
    { date: 'Dec 10', event: 'Vaccination Drive', location: 'Main Shelter', color: '#3b82f6', icon: '💉' },
    { date: 'Dec 12', event: 'Community Awareness Campaign', location: 'GenSan City Plaza', color: '#ec4899', icon: '📣' },
    { date: 'Dec 15', event: 'Volunteer Training', location: 'Office', color: '#10b981', icon: '👥' }
  ];

  useEffect(() => {
    const loggedIn = localStorage.getItem('loggedIn');
    if (!loggedIn) {
      navigate('/LogInPage');
    }
    
    // Load verified reports
    if (activeTab === 'verified') {
      const allReports = JSON.parse(localStorage.getItem('petReports') || '[]');
      const userEmail = localStorage.getItem('userEmail');
      const verified = allReports.filter(r => 
        r.reportStatus === 'Verified' || r.status === 'Verified'
      );
      setVerifiedReports(verified);
    }
  }, [navigate, activeTab]);

  const handleSignOut = () => {
    logout();
    navigate('/LogInPage');
  };

  const openVerifiedModal = (report) => setVerifiedModal({ open: true, report });
  const closeVerifiedModal = () => setVerifiedModal({ open: false, report: null });

  const loadComments = (reportId) => {
    const stored = JSON.parse(localStorage.getItem('petReportComments') || '{}');
    return stored[reportId] || [];
  };

  const saveComments = (reportId, reportComments) => {
    const stored = JSON.parse(localStorage.getItem('petReportComments') || '{}');
    stored[reportId] = reportComments;
    localStorage.setItem('petReportComments', JSON.stringify(stored));
    setComments({ ...comments, [reportId]: reportComments });
  };

  const addComment = (reportId) => {
    if (!commentText.trim()) return;
    const currentComments = loadComments(reportId);
    const userEmail = localStorage.getItem('userEmail') || 'Anonymous';
    const accounts = JSON.parse(localStorage.getItem('accounts') || '[]');
    const user = accounts.find(a => a.email && a.email.toLowerCase() === userEmail.toLowerCase());
    const commenterName = user ? user.name : userEmail;
    
    const newComment = {
      id: Date.now(),
      commenterEmail: userEmail,
      commenterName,
      text: commentText,
      createdAt: new Date().toLocaleString(),
      editedAt: null,
    };
    currentComments.push(newComment);
    saveComments(reportId, currentComments);
    setCommentText('');
  };

  const deleteComment = (reportId, commentId) => {
    const currentComments = loadComments(reportId);
    const updated = currentComments.filter(c => c.id !== commentId);
    saveComments(reportId, updated);
  };

  const startEditComment = (comment) => {
    setEditingCommentId(comment.id);
    setEditingCommentText(comment.text);
  };

  const saveEditComment = (reportId, commentId) => {
    if (!editingCommentText.trim()) return;
    const currentComments = loadComments(reportId);
    const updated = currentComments.map(c => {
      if (c.id === commentId) {
        return { ...c, text: editingCommentText, editedAt: new Date().toLocaleString() };
      }
      return c;
    });
    saveComments(reportId, updated);
    setEditingCommentId(null);
    setEditingCommentText('');
  };

  const cancelEditComment = () => {
    setEditingCommentId(null);
    setEditingCommentText('');
  };

  return (
    <>
      <style>{`
        * { margin:0; padding:0; box-sizing:border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif; }
        .dashboard { min-height:100vh; background: linear-gradient(135deg,#EBF4FF 0%,#FFE5F0 100%); }
        .header { background:white; box-shadow:0 2px 8px rgba(0,0,0,0.08); border-bottom:1px solid #e5e7eb; }
        .header-content { max-width:1280px; margin:0 auto; padding:1.2rem 1.5rem; display:flex; align-items:center; justify-content:space-between; }
        .header-left { display:flex; align-items:center; gap:1.2rem; }
        .logo { background: linear-gradient(135deg,#ec4899 0%,#f97316 100%); padding:0.65rem; border-radius:0.6rem; box-shadow:0 4px 12px rgba(236,72,153,0.3); }
        .header-title h1 { font-size:1.65rem; font-weight:800; color:#111827; }
        .header-title p { font-size:0.9rem; color:#6b7280; font-weight:500; }
        .header-buttons { display:flex; gap:1rem; align-items:center; }
        .admin-badge { background: linear-gradient(135deg,#f59e0b 0%,#ef4444 100%); color:white; padding:0.6rem 1.2rem; border-radius:0.6rem; font-size:0.85rem; font-weight:800; display:flex; align-items:center; gap:0.4rem; }
        .add-button { background: linear-gradient(135deg,#2563eb 0%,#1d4ed8 100%); color:white; padding:0.65rem 1.2rem; border-radius:0.6rem; border:none; cursor:pointer; display:flex; align-items:center; gap:0.6rem; font-weight:700; font-size:0.95rem; }
        .signout-button { background: linear-gradient(135deg,#ef4444 0%,#dc2626 100%); color:white; padding:0.65rem 1.2rem; border-radius:0.6rem; border:none; cursor:pointer; display:flex; align-items:center; gap:0.6rem; font-weight:700; font-size:0.95rem; }
        .main-content { max-width:1280px; margin:0 auto; padding:2.5rem 1.5rem; }
        .welcome-section { margin-bottom:2.5rem; }
        .welcome-section h2 { font-size:2rem; font-weight:800; color:#111827; margin-bottom:0.5rem; }
        .welcome-section p { font-size:1.05rem; color:#6b7280; }
        .stats-grid { display:grid; grid-template-columns: repeat(auto-fit,minmax(260px,1fr)); gap:1.8rem; margin-bottom:2.5rem; }
        .stat-card { background:white; border-radius:1rem; padding:1.8rem; box-shadow:0 2px 12px rgba(0,0,0,0.06); border:1px solid rgba(0,0,0,0.05); }
        .stat-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:1.2rem; }
        .stat-icon { padding:0.9rem; border-radius:0.7rem; box-shadow:0 4px 12px rgba(0,0,0,0.1); }
        .stat-icon svg { width:1.6rem; height:1.6rem; color:white; }
        .stat-icon.blue { background: linear-gradient(135deg,#3b82f6 0%,#2563eb 100%); }
        .stat-icon.pink { background: linear-gradient(135deg,#ec4899 0%,#db2777 100%); }
        .stat-icon.orange { background: linear-gradient(135deg,#f97316 0%,#ea580c 100%); }
        .stat-icon.green { background: linear-gradient(135deg,#10b981 0%,#059669 100%); }
        .trending-icon { width:1.4rem; height:1.4rem; color:#10b981; }
        .stat-label { font-size:0.95rem; color:#6b7280; margin-bottom:0.4rem; font-weight:600; }
        .stat-value { font-size:2.2rem; font-weight:800; color:#111827; margin-bottom:0.4rem; }
        .stat-change { font-size:0.82rem; color:#10b981; font-weight:600; }
        .content-grid { display:grid; grid-template-columns:1fr; gap:2rem; }
        @media (max-width:1024px) { .content-grid { grid-template-columns:1fr; } }
        .pets-section { background:white; border-radius:1rem; padding:1.8rem; box-shadow:0 2px 12px rgba(0,0,0,0.06); border:1px solid rgba(0,0,0,0.05); }
        .events-section { background:white; border-radius:1rem; padding:1.8rem; box-shadow:0 2px 12px rgba(0,0,0,0.06); border:1px solid rgba(0,0,0,0.05); margin-top:1rem; }
        .section-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:1.8rem; }
        .section-title { font-size:1.4rem; font-weight:800; color:#111827; }
        .search-box { position:relative; }
        .search-icon { position:absolute; left:0.9rem; top:50%; transform:translateY(-50%); width:1.3rem; height:1.3rem; color:#9ca3af; }
        .search-input { padding:0.65rem 1rem 0.65rem 2.8rem; border:2px solid #e5e7eb; border-radius:0.6rem; outline:none; font-size:0.95rem; background:#fafafa; }
        .pets-table { width:100%; border-collapse:collapse; }
        .pets-table thead tr { border-bottom:2px solid #e5e7eb; }
        .pets-table th { text-align:left; padding:0.9rem 1.2rem; font-size:0.9rem; font-weight:700; color:#374151; text-transform:uppercase; letter-spacing:0.5px; }
        .pets-table td { padding:1.2rem; font-size:0.95rem; color:#6b7280; }
        .pet-name { font-weight:700; color:#111827; font-size:1rem; }
        .status-badge { display:inline-block; padding:0.35rem 0.9rem; border-radius:9999px; font-size:0.8rem; font-weight:700; letter-spacing:0.3px; }
        .status-available { background:#d1fae5; color:#065f46; }
        .status-reported { background:#fff4e6; color:#92400e; }
        .status-medical { background:#fed7aa; color:#9a3412; }
        .events-list { display:flex; flex-direction:column; gap:1.2rem; }
        .event-item { border-left:5px solid; padding:1rem 1.2rem; border-radius:0 0.5rem 0.5rem 0; background:white; box-shadow:0 1px 3px rgba(0,0,0,0.08); transition:all 0.3s ease; }
        .event-item:hover { transform:translateY(-4px); box-shadow:0 8px 16px rgba(0,0,0,0.12); }
        .event-date { font-size:0.8rem; font-weight:800; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:0.4rem; opacity:0.7; }
        .event-name { font-size:1rem; font-weight:700; margin-bottom:0.3rem; color:#111827; }
        .event-location { font-size:0.85rem; color:#6b7280; }
        .view-all-button { width:100%; margin-top:1.8rem; background: linear-gradient(135deg,#2563eb 0%,#1d4ed8 100%); color:white; padding:0.85rem; border-radius:0.6rem; border:none; cursor:pointer; font-size:0.95rem; font-weight:700; transition:all 0.3s ease; }
        .view-all-button:hover { transform:translateY(-2px); box-shadow:0 8px 16px rgba(37,99,235,0.3); }
        .quick-actions { margin-top:2.5rem; background: linear-gradient(135deg,#2563eb 0%,#ec4899 100%); border-radius:1rem; padding:2.5rem; color:white; box-shadow:0 8px 24px rgba(37,99,235,0.3); }
        .actions-grid { display:grid; grid-template-columns: repeat(auto-fit,minmax(220px,1fr)); gap:1.2rem; }
        .action-button { background: rgba(255,255,255,0.18); padding:1.5rem; border-radius:0.8rem; border:1px solid rgba(255,255,255,0.2); cursor:pointer; text-align:left; color:white; }
        .action-button svg { width:2.5rem; height:2.5rem; margin-bottom:0.8rem; }
        .action-button p { font-weight:700; font-size:1.05rem; }
        .tabs-container { display:flex; gap:0.5rem; margin-bottom:1.5rem; border-bottom:2px solid #e5e7eb; }
        .tab-button { padding:1rem 1.5rem; background:none; border:none; cursor:pointer; font-size:0.95rem; font-weight:700; color:#6b7280; border-bottom:3px solid transparent; transition:all 0.3s ease; }
        .tab-button.active { color:#2563eb; border-bottom-color:#2563eb; }
        .tab-button:hover { color:#111827; }
        .verified-reports-section { background:white; border-radius:1rem; padding:1.8rem; box-shadow:0 2px 12px rgba(0,0,0,0.06); border:1px solid rgba(0,0,0,0.05); }
        .empty-state { text-align:center; padding:2rem; color:#6b7280; }
        .empty-state-icon { font-size:3rem; margin-bottom:0.5rem; }
        .reports-table { width:100%; border-collapse:collapse; font-size:0.9rem; }
        .reports-table thead tr { border-bottom:2px solid #e5e7eb; }
        .reports-table th { text-align:left; padding:1rem 1.2rem; font-weight:700; color:#374151; text-transform:uppercase; letter-spacing:0.5px; font-size:0.8rem; }
        .reports-table td { padding:1rem 1.2rem; border-bottom:1px solid #f3f4f6; color:#6b7280; }
        .reports-table tr:hover { background:#f9fafb; cursor:pointer; }
        .report-status-badge { display:inline-block; padding:0.35rem 0.6rem; border-radius:9999px; font-weight:800; background:#d1fae5; color:#065f46; }
        .modal-overlay { position: fixed; inset: 0; background: rgba(2,6,23,0.4); display:flex; align-items:center; justify-content:center; z-index:11000; }
        .modal-card { background:white; border-radius:0.8rem; width: min(880px, 96%); max-height: 80vh; overflow:auto; padding:1.2rem 1.4rem; box-shadow: 0 12px 40px rgba(2,6,23,0.2); border:1px solid rgba(0,0,0,0.06); animation: modalIn .28s ease; }
        .modal-header { display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:0.6rem; }
        .modal-title { font-weight:800; color:#111827; font-size:1rem; }
        .modal-row { display:flex; gap:12px; margin:0.6rem 0; }
        .modal-label { width:160px; color:#6b7280; font-weight:700; font-size:0.95rem; }
        .modal-value { color:#6b7280; font-weight:700; font-size:0.95rem; }
        @keyframes modalIn { from { transform: translateY(8px); opacity:0 } to { transform: translateY(0); opacity:1 } }
        .comments-section { margin-top: 1.5rem; border-top: 1px solid #e5e7eb; padding-top: 1.5rem; }
        .comments-title { font-weight: 800; color: #111827; margin-bottom: 1rem; font-size: 0.95rem; }
        .comments-list { display: flex; flex-direction: column; gap: 1rem; }
        .comment-item { background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 0.6rem; padding: 1rem; }
        .comment-header { display: flex; justify-content: space-between; align-items: flex-start; gap: 0.6rem; margin-bottom: 0.5rem; }
        .comment-meta { font-size: 0.85rem; color: #6b7280; font-weight: 700; }
        .comment-edited { font-size: 0.75rem; color: #999; font-style: italic; }
        .comment-text { color: #111827; font-size: 0.9rem; line-height: 1.4; margin-bottom: 0.6rem; }
        .case-inactive { background:#eef2ff; color:#3730a3; padding:0.35rem 0.6rem; border-radius:9999px; font-weight:800; display:inline-block; }
        .case-inprogress { background:#fff7ed; color:#c2410c; padding:0.35rem 0.6rem; border-radius:9999px; font-weight:800; display:inline-block; }
        .case-resolved { background:#d1fae5; color:#065f46; padding:0.35rem 0.6rem; border-radius:9999px; font-weight:800; display:inline-block; }
        .status-badge { display:inline-block; padding:0.4rem 0.9rem; border-radius:9999px; font-size:0.8rem; font-weight:700; }
        .status-pending { background:#fef3c7; color:#92400e; }
        .status-verified { background:#d1fae5; color:#065f46; }
        .status-invalid { background:#fee2e2; color:#b91c1c; }
        .comment-input-area { display: flex; gap: 0.6rem; margin-bottom: 1rem; }
        .comment-input { flex: 1; border: 1px solid #e5e7eb; border-radius: 0.5rem; padding: 0.6rem 0.8rem; font-size: 0.9rem; outline: none; background: #fafafa; }
        .comment-input:focus { background: white; border-color: #2563eb; }
        .comment-btn { background: #2563eb; color: white; border: none; padding: 0.6rem 1.2rem; border-radius: 0.5rem; cursor: pointer; font-weight: 700; font-size: 0.9rem; }
        .comment-btn:hover { background: #1d4ed8; }
        .comment-action-btn { background: none; border: none; cursor: pointer; font-size: 0.85rem; padding: 0.3rem 0.6rem; border-radius: 0.3rem; font-weight: 700; }
        .comment-edit-btn { color: #2563eb; }
        .comment-edit-btn:hover { background: #e0e7ff; }
        .comment-delete-btn { color: #b91c1c; }
        .comment-delete-btn:hover { background: #fee2e2; }
        .comment-edit-form { display: flex; gap: 0.6rem; }
        .comment-edit-input { flex: 1; border: 1px solid #e5e7eb; border-radius: 0.4rem; padding: 0.5rem 0.6rem; font-size: 0.9rem; outline: none; }
        .comment-edit-input:focus { border-color: #2563eb; }
        .comment-save-btn { background: #16a34a; color: white; border: none; padding: 0.4rem 0.8rem; border-radius: 0.4rem; cursor: pointer; font-weight: 700; font-size: 0.85rem; }
        .comment-cancel-btn { background: #f3f4f6; color: #111827; border: none; padding: 0.4rem 0.8rem; border-radius: 0.4rem; cursor: pointer; font-weight: 700; font-size: 0.85rem; }
        .comment-actions { display: flex; gap: 0.5rem; }
      `}</style>

      <div className="dashboard">
        <header className="header">
          <div className="header-content">
            <div className="header-left">
              <div className="logo">
                <Heart fill="white" />
              </div>
              <div className="header-title">
                <h1>A Heart for Paws</h1>
                <p>General Santos City</p>
              </div>
            </div>
            <div className="header-buttons">
              <button className="signout-button" onClick={handleSignOut}>
                <LogOut />
                Sign Out
              </button>
            </div>  
          </div>
        </header>

        <main className="main-content">
          <div className="tabs-container">
            <button 
              className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              📊 Overview
            </button>
            <button 
              className={`tab-button ${activeTab === 'verified' ? 'active' : ''}`}
              onClick={() => setActiveTab('verified')}
            >
              ✓ Verified Reports ({verifiedReports.length})
            </button>
          </div>

          {activeTab === 'overview' && (
            <>
              <div className="content-grid">
            <div className="pets-section">
              <div className="section-header">
                <h2 className="section-title">Recent Pets</h2>
                <div className="search-box">
                  <Search className="search-icon" />
                  <input
                    type="text"
                    placeholder="Search pets..."
                    className="search-input"
                  />
                </div>
              </div>

              <table className="pets-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                  </tr>
                </thead>
                <tbody>
                  {recentPets.map((pet, idx) => (
                    <tr key={idx}>
                      <td>{pet.id}</td>
                      <td className="pet-name">{pet.name}</td>
                      <td>{pet.type}</td>
                      <td>
                        <span className={`status-badge ${
                          pet.status === 'Available' ? 'status-available' :
                          pet.status === 'Reported' ? 'status-reported' :
                          'status-medical'
                        }`}>
                          {pet.status}
                        </span>
                      </td>
                      <td>{pet.days}d ago</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <button className="view-all-button" type="button" onClick={() => navigate('/AllPets')}>
                View All Pets
              </button>
            </div>

            <div className="events-section">
              <div className="events-header">
                <Calendar className="calendar-icon" />
                <h2 className="section-title">Upcoming Events</h2>
              </div>

              <div className="events-list">
                {upcomingEvents.map((event, idx) => (
                  <div key={idx} className="event-item" style={{ borderLeftColor: event.color }}>
                    <p className="event-date">{event.date} {event.icon}</p>
                    <p className="event-name">{event.event}</p>
                    <p className="event-location">📍 {event.location}</p>
                  </div>
                ))}
              </div>

              <button className="view-all-button">
                View All Events
              </button>
            </div>
          </div>
            </>
          )}

          {activeTab === 'overview' && (
            <div className="quick-actions">
            <h2>Quick Actions</h2>
            <div className="actions-grid">
              <button className="action-button" title="Report a found/lost pet" onClick={() => navigate('/ReportPet')}>
                <AlertCircle />
                <p>Report Pet</p>
              </button>
              <button className="action-button" title="Sign up to volunteer" onClick={() => navigate('/Volunteer')}>
                <Users />
                <p>Volunteer</p>
              </button>
              <button className="action-button" title="Give a donation" onClick={() => navigate('/GiveDonation')}>
                <BarChart3 />
                <p>Give Donation</p>
              </button>
              <button className="action-button" title="View your donations" onClick={() => navigate('/MyDonations')}>
                <BarChart3 />
                <p>My Donations</p>
              </button>
              <button className="action-button" title="View your reports" onClick={() => navigate('/MyReports')}>
                <AlertCircle />
                <p>My Reports</p>
              </button>
            </div>
          </div>
          )}

          {activeTab === 'verified' && (
            <div className="verified-reports-section">
              <div className="section-header" style={{ marginBottom: '1.5rem' }}>
                <h2 className="section-title">Verified Pet Reports</h2>
              </div>

              {verifiedReports.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state-icon">📭</div>
                  <p>No verified reports yet. Check back later for updates on lost and found pets in your area.</p>
                </div>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table className="reports-table">
                    <thead>
                      <tr>
                        <th>Pet Name</th>
                        <th>Location</th>
                        <th>Date Submitted</th>
                        <th>Contact</th>
                      </tr>
                    </thead>
                    <tbody>
                      {verifiedReports.map((report) => (
                        <tr key={report.id} onClick={() => openVerifiedModal(report)} style={{ cursor: 'pointer' }}>
                          <td style={{ fontWeight: 700, color: '#111827' }}>{report.petName}</td>
                          <td>{report.location}</td>
                          <td>{report.submittedDate}</td>
                          <td>{report.contactInfo}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </main>

        {verifiedModal.open && verifiedModal.report && (() => {
          const accounts = JSON.parse(localStorage.getItem('accounts') || '[]');
          const reporter = accounts.find(a => a.email && verifiedModal.report.submittedBy && a.email.toLowerCase() === verifiedModal.report.submittedBy.toLowerCase());
          const reporterName = reporter ? reporter.name : (verifiedModal.report.submittedBy || 'Anonymous');
          const reporterEmail = verifiedModal.report.submittedBy || (reporter && reporter.email) || 'Unknown';
          const reportComments = loadComments(verifiedModal.report.id);
          return (
            <div className="modal-overlay" onClick={closeVerifiedModal}>
              <div className="modal-card" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                  <div>
                    <div className="modal-title">Report ID: {verifiedModal.report.id}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button onClick={closeVerifiedModal} style={{ background: '#f3f4f6', border: 'none', padding: '0.5rem', borderRadius: 8, cursor: 'pointer' }}>Close</button>
                  </div>
                </div>

                <div className="modal-row"><div className="modal-label">Pet Description</div><div className="modal-value">{verifiedModal.report.petName}</div></div>
                <div className="modal-row"><div className="modal-label">Location</div><div className="modal-value">{verifiedModal.report.location}</div></div>
                <div className="modal-row"><div className="modal-label">Contact Info</div><div className="modal-value">{verifiedModal.report.contactInfo}</div></div>
                <div className="modal-row"><div className="modal-label">Submitted By</div><div className="modal-value">{reporterName}</div></div>
                <div className="modal-row"><div className="modal-label">User Email</div><div className="modal-value">{reporterEmail}</div></div>
                <div className="modal-row"><div className="modal-label">Date Submitted</div><div className="modal-value">{verifiedModal.report.submittedDate}</div></div>
                <div className="modal-row"><div className="modal-label">Report Status</div><div className="modal-value">
                  <span className={`status-badge ${(verifiedModal.report.reportStatus || verifiedModal.report.status) === 'Verified' ? 'status-verified' : 'status-pending'}`}>
                    {verifiedModal.report.reportStatus || verifiedModal.report.status || 'Verified'}
                  </span>
                </div></div>
                <div className="modal-row"><div className="modal-label">Case Status</div><div className="modal-value">
                  {(() => {
                    const cs = (verifiedModal.report.caseStatus || 'Inactive');
                    const cls = cs === 'Inactive' ? 'case-inactive' : cs === 'In-Progress' ? 'case-inprogress' : 'case-resolved';
                    return <span className={cls}>{cs}</span>;
                  })()}
                </div></div>

                {reportComments.length > 0 && (
                  <div className="comments-section">
                    <div className="comments-title">💬 Comments ({reportComments.length})</div>
                    <div className="comment-input-area">
                      <input
                        type="text"
                        className="comment-input"
                        placeholder="Add a comment..."
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            addComment(verifiedModal.report.id);
                          }
                        }}
                      />
                      <button className="comment-btn" onClick={() => addComment(verifiedModal.report.id)}>Post</button>
                    </div>
                    <div className="comments-list">
                      {reportComments.map((comment) => {
                        const userEmail = localStorage.getItem('userEmail') || '';
                        const isOwnComment = comment.commenterEmail === userEmail;
                        return (
                          <div key={comment.id} className="comment-item">
                            <div className="comment-header">
                              <div>
                                <div className="comment-meta">{comment.commenterName}</div>
                                <div className="comment-meta">{comment.createdAt}</div>
                                {comment.editedAt && <div className="comment-edited">(edited {comment.editedAt})</div>}
                              </div>
                              {isOwnComment && editingCommentId !== comment.id && (
                                <div className="comment-actions">
                                  <button className="comment-action-btn comment-edit-btn" onClick={() => startEditComment(comment)}>Edit</button>
                                  <button className="comment-action-btn comment-delete-btn" onClick={() => deleteComment(verifiedModal.report.id, comment.id)}>Delete</button>
                                </div>
                              )}
                            </div>
                            {editingCommentId === comment.id ? (
                              <div className="comment-edit-form">
                                <input
                                  type="text"
                                  className="comment-edit-input"
                                  value={editingCommentText}
                                  onChange={(e) => setEditingCommentText(e.target.value)}
                                />
                                <button className="comment-save-btn" onClick={() => saveEditComment(verifiedModal.report.id, comment.id)}>Save</button>
                                <button className="comment-cancel-btn" onClick={cancelEditComment}>Cancel</button>
                              </div>
                            ) : (
                              <div className="comment-text">{comment.text}</div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
                {reportComments.length === 0 && (
                  <div className="comments-section">
                    <div className="comments-title">💬 Comments</div>
                    <div className="comment-input-area">
                      <input
                        type="text"
                        className="comment-input"
                        placeholder="Add a comment..."
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            addComment(verifiedModal.report.id);
                          }
                        }}
                      />
                      <button className="comment-btn" onClick={() => addComment(verifiedModal.report.id)}>Post</button>
                    </div>
                    <div style={{ color: '#9ca3af', fontSize: '0.9rem', textAlign: 'center', padding: '1rem' }}>No comments yet. Be the first to comment!</div>
                  </div>
                )}
              </div>
            </div>
          );
        })()}
      </div>
    </>
  );
}
