import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { useAuth } from '../App';
import { Heart, Dog, AlertCircle, Users, Calendar, TrendingUp, Plus, Search, LogOut, FileText, BarChart3, Edit, Check, X, Trash2 } from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [submittedReports, setSubmittedReports] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState({});
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const navigate = useNavigate();
  const { logout } = useAuth();

  // Load reports from localStorage on component mount or when tab changes
  useEffect(() => {
    const reports = JSON.parse(localStorage.getItem('petReports') || '[]');
    setSubmittedReports(reports);
  }, [activeTab]);

  const persistReports = (reports) => {
    localStorage.setItem('petReports', JSON.stringify(reports));
    setSubmittedReports(reports);
  };

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type }), 3000);
  };

  const startEdit = (report) => {
    setEditingId(report.id);
    const initialReportStatus = report.reportStatus || report.status || 'Pending';
    const initialCaseStatus = (initialReportStatus === 'Pending' || initialReportStatus === 'Invalid') ? 'Inactive' : (report.caseStatus || 'Inactive');
    setEditDraft({
      reportStatus: initialReportStatus,
      caseStatus: initialCaseStatus,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditDraft({});
  };

  const saveEdit = (id) => {
    const updated = submittedReports.map(r => {
      if (r.id === id) {
        // Enforce: if reportStatus is Pending or Invalid, caseStatus must be Inactive
        const finalReportStatus = editDraft.reportStatus;
        const finalCaseStatus = (finalReportStatus === 'Pending' || finalReportStatus === 'Invalid') ? 'Inactive' : editDraft.caseStatus;
        return { ...r, reportStatus: finalReportStatus, caseStatus: finalCaseStatus };
      }
      return r;
    });
    persistReports(updated);
    setEditingId(null);
    setEditDraft({});
    showToast('Report updated', 'success');
  };

  // perform delete without browser confirm (used after custom confirm)
  const performDelete = (id) => {
    const updated = submittedReports.filter(r => r.id !== id);
    persistReports(updated);
    if (editingId === id) cancelEdit();
    showToast('Report deleted', 'success');
  };

  const [confirm, setConfirm] = useState({ show: false, type: null, id: null, message: '' });
  const [modal, setModal] = useState({ open: false, report: null });
  const [comments, setComments] = useState({});
  const [commentText, setCommentText] = useState('');
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editingCommentText, setEditingCommentText] = useState('');

  const promptConfirm = (type, id) => {
    const message = type === 'delete' ? 'Delete this report permanently?' : 'Save changes to this report?';
    setConfirm({ show: true, type, id, message });
  };

  const handleConfirm = () => {
    if (!confirm.type) return;
    if (confirm.type === 'delete') {
      performDelete(confirm.id);
    } else if (confirm.type === 'save') {
      saveEdit(confirm.id);
    }
    setConfirm({ show: false, type: null, id: null, message: '' });
  };

  const cancelConfirm = () => setConfirm({ show: false, type: null, id: null, message: '' });

  const openModal = (report) => setModal({ open: true, report });
  const closeModal = () => setModal({ open: false, report: null });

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

  const stats = [
    { label: 'Total Pets', value: '127', icon: Dog, color: 'blue', change: '+12 this month' },
    { label: 'Reports', value: '21', icon: FileText, color: 'pink', change: '+4 this month' },
    { label: 'Pending Cases', value: '15', icon: AlertCircle, color: 'orange', change: '5 urgent' },
    { label: 'Donations', value: '$9,420', icon: BarChart3, color: 'green', change: '+$1,120 this month' }
  ];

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
    const userRole = localStorage.getItem('userRole');
    if (!loggedIn || userRole !== 'admin') {
      navigate('/LogInPage');
    }
  }, [navigate]);

  const handleSignOut = () => {
    logout();
    navigate('/LogInPage');
  };

  return (
    <>
      <style>{`
        * { margin:0; padding:0; box-sizing:border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif; }

        .page { min-height:100vh; background: linear-gradient(135deg, #EBF4FF 0%, #FFE5F0 100%); }
        .header { background:white; box-shadow:0 2px 8px rgba(0,0,0,0.08); border-bottom:1px solid #e5e7eb; position: sticky; top: 0; z-index: 100; }
        .header-content { max-width:1280px; margin:0 auto; padding:1.2rem 1.5rem; display:flex; align-items:center; justify-content:space-between; }
        .header-left { display:flex; align-items:center; gap:1.2rem; }
        .logo { background: linear-gradient(135deg,#ec4899 0%,#f97316 100%); padding:0.65rem; border-radius:0.6rem; box-shadow:0 4px 12px rgba(236,72,153,0.3); }
        .header-title h1 { font-size:1.65rem; font-weight:800; color:#111827; }
        .header-title p { font-size:0.9rem; color:#6b7280; font-weight:500; }
        .header-buttons { display:flex; gap:1rem; align-items:center; }
        .admin-badge { background:#fef3c7; color:#92400e; padding:0.45rem 0.8rem; border-radius:0.5rem; font-weight:800; font-size:0.8rem; }
        .signout-button { background: linear-gradient(135deg,#ef4444 0%,#dc2626 100%); color:white; padding:0.65rem 1.2rem; border-radius:0.6rem; border:none; cursor:pointer; display:flex; align-items:center; gap:0.6rem; font-weight:700; font-size:0.95rem; }
        .signout-button:hover { transform: translateY(-2px); box-shadow:0 6px 18px rgba(239,68,68,0.35); }

        .main-content { max-width:1280px; margin:0 auto; padding:2.5rem 1.5rem; }
        .welcome-section { margin-bottom:2rem; }
        .welcome-section h2 { font-size:2rem; font-weight:800; color:#111827; margin-bottom:0.4rem; }
        .welcome-section p { font-size:1.05rem; color:#6b7280; }

        .stats-grid { display:grid; grid-template-columns: repeat(auto-fit,minmax(220px,1fr)); gap:1.2rem; margin-bottom:2rem; }
        .stat-card { background:white; border-radius:1rem; padding:1.4rem; box-shadow:0 2px 12px rgba(0,0,0,0.06); border:1px solid rgba(0,0,0,0.05); }
        .stat-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:0.6rem; }
        .stat-icon { width:2.4rem; height:2.4rem; border-radius:0.6rem; display:flex; align-items:center; justify-content:center; color:white; }
        .stat-icon.blue { background: linear-gradient(135deg,#2563eb 0%,#1d4ed8 100%); }
        .stat-icon.pink { background: linear-gradient(135deg,#ec4899 0%,#db2777 100%); }
        .stat-icon.orange { background: linear-gradient(135deg,#f97316 0%,#ea580c 100%); }
        .stat-icon.green { background: linear-gradient(135deg,#10b981 0%,#059669 100%); }
        .trending-icon { color:#6b7280; }
        .stat-label { font-size:0.9rem; color:#6b7280; font-weight:700; text-transform:uppercase; letter-spacing:0.4px; }
        .stat-value { font-size:1.6rem; font-weight:800; color:#111827; }
        .stat-change { font-size:0.85rem; color:#6b7280; }

        .content-grid { display:grid; grid-template-columns: 1.2fr 0.8fr; gap:1.6rem; }
        @media (max-width: 1024px){ .content-grid { grid-template-columns: 1fr; } }

        .pets-section, .events-section { background:white; border-radius:1rem; padding:1.8rem; box-shadow:0 2px 12px rgba(0,0,0,0.06); border:1px solid rgba(0,0,0,0.05); }
        .section-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:1.2rem; }
        .section-title { font-size:1.3rem; font-weight:800; color:#111827; }
        .search-box { position:relative; }
        .search-icon { position:absolute; left:0.9rem; top:50%; transform:translateY(-50%); width:1.2rem; height:1.2rem; color:#9ca3af; }
        .search-input { padding:0.65rem 1rem 0.65rem 2.6rem; border:2px solid #e5e7eb; border-radius:0.6rem; outline:none; font-size:0.95rem; background:#fafafa; }

        .pets-table { width:100%; border-collapse:collapse; }
        .pets-table thead tr { border-bottom:2px solid #e5e7eb; }
        .pets-table th { text-align:left; padding:0.9rem 1.2rem; font-size:0.9rem; font-weight:700; color:#374151; text-transform:uppercase; letter-spacing:0.5px; }
        .pets-table td { padding:1rem 1.2rem; font-size:0.95rem; color:#6b7280; border-bottom:1px solid #f3f4f6; }
        .pet-name { font-weight:800; color:#111827; }
        .status-badge { display:inline-block; padding:0.4rem 0.9rem; border-radius:9999px; font-size:0.8rem; font-weight:700; }
        .status-available { background:#d1fae5; color:#065f46; }
        .status-reported { background:#fff4e6; color:#92400e; }
        .status-medical { background:#fee2e2; color:#b91c1c; }
        .view-all-button { width:100%; margin-top:1rem; background: linear-gradient(135deg,#2563eb 0%,#1d4ed8 100%); color:white; padding:0.85rem; border-radius:0.6rem; border:none; cursor:pointer; font-size:0.95rem; font-weight:700; }
        .view-all-button:hover { transform:translateY(-2px); box-shadow:0 8px 16px rgba(37,99,235,0.3); }

        .tabs-container { display:flex; gap:0.5rem; margin-bottom:1.5rem; border-bottom:2px solid #e5e7eb; }
        .tab-button { padding:1rem 1.5rem; background:none; border:none; cursor:pointer; font-size:0.95rem; font-weight:700; color:#6b7280; border-bottom:3px solid transparent; transition:all 0.3s ease; }
        .tab-button.active { color:#2563eb; border-bottom-color:#2563eb; }
        .tab-button:hover { color:#111827; }

        .reports-section { background:white; border-radius:1rem; padding:1.8rem; box-shadow:0 2px 12px rgba(0,0,0,0.06); border:1px solid rgba(0,0,0,0.05); }
        .empty-state { text-align:center; padding:2rem; color:#6b7280; }
        .empty-state-icon { font-size:3rem; margin-bottom:0.5rem; }
        .reports-table { width:100%; border-collapse:collapse; font-size:0.9rem; }
        .reports-table thead tr { border-bottom:2px solid #e5e7eb; }
        .reports-table th { text-align:left; padding:1rem 1.2rem; font-weight:700; color:#374151; text-transform:uppercase; letter-spacing:0.5px; font-size:0.8rem; }
        .reports-table td { padding:1rem 1.2rem; border-bottom:1px solid #f3f4f6; color:#6b7280; }
        .reports-table tr:hover { background:#f9fafb; }
        .report-id { font-weight:700; color:#111827; }
        .status-pending { background:#fef3c7; color:#92400e; }
        .status-resolved { background:#d1fae5; color:#065f46; }
        .case-inactive { background:#eef2ff; color:#3730a3; padding:0.35rem 0.6rem; border-radius:9999px; font-weight:800; display:inline-block; }
        .case-inprogress { background:#fff7ed; color:#c2410c; padding:0.35rem 0.6rem; border-radius:9999px; font-weight:800; display:inline-block; }
        .case-resolved { background:#d1fae5; color:#065f46; padding:0.35rem 0.6rem; border-radius:9999px; font-weight:800; display:inline-block; }
        /* modal */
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
        .comment-input-area { display: flex; gap: 0.6rem; margin-bottom: 1rem; }
        .comment-input { flex: 1; border: 1px solid #e5e7eb; border-radius: 0.5rem; padding: 0.6rem 0.8rem; font-size: 0.9rem; outline: none; background: #fafafa; }
        .comment-input:focus { background: white; border-color: #2563eb; }
        .comment-btn { background: #2563eb; color: white; border: none; padding: 0.6rem 1.2rem; border-radius: 0.5rem; cursor: pointer; font-weight: 700; font-size: 0.9rem; }
        .comment-btn:hover { background: #1d4ed8; }
        .comments-list { display: flex; flex-direction: column; gap: 1rem; }
        .comment-item { background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 0.6rem; padding: 1rem; }
        .comment-header { display: flex; justify-content: space-between; align-items: flex-start; gap: 0.6rem; margin-bottom: 0.5rem; }
        .comment-meta { font-size: 0.85rem; color: #6b7280; font-weight: 700; }
        .comment-edited { font-size: 0.75rem; color: #999; font-style: italic; }
        .comment-text { color: #111827; font-size: 0.9rem; line-height: 1.4; margin-bottom: 0.6rem; }
        .comment-actions { display: flex; gap: 0.5rem; }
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

        .events-header { display:flex; align-items:center; gap:0.6rem; margin-bottom:1rem; }
        .calendar-icon { color:#2563eb; }
        .events-list { display:flex; flex-direction:column; gap:1rem; }
        .event-item { border-left:5px solid; padding:1rem 1.2rem; border-radius:0 0.5rem 0.5rem 0; background:white; box-shadow:0 1px 3px rgba(0,0,0,0.08); transition:all 0.3s ease; }
        .event-item:hover { transform:translateY(-4px); box-shadow:0 8px 16px rgba(0,0,0,0.12); }
        .event-date { font-size:0.8rem; font-weight:800; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:0.4rem; opacity:0.7; }
        .event-name { font-size:1rem; font-weight:700; margin-bottom:0.3rem; color:#111827; }
        .event-location { font-size:0.85rem; color:#6b7280; }

        .quick-actions { margin-top:2rem; background: linear-gradient(135deg,#2563eb 0%,#ec4899 100%); border-radius:1rem; padding:2rem; color:white; box-shadow:0 8px 24px rgba(37,99,235,0.3); }
        .actions-grid { display:grid; grid-template-columns: repeat(auto-fit,minmax(220px,1fr)); gap:1.2rem; }
        .action-button { background: rgba(255,255,255,0.18); padding:1.5rem; border-radius:0.8rem; border:1px solid rgba(255,255,255,0.2); cursor:pointer; text-align:left; color:white; }
        .action-button svg { width:2.2rem; height:2.2rem; margin-bottom:0.6rem; }
        .action-button p { font-weight:800; font-size:1.05rem; }
      `}</style>

      <div className="page theme-blue">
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
              <span className="admin-badge">⚡ ADMIN</span>

              <button className="signout-button" onClick={handleSignOut}>
                <LogOut />
                Sign Out
              </button>
            </div>
          </div>
        </header>

        <main className="main-content">
          <div className="welcome-section">
            <h2>Admin Dashboard</h2>
            <p>Manage reports, donations, registrations, and organizational activities</p>
          </div>

          <div className="tabs-container">
            <button 
              className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              📊 Overview
            </button>
            <button 
              className={`tab-button ${activeTab === 'reports' ? 'active' : ''}`}
              onClick={() => setActiveTab('reports')}
            >
              📋 All Reports ({submittedReports.length})
            </button>
          </div>

          {activeTab === 'overview' && (
            <>
              <div className="stats-grid">
                {stats.map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div key={idx} className="stat-card">
                      <div className="stat-header">
                        <div className={`stat-icon ${stat.color}`}>
                          <Icon />
                        </div>
                        <TrendingUp className="trending-icon" />
                      </div>
                      <h3 className="stat-label">{stat.label}</h3>
                      <p className="stat-value">{stat.value}</p>
                      <p className="stat-change">{stat.change}</p>
                    </div>
                  );
                })}
              </div>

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
                        <th>Type</th>
                        <th>Status</th>
                        <th>Days</th>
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

              <div className="quick-actions">
                
                <h2>Quick Actions</h2>
                <div className="actions-grid">
                  <button className="action-button" title="Register a new pet" onClick={() => navigate('/RegisterPet')}>
                    <Dog />
                    <p>Register Pet</p>
                  </button>
                  <button className="action-button" title="View and manage reports" onClick={() => setActiveTab('reports')}>
                    <FileText />
                    <p>View Reports</p>
                  </button>
                  <button className="action-button" title="Manage donations and financials" onClick={() => navigate('/ManageDonations')}>
                    <BarChart3 />
                    <p>Manage Donations</p>
                  </button>
                  <button className="action-button" title="Manage team and volunteers" onClick={() => navigate('/ManageTeam')}>
                    <Users />
                    <p>Manage Team</p>
                  </button>
                </div>
              </div>
            </>
          )}

          {activeTab === 'reports' && (
            <div className="reports-section">
              <div className="section-header" style={{ marginBottom: '1.5rem' }}>
                <h2 className="section-title">All Submitted Pet Reports</h2>
              </div>

              {submittedReports.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state-icon">📭</div>
                  <p>No reports submitted yet. Users can submit reports through the Report Pet feature.</p>
                </div>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table className="reports-table">
                    <thead>
                      <tr>
                        <th>Location</th>
                        <th>Date Submitted</th>
                        <th>Report Status</th>
                        <th>Case Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {submittedReports.map((report) => (
                        <tr key={report.id} onClick={() => openModal(report)} style={{ cursor: 'pointer' }}>
                          <td>{report.location}</td>
                          <td>{report.submittedDate}</td>

                          <td>
                            {editingId === report.id ? (
                              <select
                                value={editDraft.reportStatus}
                                onClick={(e) => e.stopPropagation()}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setEditDraft({ ...editDraft, reportStatus: val, caseStatus: (val === 'Pending' || val === 'Invalid') ? 'Inactive' : editDraft.caseStatus });
                                }}
                              >
                                <option>Pending</option>
                                <option>Verified</option>
                                <option>Invalid</option>
                              </select>
                            ) : (
                              <span className={`status-badge ${
                                (report.reportStatus || report.status) === 'Pending' ? 'status-pending' :
                                (report.reportStatus || report.status) === 'Verified' ? 'status-resolved' :
                                'status-medical'
                              }`}>
                                {report.reportStatus || report.status || 'Pending'}
                              </span>
                            )}
                          </td>

                          <td>
                            {editingId === report.id ? (
                              (editDraft.reportStatus === 'Pending' || editDraft.reportStatus === 'Invalid') ? (
                                <select value="Inactive" disabled onClick={(e) => e.stopPropagation()}>
                                  <option>Inactive</option>
                                </select>
                              ) : (
                                <select
                                  value={editDraft.caseStatus}
                                  onClick={(e) => e.stopPropagation()}
                                  onChange={(e) => setEditDraft({ ...editDraft, caseStatus: e.target.value })}
                                >
                                  <option>Inactive</option>
                                  <option>In-Progress</option>
                                  <option>Resolved</option>
                                </select>
                              )
                            ) : (
                              (() => {
                                const cs = report.caseStatus || 'Inactive';
                                const csClass = cs === 'Inactive' ? 'case-inactive' : cs === 'In-Progress' ? 'case-inprogress' : 'case-resolved';
                                return <span className={csClass}>{cs}</span>;
                              })()
                            )}
                          </td>

                          <td onClick={(e) => e.stopPropagation()}>
                            {editingId === report.id ? (
                              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                                <button title="Save" onClick={() => promptConfirm('save', report.id)} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>
                                  <Check />
                                </button>
                                <button title="Cancel" onClick={cancelEdit} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>
                                  <X />
                                </button>
                                <button title="Delete" onClick={() => promptConfirm('delete', report.id)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#b91c1c' }}>
                                  <Trash2 />
                                </button>
                              </div>
                            ) : (
                              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                                <button title="Edit" onClick={(e) => { e.stopPropagation(); startEdit(report); }} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>
                                  <Edit />
                                </button>
                                <button title="Delete" onClick={(e) => { e.stopPropagation(); promptConfirm('delete', report.id); }} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#b91c1c' }}>
                                  <Trash2 />
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </main>
        {toast.show && (
          <div style={{ position: 'fixed', right: 20, bottom: 20, zIndex: 9999 }}>
            <div style={{
              minWidth: 220,
              padding: '0.8rem 1rem',
              borderRadius: 8,
              color: '#fff',
              boxShadow: '0 6px 18px rgba(0,0,0,0.12)',
              background: toast.type === 'success' ? '#16a34a' : '#ef4444',
              fontWeight: 700,
            }}>
              {toast.message}
            </div>
          </div>
        )}
        {confirm.show && (
          <div style={{ position: 'fixed', right: 20, bottom: 90, zIndex: 10000 }}>
            <div style={{
              minWidth: 260,
              padding: '0.9rem 1rem',
              borderRadius: 10,
              color: '#111827',
              boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
              background: '#fff',
              border: '1px solid rgba(0,0,0,0.06)',
              display: 'flex',
              gap: 12,
              alignItems: 'center',
              justifyContent: 'space-between',
              animation: '240ms ease 0s 1 normal none running',
            }}>
              <div style={{ flex: 1, paddingRight: 12, fontWeight: 700 }}>{confirm.message}</div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={handleConfirm} style={{ background: '#16a34a', color: '#fff', border: 'none', padding: '0.5rem 0.7rem', borderRadius: 8, cursor: 'pointer', fontWeight: 700 }}>Confirm</button>
                <button onClick={cancelConfirm} style={{ background: '#f3f4f6', color: '#111827', border: 'none', padding: '0.5rem 0.7rem', borderRadius: 8, cursor: 'pointer', fontWeight: 700 }}>Cancel</button>
              </div>
            </div>
          </div>
        )}
        {modal.open && modal.report && (() => {
          const accounts = JSON.parse(localStorage.getItem('accounts') || '[]');
          const reporter = accounts.find(a => a.email && modal.report.submittedBy && a.email.toLowerCase() === modal.report.submittedBy.toLowerCase());
          const reporterName = reporter ? reporter.name : (modal.report.submittedBy || 'Anonymous');
          const reporterEmail = modal.report.submittedBy || (reporter && reporter.email) || 'Unknown';
          return (
            <div className="modal-overlay" onClick={closeModal}>
              <div className="modal-card" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                  <div>
                    <div className="modal-title">Report ID: {modal.report.id}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button onClick={closeModal} style={{ background: '#f3f4f6', border: 'none', padding: '0.5rem', borderRadius: 8, cursor: 'pointer' }}>Close</button>
                  </div>
                </div>

                <div className="modal-row"><div className="modal-label">Pet Description</div><div className="modal-value">{modal.report.petName}</div></div>
                <div className="modal-row"><div className="modal-label">Location</div><div className="modal-value">{modal.report.location}</div></div>
                <div className="modal-row"><div className="modal-label">Contact Info</div><div className="modal-value">{modal.report.contactInfo}</div></div>
                <div className="modal-row"><div className="modal-label">Submitted By</div><div className="modal-value">{reporterName}</div></div>
                <div className="modal-row"><div className="modal-label">User Email</div><div className="modal-value">{reporterEmail}</div></div>
                <div className="modal-row"><div className="modal-label">Date Submitted</div><div className="modal-value">{modal.report.submittedDate}</div></div>
                <div className="modal-row"><div className="modal-label">Report Status</div><div className="modal-value">{
                  (() => {
                    const rs = (modal.report.reportStatus || modal.report.status || 'Pending');
                    const cls = rs === 'Pending' ? 'status-pending' : rs === 'Verified' ? 'status-resolved' : 'status-medical';
                    return <span className={`status-badge ${cls}`}>{rs}</span>;
                  })()
                }</div></div>
                <div className="modal-row"><div className="modal-label">Case Status</div><div className="modal-value">{
                  (() => {
                    const cs = (modal.report.caseStatus || 'Inactive');
                    const cls = cs === 'Inactive' ? 'case-inactive' : cs === 'In-Progress' ? 'case-inprogress' : 'case-resolved';
                    return <span className={cls}>{cs}</span>;
                  })()
                }</div></div>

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
                          addComment(modal.report.id);
                        }
                      }}
                    />
                    <button className="comment-btn" onClick={() => addComment(modal.report.id)}>Post</button>
                  </div>
                  <div className="comments-list">
                    {(comments[modal.report.id] || loadComments(modal.report.id)).map((comment) => (
                      <div key={comment.id} className="comment-item">
                        <div className="comment-header">
                          <div>
                            <div className="comment-meta">{comment.commenterName}</div>
                            <div className="comment-meta">{comment.createdAt}</div>
                            {comment.editedAt && <div className="comment-edited">(edited {comment.editedAt})</div>}
                          </div>
                          {editingCommentId !== comment.id && (
                            <div className="comment-actions">
                              <button className="comment-action-btn comment-delete-btn" onClick={() => deleteComment(modal.report.id, comment.id)}>Delete</button>
                            </div>
                          )}
                        </div>
                        <div className="comment-text">{comment.text}</div>
                      </div>
                    ))}
                    {(!comments[modal.report.id] && loadComments(modal.report.id).length === 0) && (
                      <div style={{ color: '#9ca3af', fontSize: '0.9rem', textAlign: 'center', padding: '1rem' }}>No comments yet. Be the first to comment!</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </>
  );
}