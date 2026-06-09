import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, User, Phone, MapPin, CheckCircle, Shield, Building, ArrowRight, ChevronRight, AlertCircle } from 'lucide-react';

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

const STEPS = ['Personal Info', 'Contact & Address', 'Set Password'];

// ─── Reusable Field ───────────────────────────────────────────────────────────
const Field = ({ label, required, type = 'text', value, onChange, placeholder, icon: Icon, error, rightEl, note }) => (
  <div style={{ marginBottom: '1rem' }}>
    <label style={{ display: 'block', fontSize: '0.79rem', fontWeight: 700, color: '#444', marginBottom: '0.4rem' }}>
      {label} {required && <span style={{ color: C.red }}>*</span>}
    </label>
    <div style={{ position: 'relative' }}>
      {Icon && <div style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}><Icon size={14} color={C.sage} /></div>}
      <input
        type={type} value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: '100%', boxSizing: 'border-box',
          padding: `0.78rem ${rightEl ? '3rem' : '1rem'} 0.78rem ${Icon ? '2.5rem' : '1rem'}`,
          borderRadius: 10, fontFamily: 'var(--font-body)', fontSize: '0.88rem',
          border: `1.5px solid ${error ? C.red : 'rgba(200,147,58,0.2)'}`,
          background: C.paper, color: C.ink, outline: 'none', transition: 'border 0.2s, box-shadow 0.2s',
        }}
        onFocus={e => { e.target.style.borderColor = C.forest; e.target.style.boxShadow = `0 0 0 3px rgba(30,58,47,0.07)`; }}
        onBlur={e => { e.target.style.borderColor = error ? C.red : 'rgba(200,147,58,0.2)'; e.target.style.boxShadow = 'none'; }}
      />
      {rightEl && <div style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)' }}>{rightEl}</div>}
    </div>
    {error && <p style={{ fontSize: '0.74rem', color: C.red, marginTop: '0.28rem' }}>{error}</p>}
    {note && !error && <p style={{ fontSize: '0.73rem', color: '#aaa', marginTop: '0.28rem' }}>{note}</p>}
  </div>
);

const SelectField = ({ label, required, value, onChange, options, error }) => (
  <div style={{ marginBottom: '1rem' }}>
    <label style={{ display: 'block', fontSize: '0.79rem', fontWeight: 700, color: '#444', marginBottom: '0.4rem' }}>
      {label} {required && <span style={{ color: C.red }}>*</span>}
    </label>
    <select value={value} onChange={e => onChange(e.target.value)} style={{
      width: '100%', padding: '0.78rem 1rem', borderRadius: 10, fontFamily: 'var(--font-body)',
      fontSize: '0.88rem', border: `1.5px solid ${error ? C.red : 'rgba(200,147,58,0.2)'}`,
      background: C.paper, color: value ? C.ink : '#aaa', outline: 'none', cursor: 'pointer',
      appearance: 'none',
    }}
      onFocus={e => { e.target.style.borderColor = C.forest; }}
      onBlur={e => { e.target.style.borderColor = error ? C.red : 'rgba(200,147,58,0.2)'; }}
    >
      <option value="">Select…</option>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
    {error && <p style={{ fontSize: '0.74rem', color: C.red, marginTop: '0.28rem' }}>{error}</p>}
  </div>
);

// ─── Password strength ────────────────────────────────────────────────────────
const getStrength = (pw) => {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
};

const StrengthBar = ({ password }) => {
  const s = getStrength(password);
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  const colors = ['', C.red, '#e67e22', C.gold, C.sage];
  if (!password) return null;
  return (
    <div style={{ marginTop: '0.5rem' }}>
      <div style={{ display: 'flex', gap: 3, marginBottom: '0.3rem' }}>
        {[1, 2, 3, 4].map(i => (
          <div key={i} style={{
            flex: 1, height: 3, borderRadius: 2,
            background: i <= s ? colors[s] : 'rgba(0,0,0,0.08)',
            transition: 'background 0.3s',
          }} />
        ))}
      </div>
      <p style={{ fontSize: '0.72rem', color: colors[s] }}>{labels[s]}</p>
    </div>
  );
};



// ─── Main Signup Page ─────────────────────────────────────────────────────────
const SignupPage = ({ onSignup }) => {
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    firstName: '', lastName: '', dob: '', gender: '', aadhaar: '',
    mobile: '', email: '', address: '', locality: '', pincode: '', zone: '',
    password: '', confirmPassword: '', otp: '',
  });
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const navigate = useNavigate();

  const set = k => v => setForm(f => ({ ...f, [k]: v }));

  const validateStep = () => {
    const e = {};
    if (step === 0) {
      if (!form.firstName) e.firstName = 'Required';
      if (!form.lastName) e.lastName = 'Required';
      if (!form.dob) e.dob = 'Date of birth required';
      if (!form.gender) e.gender = 'Select gender';
      if (form.aadhaar && !/^\d{12}$/.test(form.aadhaar.replace(/\s/g, ''))) e.aadhaar = 'Enter valid 12-digit Aadhaar';
    }
    if (step === 1) {
      if (!form.mobile || !/^\d{10}$/.test(form.mobile)) e.mobile = 'Enter valid 10-digit mobile';
      if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter valid email address';
      if (!form.address) e.address = 'Address required';
      if (!form.pincode || !/^\d{6}$/.test(form.pincode)) e.pincode = 'Enter valid 6-digit pincode';
    }
    if (step === 2) {
      if (!form.password || form.password.length < 8) e.password = 'Password must be at least 8 characters';
      if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
    }
    return e;
  };

  const next = async () => {
    const e = validateStep();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    if (step === STEPS.length - 1) {
      setLoading(true);
      try {
        const response = await fetch('http://127.0.0.1:5000/api/auth/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: `${form.firstName} ${form.lastName}`,
            email: form.email,
            password: form.password,
            dob: form.dob,
            gender: form.gender,
            aadhaar: form.aadhaar,
            mobile: form.mobile,
            address: form.address,
            locality: form.locality,
            pincode: form.pincode,
            zone: form.zone,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          setErrors({ password: data.message || 'Registration failed' });
          setLoading(false);
          return;
        }

        setLoading(false);
        if (onSignup) onSignup(data);
        return;
      } catch (error) {
        setErrors({ password: 'Connection error. Is the server running?' });
        setLoading(false);
        return;
      }
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 500));
    setLoading(false);
    setStep(s => s + 1);
  };

  const stepContent = [
    // Step 0 — Personal
    <>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1rem' }}>
        <Field label="First Name" required value={form.firstName} onChange={set('firstName')} placeholder="Rajesh" icon={User} error={errors.firstName} />
        <Field label="Last Name" required value={form.lastName} onChange={set('lastName')} placeholder="Kumar" icon={User} error={errors.lastName} />
      </div>
      <Field label="Date of Birth" required type="date" value={form.dob} onChange={set('dob')} error={errors.dob} />
      <SelectField label="Gender" required value={form.gender} onChange={set('gender')} options={['Male', 'Female', 'Transgender', 'Prefer not to say']} error={errors.gender} />
      <Field
        label="Aadhaar Number"
        value={form.aadhaar.replace(/(\d{4})(?=\d)/g, '$1 ').trim()}
        onChange={v => set('aadhaar')(v.replace(/\s/g, '').slice(0, 12))}
        placeholder="XXXX XXXX XXXX"
        icon={Shield}
        error={errors.aadhaar}
        note="Optional — used to auto-link your properties"
      />
    </>,

    // Step 1 — Contact
    <>
      <Field label="Mobile Number" required value={form.mobile} onChange={v => set('mobile')(v.replace(/\D/g, '').slice(0, 10))} placeholder="9XXXXXXXXX" icon={Phone} error={errors.mobile} />
      <Field label="Email Address" required type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" icon={Mail} error={errors.email} />
      <Field label="Property Address" required value={form.address} onChange={set('address')} placeholder="Door No., Street, Area" icon={MapPin} error={errors.address} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1rem' }}>
        <Field label="Locality / Ward" value={form.locality} onChange={set('locality')} placeholder="e.g. RS Puram" error={errors.locality} />
        <Field label="Pincode" required value={form.pincode} onChange={v => set('pincode')(v.replace(/\D/g, '').slice(0, 6))} placeholder="6XXXXX" error={errors.pincode} />
      </div>
      <SelectField label="Corporation Zone" value={form.zone} onChange={set('zone')} options={['Zone A — RS Puram · Race Course', 'Zone B — Gandhipuram · Peelamedu', 'Zone C — Singanallur · Saibaba Colony', 'Zone D — Ganapathy · Kavundampalayam']} />
    </>,

    // Step 2 — Password
    <>
      <Field
        label="Create Password" required
        type={showPass ? 'text' : 'password'}
        value={form.password} onChange={set('password')}
        placeholder="Min 8 chars, one number"
        icon={Lock} error={errors.password}
        rightEl={
          <button onClick={() => setShowPass(v => !v)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.sage, display: 'flex', padding: 0 }}>
            {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        }
      />
      <StrengthBar password={form.password} />
      <div style={{ marginTop: '0.75rem' }}>
        <Field
          label="Confirm Password" required
          type={showConfirm ? 'text' : 'password'}
          value={form.confirmPassword} onChange={set('confirmPassword')}
          placeholder="Re-enter your password"
          icon={Lock} error={errors.confirmPassword}
          rightEl={
            <button onClick={() => setShowConfirm(v => !v)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.sage, display: 'flex', padding: 0 }}>
              {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          }
        />
      </div>
      <div style={{ padding: '1rem', borderRadius: 10, background: C.goldPale, border: `1px solid rgba(200,147,58,0.2)`, marginTop: '0.25rem' }}>
        {['At least 8 characters', 'One uppercase letter', 'One number', 'One special character (@#$!)'].map(r => {
          const checks = [form.password.length >= 8, /[A-Z]/.test(form.password), /\d/.test(form.password), /[^A-Za-z0-9]/.test(form.password)];
          const i = ['At least 8 characters', 'One uppercase letter', 'One number', 'One special character (@#$!)'].indexOf(r);
          return (
            <div key={r} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
              <CheckCircle size={12} color={checks[i] ? C.sage : '#ccc'} />
              <span style={{ fontSize: '0.77rem', color: checks[i] ? C.sage : '#aaa' }}>{r}</span>
            </div>
          );
        })}
      </div>
    </>,
  ];

  const isLastStep = step === STEPS.length - 1;

  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr', background: C.paper, paddingTop: '4.5rem' }}>

      {/* ── Left: Branding ─────────────────────────────────── */}
      <div style={{
        background: `linear-gradient(160deg, ${C.forest} 0%, #163023 50%, #0f1f18 100%)`,
        padding: '3rem', display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between', position: 'relative', overflow: 'hidden',
        borderRadius: '0 40px 40px 0', margin: '1rem 0 1rem 1rem',
      }}>
        <div style={{ position: 'absolute', top: -100, right: -100, width: 440, height: 440, borderRadius: '50%', border: `1px solid rgba(200,147,58,0.1)` }} />
        <div style={{ position: 'absolute', bottom: -80, left: -80, width: 360, height: 360, borderRadius: '50%', border: `1px solid rgba(200,147,58,0.07)` }} />

        {/* Logo */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2.5rem' }}>
            <div style={{ width: 38, height: 38, borderRadius: 12, background: `linear-gradient(135deg, ${C.gold}, ${C.goldLight})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Building size={18} color={C.forest} />
            </div>
            <div>
              <p style={{ fontSize: '0.6rem', color: 'rgba(245,232,204,0.5)', letterSpacing: '0.12em', textTransform: 'uppercase', margin: 0 }}>Coimbatore</p>
              <p style={{ fontSize: '0.8rem', color: C.goldLight, fontWeight: 700, margin: 0, fontFamily: 'var(--font-display)' }}>Municipal Corporation</p>
            </div>
          </div>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 900, color: 'white', lineHeight: 1.2, marginBottom: '1rem' }}>
            Register once.<br />
            <span style={{ color: C.goldLight }}>Pay forever</span><br />
            seamlessly.
          </h2>
          <p style={{ color: 'rgba(245,232,204,0.55)', fontSize: '0.85rem', lineHeight: 1.7, maxWidth: 300 }}>
            Create your citizen account to manage all your properties, track payments, and file grievances — all in one place.
          </p>
        </div>

        {/* Step progress visual */}
        <div>
          <p style={{ fontSize: '0.65rem', color: 'rgba(245,232,204,0.3)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>Registration steps</p>
          {STEPS.map((s, i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <div style={{
                width: 24, height: 24, borderRadius: '50%', flexShrink: 0,
                background: i < step ? C.sage : i === step ? `linear-gradient(135deg, ${C.gold}, ${C.goldLight})` : 'rgba(255,255,255,0.07)',
                border: i < step ? `none` : i === step ? 'none' : `1px solid rgba(255,255,255,0.15)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.65rem', fontWeight: 800, color: i < step ? 'white' : i === step ? C.forest : 'rgba(255,255,255,0.25)',
                transition: 'all 0.4s',
              }}>
                {i < step ? <CheckCircle size={12} color="white" /> : i + 1}
              </div>
              <span style={{
                fontSize: '0.78rem', fontWeight: i === step ? 700 : 400,
                color: i === step ? C.goldLight : i < step ? 'rgba(245,232,204,0.6)' : 'rgba(245,232,204,0.3)',
                transition: 'all 0.3s',
              }}>{s}</span>
            </div>
          ))}
        </div>

        <p style={{ fontSize: '0.65rem', color: 'rgba(245,232,204,0.2)', marginTop: '1.5rem' }}>
          © {new Date().getFullYear()} Coimbatore City Municipal Corporation
        </p>
      </div>

      {/* ── Right: Form ─────────────────────────────────────── */}
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', padding: '2rem',
        background: `
          radial-gradient(ellipse 60% 50% at 80% 10%, rgba(200,147,58,0.05) 0%, transparent 60%),
          ${C.paper}
        `,
        overflowY: 'auto',
      }}>
        <div style={{ width: '100%', maxWidth: 380 }}>

          {/* Step indicator */}
          <div style={{ display: 'flex', gap: '0.3rem', marginBottom: '1.5rem' }}>
            {STEPS.map((_, i) => (
              <div key={i} style={{
                flex: 1, height: 3, borderRadius: 2,
                background: i <= step ? C.forest : 'rgba(200,147,58,0.15)',
                transition: 'background 0.4s',
              }} />
            ))}
          </div>

          {/* Heading */}
          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ fontSize: '0.7rem', color: C.sage, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
              Step {step + 1} of {STEPS.length}
            </p>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 900, color: C.ink, marginBottom: '0.25rem' }}>
              {STEPS[step]}
            </h1>
            <p style={{ color: '#999', fontSize: '0.8rem' }}>
              {['Tell us about yourself', 'How can we reach you?', 'Secure your account'][step]}
            </p>
          </div>

          {/* Step form */}
          <div style={{ marginBottom: '1.25rem' }}>
            {stepContent[step]}
          </div>

          {/* Navigation */}
          <div style={{ display: 'flex', gap: '0.7rem' }}>
            {step > 0 && (
              <button onClick={() => { setStep(s => s - 1); setErrors({}); }} style={{
                padding: '0.8rem 1.25rem', borderRadius: 11,
                border: `1.5px solid rgba(30,58,47,0.18)`, background: 'white',
                color: C.forest, fontWeight: 700, fontSize: '0.85rem', fontFamily: 'var(--font-body)',
                cursor: 'pointer', transition: 'all 0.2s',
              }}>
                ← Back
              </button>
            )}
            <button onClick={next} disabled={loading} style={{
              flex: 1, padding: '0.85rem', borderRadius: 11, border: 'none',
              background: `linear-gradient(135deg, ${C.forest}, ${C.forestMid})`,
              color: 'white', fontWeight: 800, fontSize: '0.88rem', fontFamily: 'var(--font-body)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
              boxShadow: `0 6px 20px rgba(30,58,47,0.25)`, cursor: loading ? 'wait' : 'pointer',
              opacity: loading ? 0.8 : 1, transition: 'all 0.22s',
            }}
              onMouseEnter={e => { if (!loading) e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={e => e.currentTarget.style.transform = 'none'}
            >
              {loading
                ? 'Please wait…'
                : isLastStep
                  ? <><CheckCircle size={16} /> Complete Registration</>
                  : <>Continue <ArrowRight size={16} /></>
              }
            </button>
          </div>

          {/* Login link */}
          <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.8rem', color: '#999' }}>
            Already have an account?{' '}
            <button onClick={() => navigate('/login')} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: C.forest, fontWeight: 700, fontFamily: 'var(--font-body)', fontSize: '0.8rem', padding: 0,
            }}>
              Sign in →
            </button>
          </p>

          {/* Security badge */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem', marginTop: '1.25rem' }}>
            <Shield size={10} color={C.sage} />
            <span style={{ fontSize: '0.65rem', color: '#ccc' }}>Your data is encrypted and never shared · Govt. of Tamil Nadu</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;