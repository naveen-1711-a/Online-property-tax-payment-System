import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Mail, Lock, AlertCircle, ArrowRight, CheckCircle } from 'lucide-react';

const C = {
  bg: "#0f1a15",
  surface: "#162018",
  surfaceHover: "#1c2a20",
  border: "#243328",
  forest: "#1e3a2f",
  forestMid: "#2d5c47",
  gold: "#c8933a",
  goldLight: "#e8b45a",
  sage: "#5a8a72",
  sageLight: "#7ab090",
  ink: "#f0ede8",
  muted: "#8a9e92",
  red: "#e05252",
  redDim: "#3a1f1f",
};

const AdminLoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Specific check requested by user
    if (email !== '17enlight@gmail.com' || password !== 'admin123') {
      setError('Invalid Admin Credentials. Only authorized accounts can access this panel.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://127.0.0.1:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        if (data.role === 'admin') {
          setSuccess(true);
          setTimeout(() => {
            onLogin(data);
            navigate('/adminpanel');
          }, 1500);
        } else {
          setError('Access Denied. You do not have administrator privileges.');
        }
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Server error. Please check if the backend is running.');
    } finally {
      if (!success) setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: C.bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Inter, sans-serif',
      padding: '1.5rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Orbs */}
      <div style={{
        position: 'absolute', top: '-10%', right: '-5%', width: '40vw', height: '40vw',
        background: `radial-gradient(circle, ${C.forestMid} 0%, transparent 70%)`,
        opacity: 0.4, filter: 'blur(60px)', zIndex: 0
      }} />
      <div style={{
        position: 'absolute', bottom: '-10%', left: '-5%', width: '35vw', height: '35vw',
        background: `radial-gradient(circle, ${C.gold} 0%, transparent 70%)`,
        opacity: 0.1, filter: 'blur(60px)', zIndex: 0
      }} />

      <div style={{
        width: '100%',
        maxWidth: 440,
        background: C.surface,
        border: `1px solid ${C.border}`,
        borderRadius: 28,
        padding: '3rem 2.5rem',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
        position: 'relative',
        zIndex: 10,
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{
            width: 64, height: 64, borderRadius: 18,
            background: `linear-gradient(135deg, ${C.gold}, ${C.goldLight})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 1.25rem',
            boxShadow: `0 8px 20px ${C.gold}33`
          }}>
            <Shield size={32} color="rgba(27, 27, 26, 1)" />
          </div>
          <h1 style={{ color: C.ink, fontWeight: 900, fontSize: '1.75rem', margin: '0 0 0.5rem', letterSpacing: '-0.02em' }}>Admin Control</h1>
          <p style={{ color: C.muted, fontSize: '0.88rem', margin: 0 }}>Tamil Nadu Property Tax Authority</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ display: 'block', color: C.muted, fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>
              Administrator Email
            </label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} color={C.muted} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@tnulb.gov.in"
                style={{
                  width: '100%',
                  background: C.forest,
                  border: `1px solid ${C.border}`,
                  borderRadius: 12,
                  padding: '0.9rem 1rem 0.9rem 2.75rem',
                  color: C.ink,
                  fontSize: '0.95rem',
                  outline: 'none',
                  transition: 'all 0.2s',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => e.target.style.borderColor = C.gold}
                onBlur={(e) => e.target.style.borderColor = C.border}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', color: C.muted, fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>
              Secret Key
            </label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} color={C.muted} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{
                  width: '100%',
                  background: C.forest,
                  border: `1px solid ${C.border}`,
                  borderRadius: 12,
                  padding: '0.9rem 1rem 0.9rem 2.75rem',
                  color: C.ink,
                  fontSize: '0.95rem',
                  outline: 'none',
                  transition: 'all 0.2s',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => e.target.style.borderColor = C.gold}
                onBlur={(e) => e.target.style.borderColor = C.border}
              />
            </div>
          </div>

          {error && (
            <div style={{
              background: C.redDim,
              border: `1px solid ${C.red}33`,
              borderRadius: 12,
              padding: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              color: C.red,
              fontSize: '0.82rem'
            }}>
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          {success && (
            <div style={{
              background: `${C.sage}22`,
              border: `1px solid ${C.sage}44`,
              borderRadius: 12,
              padding: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              color: C.sageLight,
              fontSize: '0.82rem'
            }}>
              <CheckCircle size={16} />
              Login Successful! Redirecting to dashboard...
            </div>
          )}

          <button
            type="submit"
            disabled={loading || success}
            style={{
              width: '100%',
              padding: '1rem',
              borderRadius: 12,
              border: 'none',
              background: success ? C.sage : `linear-gradient(135deg, ${C.gold}, ${C.goldLight})`,
              color: '#1a1000',
              fontWeight: 900,
              fontSize: '1rem',
              cursor: (loading || success) ? 'not-allowed' : 'pointer',
              marginTop: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              transition: 'all 0.2s',
              opacity: loading ? 0.8 : 1
            }}
          >
            {loading ? 'Authenticating...' : success ? 'Access Granted' : (
              <>
                Sign In to Admin <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
          <p style={{ color: C.muted, fontSize: '0.75rem', margin: 0 }}>
            Restricted to authorized personnel only. 
            <br />
            Unauthorized access attempts are logged.
          </p>
          <button 
            onClick={() => navigate('/')}
            style={{ 
              background: 'none', border: 'none', color: C.gold, 
              fontSize: '0.75rem', fontWeight: 700, marginTop: '1rem', 
              cursor: 'pointer', textDecoration: 'underline' 
            }}
          >
            Back to Citizen Portal
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;
