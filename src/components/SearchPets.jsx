import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import { Heart, Search, ArrowLeft } from 'lucide-react';

export default function SearchPets() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [term, setTerm] = useState('');
  const pets = [
    { name: 'Max', type: 'Dog', status: 'Available' },
    { name: 'Luna', type: 'Cat', status: 'Reported' },
    { name: 'Rocky', type: 'Dog', status: 'Medical Care' },
  ];
  const filtered = pets.filter(p => p.name.toLowerCase().includes(term.toLowerCase()) || p.type.toLowerCase().includes(term.toLowerCase()));

  useEffect(() => {
    const loggedIn = localStorage.getItem('loggedIn');
    if (!loggedIn || loggedIn !== 'true') {
      navigate('/LogInPage');
    }
  }, [navigate]);

  return (
    <>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif; background: #f9fafb; }
        .page { min-height: 100vh; background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%); }
        .header { background: white; box-shadow: 0 2px 8px rgba(0,0,0,0.08); border-bottom: 1px solid #e5e7eb; }
        .header-content { max-width: 1280px; margin: 0 auto; padding: 1.2rem 1.5rem; display: flex; align-items: center; justify-content: space-between; }
        .title { font-size: 1.65rem; font-weight: 800; color: #111827; }
        .logo { background: linear-gradient(135deg, #ec4899 0%, #f97316 100%); padding: 0.6rem; border-radius: 0.6rem; }
        .back { background: #f3f4f6; color: #374151; border: none; border-radius: 0.6rem; padding: 0.6rem 0.9rem; display: inline-flex; align-items: center; gap: 0.4rem; font-weight: 700; cursor: pointer; }
        .back:hover { background: #e5e7eb; }
        .content { max-width: 900px; margin: 0 auto; padding: 2rem 1.5rem; }
        .card { background: white; border-radius: 1rem; padding: 1.5rem; box-shadow: 0 2px 12px rgba(0,0,0,0.06); border: 1px solid rgba(0,0,0,0.05); }
        .search { position: relative; display: flex; align-items: center; gap: 0.6rem; border: 2px solid #e5e7eb; border-radius: 0.6rem; padding: 0.6rem 0.8rem; background: #fafafa; }
        .search input { flex: 1; border: none; outline: none; background: transparent; font-size: 0.95rem; }
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin-top: 1rem; }
        .pet { border: 1px solid #e5e7eb; border-radius: 0.8rem; padding: 1rem; background: #fafafa; }
        .name { font-weight: 800; color: #111827; }
        .meta { color: #6b7280; font-size: 0.9rem; }
      `}</style>

      <div className="page">
        <header className="header">
          <div className="header-content">
            <div style={{display:'flex',alignItems:'center',gap:'0.8rem'}}>
              <div className="logo"><Heart fill="white" /></div>
              <h1 className="title">Search Pets</h1>
            </div>
            <button className="back" onClick={() => navigate(-1)}><ArrowLeft /> Back</button>
          </div>
        </header>
        <main className="content">
          <div className="card">
            <div className="search">
              <Search />
              <input placeholder="Search by name or type" value={term} onChange={e=>setTerm(e.target.value)} />
            </div>
            <div className="grid">
              {filtered.map((p, i) => (
                <div key={i} className="pet">
                  <div className="name">{p.name}</div>
                  <div className="meta">{p.type} • {p.status}</div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
