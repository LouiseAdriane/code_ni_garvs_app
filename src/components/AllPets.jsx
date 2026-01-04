import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import { Heart, Dog, Search, LogOut, Edit2, Check, X, ArrowLeft } from 'lucide-react';

export default function AllPets() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [userRole] = useState(localStorage.getItem('userRole'));
  const isAdmin = userRole === 'admin';
  const [pets, setPets] = useState([
    { id: 'P-001', name: 'Max', type: 'Dog', breed: 'Golden Retriever', status: 'Available', dateAdded: 'Dec 12, 2025' },
    { id: 'P-002', name: 'Luna', type: 'Cat', breed: 'Persian', status: 'Recently Reported', dateAdded: 'Dec 15, 2025' },
    { id: 'P-003', name: 'Rocky', type: 'Dog', breed: 'German Shepherd', status: 'Medical Care', dateAdded: 'Dec 10, 2025' },
    { id: 'P-004', name: 'Bella', type: 'Cat', breed: 'Siamese', status: 'Available', dateAdded: 'Dec 13, 2025' },
    { id: 'P-005', name: 'Charlie', type: 'Dog', breed: 'Bulldog', status: 'Recently Reported', dateAdded: 'Dec 11, 2025' },
    { id: 'P-006', name: 'Whiskers', type: 'Cat', breed: 'Bengal', status: 'Available', dateAdded: 'Dec 14, 2025' },
    { id: 'P-007', name: 'Buddy', type: 'Dog', breed: 'Labrador', status: 'Medical Care', dateAdded: 'Dec 09, 2025' },
    { id: 'P-008', name: 'Mittens', type: 'Cat', breed: 'Tabby', status: 'Adopted', dateAdded: 'Dec 08, 2025' }
  ]);
  const [editingId, setEditingId] = useState(null);
  const [editingStatus, setEditingStatus] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const statusOptions = ['Available', 'Recently Reported', 'Medical Care', 'Adopted', 'Pending Adoption', 'Lost'];

  useEffect(() => {
    const loggedIn = localStorage.getItem('loggedIn');
    if (!loggedIn) {
      navigate('/LogInPage');
    }
  }, [navigate]);

  const handleSignOut = () => {
    logout();
    navigate('/LogInPage');
  };

  const handleEditStatus = (petId, currentStatus) => {
    setEditingId(petId);
    setEditingStatus(currentStatus);
  };

  const handleSaveStatus = (petId) => {
    setPets(pets.map(pet => 
      pet.id === petId ? { ...pet, status: editingStatus } : pet
    ));
    setEditingId(null);
    setEditingStatus('');
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditingStatus('');
  };

  const filteredPets = pets.filter(pet =>
    pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pet.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pet.breed.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'Available':
        return '#10b981';
      case 'Recently Reported':
        return '#f59e0b';
      case 'Medical Care':
        return '#ef4444';
      case 'Adopted':
        return '#8b5cf6';
      case 'Pending Adoption':
        return '#3b82f6';
      case 'Lost':
        return '#6b7280';
      default:
        return '#6b7280';
    }
  };

  const getStatusBgColor = (status) => {
    switch (status) {
      case 'Available':
        return '#d1fae5';
      case 'Recently Reported':
        return '#fef3c7';
      case 'Medical Care':
        return '#fee2e2';
      case 'Adopted':
        return '#ede9fe';
      case 'Pending Adoption':
        return '#dbeafe';
      case 'Lost':
        return '#f3f4f6';
      default:
        return '#f3f4f6';
    }
  };

  return (
    <>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif; }
        .dashboard { min-height: 100vh; background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%); }
        .header { background: white; box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1); border-bottom: 2px solid #e5e7eb; }
        .header-content { max-width: 1400px; margin: 0 auto; padding: 1.5rem 2rem; display: flex; align-items: center; justify-content: space-between; }
        .header-left { display: flex; align-items: center; gap: 1.2rem; }
        .back-button { background: none; border: none; cursor: pointer; padding: 0.6rem; display: flex; align-items: center; color: #2563eb; font-weight: 700; transition: all 0.3s; }
        .back-button:hover { color: #1d4ed8; transform: translateX(-2px); }
        .logo { background: linear-gradient(135deg, #ec4899 0%, #f97316 100%); padding: 0.7rem; border-radius: 0.8rem; box-shadow: 0 4px 12px rgba(236, 72, 153, 0.3); }
        .logo svg { width: 2.2rem; height: 2.2rem; color: white; fill: white; }
        .header-title h1 { font-size: 1.8rem; font-weight: 800; color: #111827; }
        .header-title p { font-size: 0.95rem; color: #6b7280; font-weight: 500; }
        .header-buttons { display: flex; gap: 1rem; align-items: center; }
        .signout-button { background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); color: white; padding: 0.7rem 1.4rem; border-radius: 0.8rem; border: none; cursor: pointer; display: flex; align-items: center; gap: 0.6rem; font-weight: 800; font-size: 0.95rem; transition: all 0.3s; box-shadow: 0 4px 12px rgba(239, 68, 68, 0.2); }
        .signout-button:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(239, 68, 68, 0.35); }
        .main-content { max-width: 1400px; margin: 0 auto; padding: 2.5rem 2rem; }
        .page-header { margin-bottom: 2.5rem; }
        .page-title { font-size: 2.5rem; font-weight: 900; color: #111827; margin-bottom: 0.6rem; letter-spacing: -0.5px; }
        .page-description { font-size: 1.1rem; color: #6b7280; font-weight: 500; }
        .controls-section { display: flex; align-items: center; justify-content: space-between; margin-bottom: 2.5rem; gap: 1.5rem; }
        .search-box { position: relative; flex: 1; max-width: 500px; }
        .search-icon { position: absolute; left: 1.2rem; top: 50%; transform: translateY(-50%); width: 1.3rem; height: 1.3rem; color: #9ca3af; }
        .search-input { width: 100%; padding: 0.85rem 1.2rem 0.85rem 3rem; border: 2.5px solid #e5e7eb; border-radius: 0.8rem; font-size: 1rem; outline: none; background: white; transition: all 0.3s; font-weight: 500; }
        .search-input:focus { border-color: #2563eb; box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1); }
        .pets-container { background: white; border-radius: 1.2rem; box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08); border: 1px solid rgba(0, 0, 0, 0.05); overflow: hidden; }
        .table-responsive { overflow-x: auto; }
        .pets-table { width: 100%; border-collapse: collapse; }
        .pets-table thead { background: linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%); border-bottom: 2px solid #e5e7eb; }
        .pets-table th { text-align: left; padding: 1.4rem 1.6rem; font-size: 0.8rem; font-weight: 800; color: #374151; text-transform: uppercase; letter-spacing: 0.6px; }
        .pets-table td { padding: 1.4rem 1.6rem; font-size: 0.95rem; color: #6b7280; border-bottom: 1px solid #f3f4f6; }
        .pets-table tbody tr { transition: all 0.2s; }
        .pets-table tbody tr:hover { background: #f9fafb; box-shadow: 0 2px 8px rgba(0,0,0,0.03); }
        .pet-name { font-weight: 800; color: #111827; font-size: 1.05rem; }
        .pet-type { display: inline-block; background: linear-gradient(135deg, #ede9fe 0%, #e9d5ff 100%); color: #6d28d9; padding: 0.4rem 0.95rem; border-radius: 0.6rem; font-size: 0.85rem; font-weight: 700; border: 1px solid #d8b4fe; }
        .status-cell { display: flex; align-items: center; gap: 0.5rem; }
        .status-badge { display: inline-block; padding: 0.5rem 1rem; border-radius: 0.6rem; font-size: 0.85rem; font-weight: 800; white-space: nowrap; }
        .status-select { padding: 0.55rem 0.8rem; border: 2px solid #2563eb; border-radius: 0.6rem; font-size: 0.85rem; font-weight: 700; outline: none; cursor: pointer; background: white; color: #111827; }
        .status-actions { display: flex; gap: 0.5rem; align-items: center; }
        .status-button { background: none; border: none; padding: 0.5rem; cursor: pointer; display: flex; align-items: center; justify-content: center; border-radius: 0.5rem; transition: all 0.2s; }
        .status-button:hover { background: #f3f4f6; }
        .save-button { color: #10b981; }
        .save-button:hover { background: #d1fae5; }
        .cancel-button { color: #ef4444; }
        .cancel-button:hover { background: #fee2e2; }
        .edit-button { color: #2563eb; }
        .edit-button:hover { background: #dbeafe; }
        .empty-state { text-align: center; padding: 4rem 2rem; color: #6b7280; }
        .empty-state svg { width: 5rem; height: 5rem; color: #d1d5db; margin-bottom: 1.2rem; }
        .empty-state h3 { font-size: 1.3rem; font-weight: 800; color: #374151; margin-bottom: 0.5rem; }
        .pets-count { background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%); color: white; padding: 0.75rem 1.6rem; border-radius: 0.8rem; font-weight: 800; font-size: 0.95rem; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3); }
        @media (max-width: 768px) { .controls-section { flex-direction: column; align-items: stretch; } .search-box { max-width: 100%; } .pets-table { font-size: 0.85rem; } .pets-table th, .pets-table td { padding: 0.9rem; } .header-content { flex-direction: column; align-items: flex-start; gap: 1rem; } .header-buttons { width: 100%; } .signout-button { flex: 1; } }
      `}</style>

      <div className="dashboard">
        <header className="header">
          <div className="header-content">
            <div className="header-left">
              <button className="back-button" onClick={() => navigate(-1)} title="Go back">
                <ArrowLeft size={20} />
              </button>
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
                <LogOut size={18} />
                Sign Out
              </button>
            </div>
          </div>
        </header>

        <main className="main-content">
          <div className="page-header">
            <h2 className="page-title">All Pets</h2>
            <p className="page-description">View and manage all pets in the system. Edit pet status with a single click.</p>
          </div>

          <div className="controls-section">
            <div className="search-box">
              <Search className="search-icon" size={20} />
              <input
                type="text"
                placeholder="Search by name, type, or breed..."
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="pets-count">
              {filteredPets.length} Pet{filteredPets.length !== 1 ? 's' : ''}
            </div>
          </div>

          <div className="pets-container">
            {filteredPets.length > 0 ? (
              <div className="table-responsive">
                <table className="pets-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Type</th>
                      <th>Breed</th>
                      <th>Status</th>
                      <th>Date Added</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPets.map((pet) => (
                      <tr key={pet.id}>
                        <td style={{ fontSize: '0.85rem', fontFamily: 'monospace', color: '#9ca3af' }}>
                          {pet.id}
                        </td>
                        <td className="pet-name">{pet.name}</td>
                        <td>
                          <span className="pet-type">{pet.type}</span>
                        </td>
                        <td>{pet.breed}</td>
                        <td>
                          <div className="status-cell">
                            {editingId === pet.id ? (
                              <select
                                className="status-select"
                                value={editingStatus}
                                onChange={(e) => setEditingStatus(e.target.value)}
                              >
                                {statusOptions.map((option) => (
                                  <option key={option} value={option}>
                                    {option}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <span
                                className="status-badge"
                                style={{
                                  backgroundColor: getStatusBgColor(pet.status),
                                  color: getStatusColor(pet.status)
                                }}
                              >
                                {pet.status}
                              </span>
                            )}
                          </div>
                        </td>
                        <td style={{ fontSize: '0.9rem' }}>{pet.dateAdded}</td>
                        <td>
                          <div className="status-actions">
                            {editingId === pet.id ? (
                              <>
                                <button
                                  className="status-button save-button"
                                  onClick={() => handleSaveStatus(pet.id)}
                                  title="Save status"
                                >
                                  <Check size={18} />
                                </button>
                                <button
                                  className="status-button cancel-button"
                                  onClick={handleCancel}
                                  title="Cancel edit"
                                >
                                  <X size={18} />
                                </button>
                              </>
                            ) : (
                              isAdmin && (
                                <button
                                  className="status-button edit-button"
                                  onClick={() => handleEditStatus(pet.id, pet.status)}
                                  title="Edit status"
                                >
                                  <Edit2 size={18} />
                                </button>
                              )
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="empty-state">
                <Dog size={48} />
                <h3>No pets found</h3>
                <p>Try adjusting your search criteria</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
