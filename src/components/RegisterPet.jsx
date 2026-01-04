import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import { Heart, ArrowLeft } from 'lucide-react';

export default function RegisterPet() {
  const navigate = useNavigate();
  const { } = useAuth();
  const [petForm, setPetForm] = useState({ name: '', type: '', breed: '', status: '', description: '' });
  const [registeredPets, setRegisteredPets] = useState([
    { id: 'P-001', name: 'Max', type: 'Dog', breed: 'Golden Retriever', status: 'Available' },
    { id: 'P-002', name: 'Luna', type: 'Cat', breed: 'Persian', status: 'Medical Care' },
  ]);

  useEffect(() => {
    const loggedIn = localStorage.getItem('loggedIn') === 'true';
    const userRole = localStorage.getItem('userRole');
    if (!loggedIn || userRole !== 'admin') {
      navigate('/LogInPage');
    }
  }, [navigate]);

  const handleRegisterPet = () => {
    if (petForm.name && petForm.type && petForm.breed && petForm.status) {
      setRegisteredPets([...registeredPets, {
        id: `P-${Math.floor(Math.random() * 10000)}`,
        name: petForm.name,
        type: petForm.type,
        breed: petForm.breed,
        status: petForm.status
      }]);
      setPetForm({ name: '', type: '', breed: '', status: '', description: '' });
    }
  };

  const getStatusColor = (status) => {
    const colors = { 'Available': '#10b981', 'Recently Reported': '#f59e0b', 'Medical Care': '#ef4444', 'Adopted': '#8b5cf6', 'Pending Adoption': '#3b82f6', 'Lost': '#6b7280' };
    return colors[status] || '#6b7280';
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
        .page-header { margin-bottom: 1.5rem; }
        .page-title { font-size: 2rem; font-weight: 800; color: #111827; margin-bottom: 0.4rem; }
        .page-description { font-size: 1.05rem; color: #6b7280; }
        .content-wrapper { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
        @media (max-width: 1024px) { .content-wrapper { grid-template-columns: 1fr; } }
        .form-section { background: white; border-radius: 1rem; padding: 2rem; box-shadow: 0 2px 12px rgba(0,0,0,0.06); border: 1px solid rgba(0,0,0,0.05); }
        .form-section h2 { font-size: 1.4rem; font-weight: 800; color: #111827; margin-bottom: 1.2rem; }
        .form-group { margin-bottom: 1rem; }
        .form-group label { display: block; font-weight: 700; color: #374151; margin-bottom: 0.5rem; }
        .form-group input, .form-group select, .form-group textarea { width: 100%; padding: 0.75rem; border: 2px solid #e5e7eb; border-radius: 0.6rem; font-size: 0.95rem; outline: none; font-family: inherit; }
        .form-group textarea { resize: vertical; min-height: 80px; }
        .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37,99,235,0.1); }
        .form-actions { display: flex; gap: 1rem; margin-top: 1.2rem; }
        .btn { padding: 0.75rem 1rem; border: none; border-radius: 0.6rem; font-weight: 700; cursor: pointer; font-size: 0.95rem; }
        .btn-primary { background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%); color: white; }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(37,99,235,0.3); }
        .btn-secondary { background: #f3f4f6; color: #374151; }
        .btn-secondary:hover { background: #e5e7eb; }
        .pets-list { background: white; border-radius: 1rem; padding: 2rem; box-shadow: 0 2px 12px rgba(0,0,0,0.06); border: 1px solid rgba(0,0,0,0.05); }
        .pets-list h2 { font-size: 1.4rem; font-weight: 800; color: #111827; margin-bottom: 1rem; }
        .pets-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; }
        .pet-card { border: 1px solid #e5e7eb; border-radius: 0.8rem; padding: 1rem; background: #fafafa; }
        .status-badge { display: inline-block; padding: 0.35rem 0.8rem; border-radius: 9999px; font-size: 0.75rem; font-weight: 700; }
        .status-available { background: #d1fae5; color: #065f46; }
        .status-medical { background: #fee2e2; color: #991b1b; }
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
                <h1 className="header-title">Register Pet</h1>
              </div>
            </div>
          </div>
        </header>

        <main className="main-content">
          <div className="page-header">
            <h2 className="page-title">Register a New Pet</h2>
            <p className="page-description">Add a new pet to the system with complete information</p>
          </div>

          <div className="content-wrapper">
            <div className="form-section">
              <h2>Pet Information</h2>
              
              <div className="form-group">
                <label>Pet Name *</label>
                <input
                  type="text"
                  placeholder="Enter pet name"
                  value={petForm.name}
                  onChange={(e) => setPetForm({...petForm, name: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label>Pet Type *</label>
                <select value={petForm.type} onChange={(e) => setPetForm({...petForm, type: e.target.value})}>
                  <option value="">Select type</option>
                  <option value="Dog">Dog</option>
                  <option value="Cat">Cat</option>
                  <option value="Bird">Bird</option>
                  <option value="Rabbit">Rabbit</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Breed *</label>
                <input
                  type="text"
                  placeholder="Enter breed"
                  value={petForm.breed}
                  onChange={(e) => setPetForm({...petForm, breed: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label>Status *</label>
                <select value={petForm.status} onChange={(e) => setPetForm({...petForm, status: e.target.value})}>
                  <option value="">Select status</option>
                  <option value="Available">Available</option>
                  <option value="Recently Reported">Recently Reported</option>
                  <option value="Medical Care">Medical Care</option>
                  <option value="Adopted">Adopted</option>
                  <option value="Pending Adoption">Pending Adoption</option>
                </select>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  placeholder="Additional details about the pet..."
                  value={petForm.description}
                  onChange={(e) => setPetForm({...petForm, description: e.target.value})}
                />
              </div>

              <div className="form-actions">
                <button className="btn btn-primary" onClick={handleRegisterPet}>Register Pet</button>
                <button className="btn btn-secondary" onClick={() => setPetForm({ name: '', type: '', breed: '', status: '', description: '' })}>Clear</button>
              </div>
            </div>

            <div className="pets-list">
              <h2>Recently Registered</h2>
              <div className="pets-grid">
                {registeredPets.slice(-4).map((pet) => (
                  <div key={pet.id} className="pet-card">
                    <h3>{pet.name}</h3>
                    <div className="pet-info">
                      <p><strong>ID:</strong> {pet.id}</p>
                      <p><strong>Type:</strong> {pet.type}</p>
                      <p><strong>Breed:</strong> {pet.breed}</p>
                      <span className={`status-badge ${pet.status === 'Available' ? 'status-available' : 'status-medical'}`}>
                        {pet.status}
                      </span>
                    </div>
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
