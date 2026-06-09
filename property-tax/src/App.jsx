import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import SearchPage from './pages/SearchPage.jsx';
import PaymentPage from './pages/PaymentPage.jsx';
import HistoryPage from './pages/HistoryPage.jsx';
import GrievancePage from './pages/GrievancePage.jsx';
import TaxCalculatorNew from './pages/TaxCalculatorNew.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import AdminPanel from './pages/AdminPanel.jsx';
import AdminLoginPage from './pages/AdminLoginPage.jsx';

const App = () => {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('userInfo');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  // Validate token in background on mount — never log out on network error
  useEffect(() => {
    const validateSession = async () => {
      const userInfoRaw = localStorage.getItem('userInfo');
      if (!userInfoRaw) return;

      let parsedUser;
      try {
        parsedUser = JSON.parse(userInfoRaw);
      } catch {
        return; // corrupted storage, leave session as-is
      }

      if (!parsedUser?.token) return;

      try {
        const response = await fetch('http://127.0.0.1:5000/api/auth/profile', {
          headers: { 'Authorization': `Bearer ${parsedUser.token}` }
        });

        if (response.ok) {
          const data = await response.json();
          const updatedUser = { ...parsedUser, ...data, token: parsedUser.token };
          setUser(updatedUser);
          localStorage.setItem('userInfo', JSON.stringify(updatedUser));
        }
        // Never log out automatically on refresh to avoid disrupting the user experience
      } catch (err) {
        console.warn('Session validation skipped:', err.message);
      }
    };
    validateSession();

    const savedProperty = sessionStorage.getItem('selectedProperty');
    if (savedProperty) {
      setSelectedProperty(JSON.parse(savedProperty));
    }
  }, []);

  const handlePropertyFound = (property) => {
    setSelectedProperty(property);
    sessionStorage.setItem('selectedProperty', JSON.stringify(property));
    navigate('/payment');
  };

  const handlePaymentSuccess = (txn) => {
    sessionStorage.removeItem('selectedProperty');
    setSelectedProperty(null);
    navigate('/history');
  };

  const handleLogin = (userData) => {
    localStorage.setItem('userInfo', JSON.stringify(userData));
    setUser(userData);
    navigate('/');
  };

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    setUser(null);
    navigate('/login');
  };

  const isAdminPage = location.pathname.startsWith('/adminpanel');

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {!isAdminPage && <Navbar user={user} onLogout={handleLogout} />}
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchPage onPropertyFound={handlePropertyFound} />} />
          <Route path="/payment" element={<PaymentPage selectedProperty={selectedProperty} onPaymentSuccess={handlePaymentSuccess} />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/grievance" element={<GrievancePage />} />
          <Route path="/calculator" element={<TaxCalculatorNew />} />
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="/signup" element={<SignupPage onSignup={handleLogin} />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/adminpanel" element={<AdminPanel />} />
          <Route path="/admin/login" element={<AdminLoginPage onLogin={handleLogin} />} />
          <Route path="/adminLoginpage" element={<AdminLoginPage onLogin={handleLogin} />} />
        </Routes>
      </main>
      {!isAdminPage && <Footer />}
    </div>
  );
};

export default App;