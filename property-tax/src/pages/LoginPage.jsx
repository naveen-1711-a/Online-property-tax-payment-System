import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, ArrowRight, Shield, CheckCircle, Building } from 'lucide-react';

const C = {
  forest: '#1e3a2f',
  forestMid: '#2d5c47',
  gold: '#c8933a',
  goldLight: '#e8b45a',
  goldPale: '#f5e8cc',
  sage: '#5a8a72',
  paper: '#fdfaf6',
  cream: '#f4ede0',
  ink: '#1a1a1a',
  red: '#c0392b',
};

const Field = ({ label, type = 'text', value, onChange, placeholder, icon: Icon, error, rightEl }) => (
  <div style={{ marginBottom: '1.1rem' }}>
    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#444', marginBottom: '0.45rem', letterSpacing: '0.02em' }}>
      {label}
    </label>
    <div style={{ position: 'relative' }}>
      {Icon && (
        <div style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
          <Icon size={15} color={C.sage} />
        </div>
      )}
      <input
        type={type} value={value} onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: '100%', boxSizing: 'border-box',
          padding: `0.82rem ${rightEl ? '3rem' : '1rem'} 0.82rem ${Icon ? '2.6rem' : '1rem'}`,
          borderRadius: 11, fontFamily: 'var(--font-body)', fontSize: '0.9rem',
          border: `1.5px solid ${error ? C.red : 'rgba(200,147,58,0.22)'}`,
          background: C.paper, color: C.ink, outline: 'none', transition: 'border 0.2s, box-shadow 0.2s',
        }}
        onFocus={e => { e.target.style.borderColor = C.forest; e.target.style.boxShadow = `0 0 0 3px rgba(30,58,47,0.08)`; }}
        onBlur={e => { e.target.style.borderColor = error ? C.red : 'rgba(200,147,58,0.22)'; e.target.style.boxShadow = 'none'; }}
      />
      {rightEl && <div style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)' }}>{rightEl}</div>}
    </div>
    {error && <p style={{ fontSize: '0.76rem', color: C.red, marginTop: '0.3rem' }}>{error}</p>}
  </div>
);

const LoginPage = ({ onLogin }) => {
  const navigate = useNavigate();
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const validate = () => {
    const e = {};
    if (!mobile) e.mobile = 'Mobile number or email is required.';
    if (!password) e.password = 'Password is required.';
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setLoading(true);

    try {
      const response = await fetch('http://127.0.0.1:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: mobile, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors({ mobile: data.message || 'Login failed' });
        setLoading(false);
        return;
      }

      setLoading(false);
      localStorage.setItem('userInfo', JSON.stringify(data));
      if (onLogin) onLogin(data);
      navigate('/');
    } catch (error) {
      setErrors({ mobile: 'Something went wrong. Please check your connection.' });
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr',
      background: C.paper, paddingTop: '4.5rem',
    }}>

      {/* ── Left Panel: Branding ────────────────────────────── */}
      <div style={{
        background: `linear-gradient(160deg, ${C.forest} 0%, #163023 50%, #0f1f18 100%)`,
        padding: '3rem', display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between', position: 'relative', overflow: 'hidden',
        borderRadius: '0 40px 40px 0', margin: '1rem 0 1rem 1rem',
      }}>
        {/* Decorative rings */}
        <div style={{ position: 'absolute', top: -80, right: -80, width: 380, height: 380, borderRadius: '50%', border: `1px solid rgba(200,147,58,0.12)`, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: -20, right: -20, width: 220, height: 220, borderRadius: '50%', border: `1px solid rgba(200,147,58,0.08)`, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -120, left: -120, width: 500, height: 500, borderRadius: '50%', border: `1px solid rgba(200,147,58,0.06)`, pointerEvents: 'none' }} />

        {/* Logo */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2.5rem' }}>
            <div style={{
              width: 38, height: 38, borderRadius: 12,
              background: `linear-gradient(135deg, ${C.gold}, ${C.goldLight})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Building size={18} color={C.forest} />
            </div>
            <div>
              <p style={{ fontSize: '0.6rem', color: 'rgba(245,232,204,0.5)', letterSpacing: '0.12em', textTransform: 'uppercase', margin: 0 }}>Coimbatore</p>
              <p style={{ fontSize: '0.8rem', color: C.goldLight, fontWeight: 700, margin: 0, fontFamily: 'var(--font-display)' }}>Municipal Corporation</p>
            </div>
          </div>

          <h2 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3vw, 2.4rem)',
            fontWeight: 900, color: 'white', lineHeight: 1.15, marginBottom: '1rem',
          }}>
            Your taxes.<br />
            <span style={{ color: C.goldLight }}>Your records.</span><br />
            One portal.
          </h2>
          <p style={{ color: 'rgba(245,232,204,0.55)', fontSize: '0.85rem', lineHeight: 1.7, maxWidth: 300 }}>
            Securely access your property tax history, pay dues, and file grievances — anytime, from anywhere.
          </p>
        </div>

        {/* Feature pills */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {[
            { icon: Shield, label: 'Bank-grade 256-bit SSL encryption' },
            { icon: CheckCircle, label: 'Instant digital receipts on payment' },
            { icon: CheckCircle, label: 'Real-time grievance tracking' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div style={{
                width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                background: 'rgba(200,147,58,0.15)', border: `1px solid rgba(200,147,58,0.25)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon size={12} color={C.goldLight} />
              </div>
              <span style={{ fontSize: '0.78rem', color: 'rgba(245,232,204,0.65)' }}>{label}</span>
            </div>
          ))}
        </div>

        {/* Bottom quote */}
        <p style={{ fontSize: '0.65rem', color: 'rgba(245,232,204,0.25)', letterSpacing: '0.04em', marginTop: '1.5rem' }}>
          © {new Date().getFullYear()} Coimbatore City Municipal Corporation · All rights reserved
        </p>
      </div>

      {/* ── Right Panel: Form ───────────────────────────────── */}
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', padding: '2rem',
        background: `
          radial-gradient(ellipse 60% 50% at 80% 20%, rgba(200,147,58,0.06) 0%, transparent 60%),
          radial-gradient(ellipse 50% 40% at 20% 80%, rgba(30,58,47,0.04) 0%, transparent 50%),
          ${C.paper}
        `,
      }}>
        <div style={{ width: '100%', maxWidth: 360 }}>

          {/* Heading */}
          <div style={{ marginBottom: '2rem' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem', fontWeight: 900, color: C.ink, marginBottom: '0.35rem' }}>
              Welcome back
            </h1>
            <p style={{ color: '#888', fontSize: '0.85rem' }}>
              Sign in to access your property tax dashboard
            </p>
          </div>

          {/* Mobile / Email */}
          <Field
            label="Registered Mobile or Email"
            value={mobile}
            onChange={v => { setMobile(v); setErrors(e => ({ ...e, mobile: '' })); }}
            placeholder="9XXXXXXXXX or you@example.com"
            icon={Mail}
            error={errors.mobile}
          />

          {/* Password */}
          <Field
            label="Password"
            type={showPass ? 'text' : 'password'}
            value={password}
            onChange={v => { setPassword(v); setErrors(e => ({ ...e, password: '' })); }}
            placeholder="Enter your password"
            icon={Lock}
            error={errors.password}
            rightEl={
              <button onClick={() => setShowPass(v => !v)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.sage, padding: 0, display: 'flex' }}>
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            }
          />

          {/* Forgot password */}
          <div style={{ textAlign: 'right', marginTop: '-0.5rem', marginBottom: '1.5rem' }}>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.8rem', color: C.sage, fontFamily: 'var(--font-body)', padding: 0 }}>
              Forgot password?
            </button>
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              width: '100%', padding: '0.9rem', borderRadius: 12, border: 'none', cursor: 'pointer',
              background: `linear-gradient(135deg, ${C.forest} 0%, ${C.forestMid} 100%)`,
              color: 'white', fontWeight: 800, fontSize: '0.9rem', fontFamily: 'var(--font-body)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
              boxShadow: `0 6px 20px rgba(30,58,47,0.28)`,
              opacity: loading ? 0.7 : 1,
              transition: 'all 0.22s',
            }}
            onMouseEnter={e => { if (!loading) e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={e => e.currentTarget.style.transform = 'none'}
          >
            {loading ? 'Signing in…' : <><span>Sign In</span> <ArrowRight size={16} /></>}
          </button>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '1.25rem 0' }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(200,147,58,0.18)' }} />
            <span style={{ fontSize: '0.72rem', color: '#bbb' }}>or continue with</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(200,147,58,0.18)' }} />
          </div>

          {/* DigiLocker */}
          <button style={{
            width: '100%', padding: '0.75rem', borderRadius: 11,
            border: `1.5px solid rgba(200,147,58,0.22)`, background: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.65rem',
            cursor: 'pointer', fontFamily: 'var(--font-body)', transition: 'all 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor = C.gold}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(200,147,58,0.22)'}
          >
            <div style={{
              width: 22, height: 22, borderRadius: 6,
              background: `linear-gradient(135deg, #ff671f, #ff9933)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.6rem', fontWeight: 900, color: 'white', letterSpacing: '-0.02em',
            }}>DL</div>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: C.ink }}>Sign in with DigiLocker</span>
          </button>

          {/* Sign up link */}
          <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.82rem', color: '#888' }}>
            New to the portal?{' '}
            <button onClick={() => navigate('/signup')} style={{
              background: 'none', border: 'none', cursor: 'pointer', color: C.forest,
              fontWeight: 700, fontFamily: 'var(--font-body)', fontSize: '0.82rem', padding: 0,
            }}>
              Create an account →
            </button>
          </p>

          {/* Security note */}
          <div style={{
            marginTop: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem',
          }}>
            <Shield size={11} color={C.sage} />
            <span style={{ fontSize: '0.68rem', color: '#bbb' }}>256-bit SSL · Govt. of Tamil Nadu authorised portal</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;