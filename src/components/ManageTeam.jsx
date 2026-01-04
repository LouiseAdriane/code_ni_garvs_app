import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import { Heart, ArrowLeft, Plus, Mail, Trash2 } from 'lucide-react';

export default function ManageTeam() {
  const navigate = useNavigate();
  const { } = useAuth();
  const [teamForm, setTeamForm] = useState({ name: '', email: '', role: 'Volunteer', phone: '' });
  // Account picker states
  const [accountsList, setAccountsList] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredAccounts, setFilteredAccounts] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [assignRole, setAssignRole] = useState('Volunteer');
  const [showDropdown, setShowDropdown] = useState(false);
  const pickerRef = useRef(null);
  const loadInitialTeam = () => {
    try {
      // Prefer to load real user accounts if available
      const accounts = JSON.parse(localStorage.getItem('accounts') || '[]');
      if (accounts && accounts.length) {
        return accounts.map((a, idx) => ({
          id: a.id || `T-${100 + idx}`,
          name: a.name || `${a.firstName || ''} ${a.lastName || ''}`.trim() || a.email,
          firstName: a.firstName || '',
          lastName: a.lastName || '',
          email: (a.email || '').toLowerCase(),
          password: a.password || '',
          role: a.role && a.role !== 'user' ? (a.role.charAt(0).toUpperCase() + a.role.slice(1)) : 'Volunteer',
          phone: a.phone || 'Not provided'
        }));
      }

      // Fallback to previously persisted teamMembers
      const persisted = JSON.parse(localStorage.getItem('teamMembers') || 'null');
      if (persisted && persisted.length) return persisted;
    } catch (e) {
      // ignore parse errors and fall back to defaults below
    }

    // Default hard-coded list
    return [
      { id: 'T-001', name: 'Sarah Johnson', email: 'sarah.johnson@example.com', role: 'Manager', phone: '+63 916 123 4567' },
      { id: 'T-002', name: 'Mark Chen', email: 'mark.chen@example.com', role: 'Staff', phone: '+63 917 234 5678' },
      { id: 'T-003', name: 'Angela Santos', email: 'angela.santos@example.com', role: 'Volunteer', phone: '+63 918 345 6789' },
      { id: 'T-004', name: 'Robert Diaz', email: 'robert.diaz@example.com', role: 'Staff', phone: '+63 919 456 7890' },
    ];
  };

  const [teamMembers, setTeamMembers] = useState(loadInitialTeam);

  useEffect(() => {
    const loggedIn = localStorage.getItem('loggedIn') === 'true';
    const userRole = localStorage.getItem('userRole');
    if (!loggedIn || userRole !== 'admin') {
      navigate('/LogInPage');
    }
  }, [navigate]);

  // load accounts for picker
  useEffect(() => {
    try {
      const acc = JSON.parse(localStorage.getItem('accounts') || '[]');
      setAccountsList(acc || []);
      setFilteredAccounts(acc || []);
    } catch (e) {
      setAccountsList([]);
      setFilteredAccounts([]);
    }
  }, []);

  useEffect(() => {
    const q = (searchQuery || '').toLowerCase();
    if (!q) return setFilteredAccounts(accountsList || []);
    setFilteredAccounts((accountsList || []).filter(a => {
      const name = (a.name || `${a.firstName || ''} ${a.lastName || ''}` || '').toLowerCase();
      const email = (a.email || '').toLowerCase();
      return name.includes(q) || email.includes(q);
    }));
  }, [searchQuery, accountsList]);

  // Close dropdown when clicking outside the picker
  useEffect(() => {
    const onDocClick = (e) => {
      if (!pickerRef.current) return;
      if (!pickerRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleAddMember = () => {
    if (!selectedAccount) return;
    // prevent duplicates by email
    const exists = teamMembers.find(m => m.email && m.email.toLowerCase() === selectedAccount.email.toLowerCase());
    if (exists) {
      alert('This user is already a team member.');
      return;
    }
    const member = {
      id: selectedAccount.id || `T-${Math.floor(Math.random() * 100000)}`,
      name: selectedAccount.name || `${selectedAccount.firstName || ''} ${selectedAccount.lastName || ''}`.trim() || selectedAccount.email,
      firstName: selectedAccount.firstName || '',
      lastName: selectedAccount.lastName || '',
      email: (selectedAccount.email || '').toLowerCase(),
      phone: selectedAccount.phone || 'Not provided',
      role: assignRole,
      password: selectedAccount.password || ''
    };
    setTeamMembers(prev => [...prev, member]);
    setSelectedAccount(null);
    setSearchQuery('');
    setShowDropdown(false);
  };

  const handleRemoveMember = (id) => {
    setTeamMembers(teamMembers.filter(m => m.id !== id));
  };

  const [modalMember, setModalMember] = useState(null);

  const openMemberModal = (member) => {
    setModalMember(member);
  };

  const closeMemberModal = () => setModalMember(null);

  const handleRemoveFromModal = (id) => {
    const ok = window.confirm('Are you sure you want to remove this team member? This action cannot be undone.');
    if (!ok) return;
    setTeamMembers(prev => prev.filter(m => m.id !== id));
    setModalMember(null);
  };

  // Persist team members when they change
  useEffect(() => {
    try {
      localStorage.setItem('teamMembers', JSON.stringify(teamMembers));
    } catch (e) {
      // ignore
    }
  }, [teamMembers]);

  const getRoleColor = (role) => {
    const colors = {
      'Manager': { bg: '#ede9fe', text: '#6d28d9', border: '#d8b4fe' },
      'Staff': { bg: '#dbeafe', text: '#0369a1', border: '#7dd3fc' },
      'Volunteer': { bg: '#dcfce7', text: '#166534', border: '#86efac' }
    };
    return colors[role] || colors['Volunteer'];
  };

  const membersByRole = {
    'Admin': teamMembers.filter(m => m.role === 'Admin'),
    'Manager': teamMembers.filter(m => m.role === 'Manager'),
    'Staff': teamMembers.filter(m => m.role === 'Staff'),
    'Volunteer': teamMembers.filter(m => m.role === 'Volunteer')
  };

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
        .header-title { font-size: 1.65rem; font-weight: 800; color: #111827; }
        .main-content { max-width: 1200px; margin: 0 auto; padding: 2rem 1.5rem; }
        .page-header { margin-bottom: 2rem; }
        .page-title { font-size: 2.2rem; font-weight: 800; color: #111827; margin-bottom: 0.5rem; }
        .page-description { font-size: 1.05rem; color: #6b7280; }
        .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.5rem; margin-bottom: 2rem; }
        .stat-card { background: white; border-radius: 1rem; padding: 1.6rem; box-shadow: 0 2px 12px rgba(0,0,0,0.06); border: 1px solid rgba(0,0,0,0.05); }
        .stat-label { font-size: 0.85rem; color: #6b7280; margin-bottom: 0.5rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.3px; }
        .stat-value { font-size: 2rem; font-weight: 800; color: #111827; }
        .content-wrapper { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
        @media (max-width: 1024px) { .content-wrapper { grid-template-columns: 1fr; } }
        .form-section { background: white; border-radius: 1rem; padding: 2rem; box-shadow: 0 2px 12px rgba(0,0,0,0.06); border: 1px solid rgba(0,0,0,0.05); }
        .form-section h2 { font-size: 1.4rem; font-weight: 800; color: #111827; margin-bottom: 1.2rem; }
        .form-group { margin-bottom: 1rem; }
        .form-group label { display: block; font-weight: 700; color: #374151; margin-bottom: 0.5rem; }
        .form-group input, .form-group select, .form-group textarea { width: 100%; padding: 0.75rem; border: 2px solid #e5e7eb; border-radius: 0.6rem; font-size: 0.95rem; outline: none; font-family: inherit; }
        .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37,99,235,0.1); }
        .form-actions { display: flex; gap: 1rem; margin-top: 1.2rem; }
        .btn { padding: 0.75rem 1rem; border: none; border-radius: 0.6rem; font-weight: 700; cursor: pointer; font-size: 0.95rem; display: inline-flex; align-items: center; gap: 0.5rem; }
        .btn-primary { background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%); color: white; }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(37,99,235,0.3); }
        .btn-secondary { background: #f3f4f6; color: #374151; }
        .btn-secondary:hover { background: #e5e7eb; }
        .team-section { background: white; border-radius: 1rem; padding: 2rem; box-shadow: 0 2px 12px rgba(0,0,0,0.06); border: 1px solid rgba(0,0,0,0.05); }
        .team-section h2 { font-size: 1.4rem; font-weight: 800; color: #111827; margin-bottom: 1rem; }
        .role-section { margin-bottom: 1.5rem; }
        .role-header { display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.8rem; }
        .role-badge { display: inline-block; padding: 0.35rem 0.75rem; border-radius: 9999px; font-size: 0.8rem; font-weight: 700; border: 1px solid; }
        .member-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem; }
        .member-card { background: #fafafa; border: 1px solid #e5e7eb; border-radius: 0.8rem; padding: 1rem; display: flex; align-items: center; justify-content: space-between; gap: 1rem; cursor: pointer; }
        .member-card:hover { transform: translateY(-3px); box-shadow: 0 6px 18px rgba(0,0,0,0.06); }
        .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center; z-index: 60; }
        .modal { background: white; border-radius: 0.8rem; padding: 1.5rem; width: 420px; max-width: 92%; box-shadow: 0 10px 30px rgba(0,0,0,0.12); }
        .modal h3 { margin-bottom: 0.5rem; }
        .modal-row { margin-bottom: 0.75rem; color: #374151; }
        .modal-actions { display:flex; gap:0.5rem; justify-content:flex-end; margin-top:1rem; }
        .member-info { flex: 1; }
        .member-name { font-weight: 800; color: #111827; }
        .member-detail { display: flex; align-items: center; gap: 0.4rem; color: #6b7280; font-size: 0.9rem; }
        .empty-state { background: #f9fafb; border: 1px dashed #e5e7eb; border-radius: 0.8rem; padding: 1rem; color: #6b7280; text-align: center; }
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
                <h1 className="header-title">Manage Team</h1>
              </div>
            </div>
          </div>
        </header>

        <main className="main-content">
          <div className="page-header">
            <h2 className="page-title">Team Management</h2>
            <p className="page-description">Build and manage your rescue team</p>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <p className="stat-label">Total Members</p>
              <p className="stat-value">{teamMembers.length}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Managers</p>
              <p className="stat-value">{membersByRole['Manager'].length}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Staff</p>
              <p className="stat-value">{membersByRole['Staff'].length}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Volunteers</p>
              <p className="stat-value">{membersByRole['Volunteer'].length}</p>
            </div>
          </div>

          <div className="content-wrapper">
            <div className="left-column">
              <div className="form-section">
              <h2>Add Team Member</h2>
              
              <div className="form-group" style={{ position: 'relative' }} ref={pickerRef}>
                <label>Search User *</label>
                <input
                  type="text"
                  placeholder={selectedAccount ? (selectedAccount.name || selectedAccount.email) : (searchQuery || '-- Select User --')}
                  value={selectedAccount ? (selectedAccount.name || selectedAccount.email) : searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setSelectedAccount(null); setShowDropdown(true); }}
                  onFocus={() => setShowDropdown(true)}
                />
                {showDropdown && (
                  <div style={{ position: 'absolute', left: 0, right: 0, background: 'white', border: '1px solid #e5e7eb', zIndex: 30, maxHeight: '220px', overflow: 'auto', borderRadius: 6, marginTop: 6 }}>
                    {(filteredAccounts || []).length ? (
                      (filteredAccounts || []).map((a) => (
                        <div key={a.email || a.id} style={{ padding: '0.6rem', borderBottom: '1px solid #f3f4f6', cursor: 'pointer' }} onClick={() => { setSelectedAccount(a); setShowDropdown(false); setSearchQuery(''); }}>
                          <div style={{ fontWeight: 700 }}>{a.name || `${a.firstName || ''} ${a.lastName || ''}`.trim() || a.email}</div>
                          <div style={{ color: '#6b7280', fontSize: '0.9rem' }}>{a.email} • {a.role || 'user'}</div>
                        </div>
                      ))
                    ) : (
                      <div style={{ padding: '0.6rem', color: '#6b7280' }}>No users found</div>
                    )}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label>Assign Role *</label>
                <select
                  value={assignRole}
                  onChange={(e) => setAssignRole(e.target.value)}
                >
                  <option>Volunteer</option>
                  <option>Staff</option>
                  <option>Manager</option>
                </select>
              </div>

              <div className="form-actions">
                <button className="btn btn-primary" onClick={handleAddMember}>
                  <Plus size={18} />
                  Add Member
                </button>
                <button className="btn btn-secondary" onClick={() => { setSelectedAccount(null); setSearchQuery(''); setAssignRole('Volunteer'); setShowDropdown(false); }}>Clear</button>
              </div>
              </div>

              <div className="registered-section team-section" style={{ marginTop: '1.5rem' }}>
                <h2>Registered Users</h2>
                <div className="member-cards">
                  {(accountsList && accountsList.length) ? (
                    accountsList.map((a, i) => (
                      <div key={a.email || a.id || i} className="member-card">
                        <div className="member-info">
                          <p className="member-name">{a.name || `${a.firstName || ''} ${a.lastName || ''}`.trim() || a.email}</p>
                          <p className="member-detail"><Mail size={14} />{a.email} • {a.role || 'user'}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="empty-state">No registered users</div>
                  )}
                </div>
              </div>

            </div>

            <div className="team-section card">
              <h2>Team Members</h2>
              
              {['Admin', 'Manager', 'Staff', 'Volunteer'].map((role) => (
                <div key={role} className="role-section">
                  <div className="role-header">
                    <div 
                      className="role-badge"
                      style={{
                        backgroundColor: getRoleColor(role).bg,
                        color: getRoleColor(role).text,
                        borderColor: getRoleColor(role).border
                      }}
                    >
                      {role}
                    </div>
                    <span style={{ color: '#6b7280' }}>({membersByRole[role].length})</span>
                  </div>
                  <div className="member-cards">
                    {membersByRole[role].length > 0 ? (
                      membersByRole[role].map((member) => (
                        <div key={member.id} className="member-card" onClick={() => openMemberModal(member)}>
                          <div className="member-info">
                            <p className="member-name">{member.name}</p>
                            <p className="member-detail">
                              <Mail size={14} />
                              {member.email}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="empty-state">
                        <p>No {role.toLowerCase()}s yet</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
        {modalMember && (
          <div className="modal-overlay" onClick={closeMemberModal}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h3>Member Details</h3>
              <div className="modal-row"><strong>Full Name:</strong> {formatFullName(modalMember)}</div>
              <div className="modal-row"><strong>Email:</strong> {modalMember.email}</div>
              <div className="modal-row"><strong>Password:</strong> {modalMember.password || '—'}</div>
              <div className="modal-row"><strong>Role:</strong> {modalMember.role}</div>
              <div className="modal-actions">
                <button className="btn btn-secondary" onClick={closeMemberModal}>Close</button>
                <button className="btn btn-primary" onClick={() => handleRemoveFromModal(modalMember.id)}>Remove</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

// Helper to format Last Name, First Name
function formatFullName(member) {
  if (!member) return '';
  // prefer firstName/lastName fields
  if (member.lastName || member.firstName) {
    const last = member.lastName || '';
    const first = member.firstName || '';
    return `${last}, ${first}`.replace(/^,\s*/, '');
  }
  // fallback: split name string
  if (member.name) {
    const parts = member.name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0];
    const last = parts.pop();
    const first = parts.join(' ');
    return `${last}, ${first}`;
  }
  return member.email || '';
}
