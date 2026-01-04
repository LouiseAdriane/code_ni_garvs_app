import React, { useState } from 'react';
import { Heart, Mail, Lock, Eye, EyeOff, User, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';

export default function AuthPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user',
    adminVerification: ''
  });

  // Helper: read accounts from localStorage
  const readAccounts = () => {
    try {
      const raw = localStorage.getItem('accounts');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  // Helper: save accounts to localStorage
  const saveAccounts = (accounts) => {
    localStorage.setItem('accounts', JSON.stringify(accounts));
  };

  const handleSubmit = () => {
    setErrorMessage('');
    setSuccessMessage('');

    if (isForgotPassword) {
      // Forgot Password flow
      if (!formData.email) {
        setErrorMessage('Please enter your email address.');
        return;
      }

      const accounts = readAccounts();
      const account = accounts.find(a => a.email.toLowerCase() === formData.email.toLowerCase());
      
      if (!account) {
        setErrorMessage('No account found with this email address.');
        return;
      }

      // Simulate password reset (in real app, would send email)
      setSuccessMessage(`Password reset link sent to ${formData.email}. Check your inbox!`);
      setTimeout(() => {
        setIsForgotPassword(false);
        setFormData({ name: '', email: '', password: '', confirmPassword: '', role: 'user', adminVerification: '' });
        setSuccessMessage('');
      }, 3000);
      return;
    }

    if (isSignUp) {
      // Sign Up validation
      if (formData.password !== formData.confirmPassword) {
        setErrorMessage('Passwords do not match.');
        return;
      }
      if (!formData.name || !formData.email || !formData.password || !formData.role) {
        setErrorMessage('Please fill in all fields.');
        return;
      }

      // Validate admin verification
      if (formData.role === 'admin' && !formData.adminVerification) {
        setErrorMessage('Admin accounts require verification credentials.');
        return;
      }

      const accounts = readAccounts();

      // Check duplicate email
      const exists = accounts.find(a => a.email.toLowerCase() === formData.email.toLowerCase());
      if (exists) {
        setErrorMessage('An account with that email already exists. Please sign in or use a different email.');
        return;
      }

      // Create account (mock)
      const newAccount = {
        name: formData.name,
        email: formData.email.toLowerCase(),
        password: formData.password,
        role: formData.role,
        ...(formData.role === 'admin' && { adminVerification: formData.adminVerification })
      };
      accounts.push(newAccount);
      saveAccounts(accounts);

      // mark logged in + role for other pages that check localStorage
      localStorage.setItem('userEmail', newAccount.email);
      localStorage.setItem('loggedIn', 'true');
      localStorage.setItem('userRole', newAccount.role);

      login(newAccount.role);

      // Navigate based on role
      if (newAccount.role === 'admin') {
        navigate('/AdminDashboard');
      } else {
        navigate('/UserDashboard');
      }
    } else {
      // Sign In validation
      if (!formData.email || !formData.password || !formData.role) {
        setErrorMessage('Please enter all fields.');
        return;
      }

      const accounts = readAccounts();

      // Find matching account
      const account = accounts.find(a =>
        a.email.toLowerCase() === formData.email.toLowerCase() &&
        a.password === formData.password &&
        a.role === formData.role
      );

      if (!account) {
        setErrorMessage('Invalid email, password, or role. Please check your credentials.');
        return;
      }

      // successful sign in
      localStorage.setItem('userEmail', account.email);
      localStorage.setItem('loggedIn', 'true');
      localStorage.setItem('userRole', account.role);

      login(account.role);

      // Navigate based on role
      if (account.role === 'admin') {
        navigate('/AdminDashboard');
      } else {
        navigate('/UserDashboard');
      }
    }
  };

  const handleChange = (field, value) => {
    setErrorMessage('');
    setSuccessMessage('');
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setIsForgotPassword(false);
    setFormData({ name: '', email: '', password: '', confirmPassword: '', role: 'user', adminVerification: '' });
    setShowPassword(false);
    setShowConfirmPassword(false);
    setErrorMessage('');
    setSuccessMessage('');
  };

  const handleForgotPassword = () => {
    setIsForgotPassword(true);
    setIsSignUp(false);
    setFormData({ name: '', email: '', password: '', confirmPassword: '', role: 'user', adminVerification: '' });
    setErrorMessage('');
    setSuccessMessage('');
  };

  const handleBackToLogin = () => {
    setIsForgotPassword(false);
    setFormData({ name: '', email: '', password: '', confirmPassword: '', role: 'user', adminVerification: '' });
    setErrorMessage('');
    setSuccessMessage('');
  };

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
        }

        .login-container {
          min-height: 100vh;
          display: flex;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
          position: relative;
          overflow: hidden;
        }

        .login-container::before {
          content: '';
          position: absolute;
          width: 500px;
          height: 500px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          top: -250px;
          left: -250px;
          animation: float 6s ease-in-out infinite;
        }

        .login-container::after {
          content: '';
          position: absolute;
          width: 400px;
          height: 400px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          bottom: -200px;
          right: -200px;
          animation: float 8s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(20px); }
        }

        .login-left {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 3rem;
          color: white;
          position: relative;
          z-index: 1;
        }

        .logo-section {
          text-align: center;
          margin-bottom: 3rem;
          animation: fadeInUp 0.8s ease-out;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .logo-circle {
          width: 140px;
          height: 140px;
          background: rgba(255, 255, 255, 0.25);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 2rem;
          backdrop-filter: blur(20px);
          border: 4px solid rgba(255, 255, 255, 0.4);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        .logo-circle svg {
          width: 70px;
          height: 70px;
          filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.2));
        }

        .welcome-text h1 {
          font-size: 3.5rem;
          font-weight: 800;
          margin-bottom: 1rem;
          text-shadow: 2px 4px 8px rgba(0, 0, 0, 0.3);
          background: linear-gradient(to right, #fff, #f0f0f0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .welcome-text p {
          font-size: 1.35rem;
          opacity: 0.95;
          max-width: 550px;
          line-height: 1.8;
          text-shadow: 1px 2px 4px rgba(0, 0, 0, 0.2);
        }

        .features {
          margin-top: 4rem;
          display: flex;
          gap: 3rem;
        }

        .feature-item {
          text-align: center;
          animation: fadeIn 1s ease-out;
          animation-delay: 0.3s;
          animation-fill-mode: both;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .feature-item h3 {
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
          text-shadow: 2px 2px 6px rgba(0, 0, 0, 0.3);
        }

        .feature-item p {
          font-size: 0.95rem;
          opacity: 0.95;
          text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.2);
        }

        .login-right {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          background: white;
          position: relative;
          z-index: 1;
        }

        .login-box {
          width: 100%;
          max-width: 480px;
          animation: slideIn 0.6s ease-out;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .login-header {
          margin-bottom: 2.5rem;
        }

        .login-header h2 {
          font-size: 2.25rem;
          font-weight: 800;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.75rem;
        }

        .login-header p {
          color: #6b7280;
          font-size: 1.05rem;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .form-group label {
          font-size: 0.95rem;
          font-weight: 700;
          color: #374151;
          letter-spacing: 0.3px;
        }

        .input-wrapper {
          position: relative;
        }

        .input-icon {
          position: absolute;
          left: 1.1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #9ca3af;
          width: 1.3rem;
          height: 1.3rem;
        }

        .form-input {
          width: 100%;
          padding: 1rem 1rem 1rem 3.2rem;
          border: 2.5px solid #e5e7eb;
          border-radius: 0.65rem;
          font-size: 1.05rem;
          outline: none;
          transition: all 0.3s;
          background: #fafafa;
        }

        .form-input:focus {
          border-color: #667eea;
          box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.15);
          background: white;
        }

        .password-toggle {
          position: absolute;
          right: 1.1rem;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: button;
          color: #9ca3af;
          padding: 0.3rem;
          display: flex;
          align-items: center;
          transition: color 0.2s;
        }

        .password-toggle:hover {
          color: #667eea;
        }

        .password-toggle svg {
          width: 1.3rem;
          height: 1.3rem;
        }

        .role-selector {
          display: flex;
          gap: 1rem;
        }

        .role-option {
          flex: 1;
          padding: 1.25rem;
          border: 2.5px solid #e5e7eb;
          border-radius: 0.75rem;
          cursor: pointer;
          transition: all 0.3s;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.6rem;
          background: #fafafa;
        }

        .role-option:hover {
          border-color: #667eea;
          background: white;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
        }

        .role-option.active {
          border-color: #667eea;
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.08) 0%, rgba(118, 75, 162, 0.08) 100%);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
        }

        .role-option svg {
          width: 2.5rem;
          height: 2.5rem;
          color: #667eea;
        }

        .role-option span {
          font-weight: 700;
          color: #111827;
          font-size: 1.05rem;
        }

        .role-option p {
          font-size: 0.8rem;
          color: #6b7280;
          text-align: center;
        }

        .admin-note {
          font-size: 0.75rem;
          color: #f59e0b;
          text-align: center;
          margin-top: 0.5rem;
          font-weight: 600;
        }

        .form-options {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.92rem;
        }

        .remember-me {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .remember-me input {
          width: 1.1rem;
          height: 1.1rem;
          cursor: pointer;
          accent-color: #667eea;
        }

        .remember-me label {
          color: #374151;
          cursor: pointer;
          font-weight: 600;
        }

        .forgot-password {
          color: #667eea;
          font-weight: 700;
          cursor: pointer;
          transition: color 0.2s;
        }

        .forgot-password:hover {
          color: #764ba2;
          text-decoration: underline;
        }

        .login-button {
          width: 100%;
          padding: 1.1rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          border-radius: 0.65rem;
          font-size: 1.1rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
          letter-spacing: 0.5px;
        }

        .login-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(102, 126, 234, 0.5);
        }

        .login-button:active {
          transform: translateY(-1px);
        }

        .divider {
          display: flex;
          align-items: center;
          gap: 1.2rem;
          margin: 2rem 0;
        }

        .divider-line {
          flex: 1;
          height: 1.5px;
          background: linear-gradient(to right, transparent, #e5e7eb, transparent);
        }

        .divider-text {
          color: #9ca3af;
          font-size: 0.9rem;
          font-weight: 600;
        }

        .signup-link {
          text-align: center;
          color: #6b7280;
          font-size: 0.95rem;
          font-weight: 500;
        }

        .signup-link span {
          color: #667eea;
          font-weight: 700;
          cursor: pointer;
          transition: color 0.2s;
        }

        .signup-link span:hover {
          color: #764ba2;
          text-decoration: underline;
        }

        .error-box {
          margin: 0.75rem 0 0.25rem 0;
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          background: #fee2e2;
          color: #991b1b;
          font-weight: 700;
          border: 1px solid rgba(153, 27, 27, 0.12);
        }

        .success-box {
          margin: 0.75rem 0 0.25rem 0;
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          background: #d1fae5;
          color: #065f46;
          font-weight: 700;
          border: 1px solid rgba(6, 95, 70, 0.12);
        }

        @media (max-width: 1024px) {
          .login-container {
            flex-direction: column;
          }

          .login-left {
            padding: 2.5rem 2rem;
          }

          .welcome-text h1 {
            font-size: 2.5rem;
          }

          .features {
            flex-direction: column;
            gap: 1.5rem;
            margin-top: 2rem;
          }
        }

        @media (max-width: 640px) {
          .login-left {
            display: none;
          }

          .login-right {
            padding: 1.5rem;
          }

          .login-box {
            max-width: 100%;
          }
        }
      `}</style>

      <div className="login-container">
        <div className="login-left">
          <div className="logo-section">
            <div className="logo-circle">
              <Heart fill="white" color="white" />
            </div>
            <div className="welcome-text">
              <h1>{isForgotPassword ? 'Reset Password' : (isSignUp ? 'Join Us!' : 'Welcome Back!')}</h1>
              <p>
                {isForgotPassword
                  ? 'Enter your email to receive password reset instructions'
                  : (isSignUp
                  ? 'Create an account to help rescue and care for animals in General Santos City'
                  : 'Report stray animals, volunteer, and make donations to support our cause')}
              </p>
            </div>
          </div>

          <div className="features">
            <div className="feature-item">
              <h3>127+</h3>
              <p>Pets Rescued</p>
            </div>
            <div className="feature-item">
              <h3>89</h3>
              <p>Active Reports</p>
            </div>
            <div className="feature-item">
              <h3>42</h3>
              <p>Volunteers</p>
            </div>
          </div>
        </div>

        <div className="login-right">
          <div className="login-box">
            <div className="login-header">
              <h2>{isForgotPassword ? 'Forgot Password' : (isSignUp ? 'Create Account' : 'Sign In')}</h2>
              <p>
                {isForgotPassword
                  ? 'We\'ll send you a link to reset your password'
                  : (isSignUp
                  ? 'Fill in your information to get started'
                  : 'Enter your credentials to access your account')}
              </p>
            </div>

            {/* Show error message inline */}
            {errorMessage && (
              <div className="error-box" role="alert" aria-live="assertive">
                {errorMessage}
              </div>
            )}

            {/* Show success message */}
            {successMessage && (
              <div className="success-box" role="alert" aria-live="polite">
                {successMessage}
              </div>
            )}

            <div className="login-form">
              {/* Role Selection - Show only on Sign In and Sign Up, not on Forgot Password */}
              {!isForgotPassword && (
                <div className="form-group">
                  <label>Select Role</label>
                  <div className="role-selector">
                    <div
                      className={`role-option ${formData.role === 'user' ? 'active' : ''}`}
                      onClick={() => handleChange('role', 'user')}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => { if (e.key === 'Enter') handleChange('role', 'user'); }}
                    >
                      <User />
                      <span>User</span>
                      <p>Report pets & volunteer</p>
                    </div>
                    <div
                      className={`role-option ${formData.role === 'admin' ? 'active' : ''}`}
                      onClick={() => handleChange('role', 'admin')}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => { if (e.key === 'Enter') handleChange('role', 'admin'); }}
                    >
                      <Shield />
                      <span>Admin</span>
                      <p>Full management access</p>
                    </div>
                  </div>
                  {isSignUp && formData.role === 'admin' && (
                    <p className="admin-note">⚠️ Admin verification required</p>
                  )}
                </div>
              )}

              {isSignUp && !isForgotPassword && (
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <div className="input-wrapper">
                    <User className="input-icon" />
                    <input
                      type="text"
                      id="name"
                      className="form-input"
                      placeholder="Juan Dela Cruz"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                    />
                  </div>
                </div>
              )}

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <div className="input-wrapper">
                  <Mail className="input-icon" />
                  <input
                    type="email"
                    id="email"
                    className="form-input"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                  />
                </div>
              </div>

              {!isForgotPassword && (
                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <div className="input-wrapper">
                    <Lock className="input-icon" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      className="form-input"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={(e) => handleChange('password', e.target.value)}
                    />
                    <button
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                      type="button"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff /> : <Eye />}
                    </button>
                  </div>
                </div>
              )}

              {isSignUp && !isForgotPassword && (
                <div className="form-group">
                  <label htmlFor="confirmPassword">Confirm Password</label>
                  <div className="input-wrapper">
                    <Lock className="input-icon" />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      id="confirmPassword"
                      className="form-input"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleChange('confirmPassword', e.target.value)}
                    />
                    <button
                      className="password-toggle"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      type="button"
                      aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                    >
                      {showConfirmPassword ? <EyeOff /> : <Eye />}
                    </button>
                  </div>
                </div>
              )}

              {isSignUp && formData.role === 'admin' && !isForgotPassword && (
                <div className="form-group">
                  <label htmlFor="adminVerification">Admin Verification Code</label>
                  <div className="input-wrapper">
                    <Shield className="input-icon" />
                    <input
                      type="text"
                      id="adminVerification"
                      className="form-input"
                      placeholder="Enter admin verification code"
                      value={formData.adminVerification}
                      onChange={(e) => handleChange('adminVerification', e.target.value)}
                    />
                  </div>
                  <p style={{ fontSize: '0.85rem', color: '#f59e0b', marginTop: '0.5rem', fontWeight: 600 }}>
                    🔒 Required for admin account creation
                  </p>
                </div>
              )}

              {!isSignUp && !isForgotPassword && (
                <div className="form-options">
                  <div className="remember-me">
                    <input type="checkbox" id="remember" />
                    <label htmlFor="remember">Remember me</label>
                  </div>
                  <span className="forgot-password" onClick={handleForgotPassword}>Forgot password?</span>
                </div>
              )}

              {isForgotPassword && (
                <button onClick={handleBackToLogin} className="login-button" type="button" style={{ background: '#6b7280', marginBottom: '1rem' }}>
                  ← Back to Login
                </button>
              )}

              <button onClick={handleSubmit} className="login-button" type="button">
                {isForgotPassword ? 'Send Reset Link' : (isSignUp ? 'Create Account' : 'Sign In')}
              </button>
            </div>

            {!isForgotPassword && (
              <>
                <div className="divider">
                  <div className="divider-line"></div>
                  <span className="divider-text">OR</span>
                  <div className="divider-line"></div>
                </div>

                <div className="signup-link">
                  {isSignUp ? (
                    <>Already have an account? <span onClick={toggleMode}>Sign in</span></>
                  ) : (
                    <>Don't have an account? <span onClick={toggleMode}>Sign up</span></>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}