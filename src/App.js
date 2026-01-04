import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect, createContext, useContext } from 'react';
import LogInPage from './components/LogInPage';
import AdminDashboard from './components/AdminDashboard';
import PetDashboard from './components/PetDashboard';
import ReportPet from './components/ReportPet.jsx';
import Volunteer from './components/Volunteer.jsx';
import GiveDonation from './components/GiveDonation.jsx';
import SearchPets from './components/SearchPets.jsx';
import MyDonations from './components/MyDonations.jsx';
import MyReports from './components/MyReports.jsx';
import AllPets from './components/AllPets';
import RegisterPet from './components/RegisterPet';
import ViewReports from './components/ViewReports';
import ManageDonations from './components/ManageDonations';
import ManageTeam from './components/ManageTeam';

// Create Auth Context
const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem('loggedIn') === 'true'
  );
  const [userRole, setUserRole] = useState(
    localStorage.getItem('userRole') || 'user'
  );

  const login = (role = 'user') => {
    localStorage.setItem('loggedIn', 'true');
    localStorage.setItem('userRole', role);
    setIsLoggedIn(true);
    setUserRole(role);
  };

  const logout = () => {
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userRole');
    setIsLoggedIn(false);
    setUserRole('user');
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, userRole, login, logout }}>
      <Router>
        <AppRoutes />
      </Router>
    </AuthContext.Provider>
  );
}

function AppRoutes() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoggedIn, userRole } = useAuth();

  // Only auto-redirect from the auth entry points to dashboards.
  useEffect(() => {
    if (!isLoggedIn) return;
    const authEntryPaths = ['/', '/LogInPage'];
    if (authEntryPaths.includes(location.pathname)) {
      navigate(userRole === 'admin' ? '/AdminDashboard' : '/PetDashboard', { replace: true });
    }
  }, [isLoggedIn, userRole, navigate, location.pathname]);

  return (
    <Routes>
      <Route path="/" element={<LogInPage />} />
      <Route path="/LogInPage" element={<LogInPage />} />
      <Route
        path="/AdminDashboard"
        element={
          isLoggedIn && userRole === 'admin' ? (
            <AdminDashboard />
          ) : (
            <Navigate to="/LogInPage" replace />
          )
        }
      />
      <Route
        path="/PetDashboard"
        element={
          isLoggedIn && userRole === 'user' ? (
            <PetDashboard />
          ) : (
            <Navigate to="/LogInPage" replace />
          )
        }
      />
      <Route
        path="/ReportPet"
        element={
          isLoggedIn ? <ReportPet /> : <Navigate to="/LogInPage" replace />
        }
      />
      <Route
        path="/Volunteer"
        element={
          isLoggedIn ? <Volunteer /> : <Navigate to="/LogInPage" replace />
        }
      />
      <Route
        path="/GiveDonation"
        element={
          isLoggedIn ? <GiveDonation /> : <Navigate to="/LogInPage" replace />
        }
      />
      <Route
        path="/SearchPets"
        element={
          isLoggedIn ? <SearchPets /> : <Navigate to="/LogInPage" replace />
        }
      />
      <Route
        path="/MyDonations"
        element={
          isLoggedIn ? <MyDonations /> : <Navigate to="/LogInPage" replace />
        }
      />
      <Route
        path="/MyReports"
        element={
          isLoggedIn ? <MyReports /> : <Navigate to="/LogInPage" replace />
        }
      />
      <Route
        path="/AllPets"
        element={
          isLoggedIn ? (
            <AllPets isEditable={userRole === 'admin'} />
          ) : (
            <Navigate to="/LogInPage" replace />
          )
        }
      />
      <Route
        path="/RegisterPet"
        element={
          isLoggedIn && userRole === 'admin' ? (
            <RegisterPet />
          ) : (
            <Navigate to="/LogInPage" replace />
          )
        }
      />
      <Route
        path="/ViewReports"
        element={
          isLoggedIn && userRole === 'admin' ? (
            <ViewReports />
          ) : (
            <Navigate to="/LogInPage" replace />
          )
        }
      />
      <Route
        path="/ManageDonations"
        element={
          isLoggedIn && userRole === 'admin' ? (
            <ManageDonations />
          ) : (
            <Navigate to="/LogInPage" replace />
          )
        }
      />
      <Route
        path="/ManageTeam"
        element={
          isLoggedIn && userRole === 'admin' ? (
            <ManageTeam />
          ) : (
            <Navigate to="/LogInPage" replace />
          )
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;