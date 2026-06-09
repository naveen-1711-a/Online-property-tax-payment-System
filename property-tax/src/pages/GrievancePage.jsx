import React, { useState, useEffect } from 'react';
import { MessageCircle, Upload, CheckCircle, AlertCircle, Clock, Info } from 'lucide-react';
import Card from '../components/Card.jsx';

const InputField = ({ label, placeholder, value, onChange, type = 'text', required }) => (
  <div style={{ marginBottom: '1rem' }}>
    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#555', marginBottom: '0.4rem' }}>
      {label} {required && <span style={{ color: 'var(--red)' }}>*</span>}
    </label>
    <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
      style={{
        width: '100%', padding: '0.75rem 1rem', borderRadius: 9,
        border: '1.5px solid rgba(200,147,58,0.18)', fontFamily: 'var(--font-body)',
        fontSize: '0.9rem', outline: 'none', background: 'var(--paper)', color: 'var(--ink)',
        transition: 'border 0.2s',
      }}
      onFocus={e => e.target.style.borderColor = 'var(--forest)'}
      onBlur={e => e.target.style.borderColor = 'rgba(200,147,58,0.18)'}
    />
  </div>
);

const categories = [
  'Wrong Tax Assessment', 'Payment Not Reflected', 'Name/Address Correction',
  'Duplicate Billing', 'Exemption Not Applied', 'Receipt Not Received', 'Other',
];

// No hardcoded grievances - all data fetched from MongoDB

const GrievancePage = () => {
  const [form, setForm] = useState({ pid: '', name: '', email: '', mobile: '', category: '', subject: '', desc: '' });
  const [submitted, setSubmitted] = useState(false);
  const [trackId, setTrackId] = useState('');
  const [activeTab, setActiveTab] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('tab') || 'submit';
  });
  const [grievanceId, setGrievanceId] = useState('');
  const [loading, setLoading] = useState(false);
  const [userGrievances, setUserGrievances] = useState([]);
  const [trackResult, setTrackResult] = useState(null);
  const [trackingLoading, setTrackingLoading] = useState(false);

  // Sync tab with URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    params.set('tab', activeTab);
    window.history.replaceState({}, '', `${window.location.pathname}?${params}`);
  }, [activeTab]);

  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    
    const fetchGrievances = async () => {
      let combined = [];
      
      // 1. Fetch from database if logged in
      if (userInfo) {
        try {
          const res = await fetch('http://127.0.0.1:5000/api/grievances/my-grievances', {
            headers: { 'Authorization': `Bearer ${userInfo.token}` }
          });
          const data = await res.json();
          if (Array.isArray(data)) combined = [...data];
        } catch (err) { console.error(err); }
      }

      // 2. Supplement with any grievances submitted in this session (useful for guests)
      const sessionGrievances = JSON.parse(sessionStorage.getItem('myGrievances') || '[]');
      for (const id of sessionGrievances) {
        if (!combined.find(g => g.grievanceId === id)) {
           try {
             const res = await fetch(`http://127.0.0.1:5000/api/grievances/track/${id}`);
             if (res.ok) {
               const data = await res.json();
               combined.push(data);
             }
           } catch (err) {}
        }
      }

      setUserGrievances(combined.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    };

    fetchGrievances();

    // Auto-track if ID is in URL
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get('trackId');
    if (idParam && activeTab === 'track') {
       setTrackId(idParam);
       setTimeout(() => handleTrackById(idParam), 100);
    }
  }, []);

  const handleTrackById = async (id) => {
    setTrackingLoading(true);
    try {
      const res = await fetch(`http://127.0.0.1:5000/api/grievances/track/${id}`);
      const data = await res.json();
      if (res.ok) setTrackResult(data);
    } catch (err) {}
    finally { setTrackingLoading(false); }
  };

  const set = (k) => (v) => setForm(f => ({ ...f, [k]: v }));

  const handleTrack = async () => {
    const cleanId = trackId.trim().replace(/\s/g, ''); // Remove all spaces
    if (!cleanId) return;
    
    // Sync to URL
    const params = new URLSearchParams(window.location.search);
    params.set('trackId', cleanId);
    window.history.replaceState({}, '', `${window.location.pathname}?${params}`);

    setTrackingLoading(true);
    setTrackResult(null);
    try {
      const res = await fetch(`http://127.0.0.1:5000/api/grievances/track/${cleanId}`);
      const data = await res.json();
      if (res.ok) {
        setTrackResult(data);
      } else {
        alert(data.message || 'Grievance not found');
      }
    } catch (err) {
      alert('Error fetching tracking data');
    } finally {
      setTrackingLoading(false);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const response = await fetch('http://127.0.0.1:5000/api/grievances', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          ...(userInfo ? { 'Authorization': `Bearer ${userInfo.token}` } : {})
        },
        body: JSON.stringify({
          propertyId: form.pid,
          name: form.name,
          email: form.email,
          mobile: form.mobile,
          category: form.category,
          subject: form.subject,
          description: form.desc,
          userId: userInfo ? userInfo._id : null
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setGrievanceId(data.grievanceId);
        setSubmitted(true);
        setUserGrievances([data, ...userGrievances]);
        
        // Save to session for guests/refresh persistence
        const sessionGrievances = JSON.parse(sessionStorage.getItem('myGrievances') || '[]');
        sessionStorage.setItem('myGrievances', JSON.stringify([data.grievanceId, ...sessionGrievances]));
      } else {
        alert(data.message || 'Submission failed');
      }
    } catch (error) {
      alert('Connection error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '7rem 2rem 4rem', maxWidth: 900, margin: '0 auto' }}>
      <div className="animate-fade-up" style={{ marginBottom: '2.5rem' }}>
        <p style={{ color: 'var(--sage)', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.6rem' }}>Support</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 2.8rem)', fontWeight: 800, color: 'var(--ink)' }}>Grievance Portal</h1>
        <p style={{ color: '#666', marginTop: '0.5rem' }}>Submit a complaint or track your existing grievance</p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', background: 'var(--cream)', borderRadius: 12, padding: '0.35rem' }}>
        {[{ id: 'submit', label: '+ Submit Grievance' }, { id: 'track', label: 'Track Status' }].map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
            flex: 1, padding: '0.65rem', borderRadius: 9, border: 'none', cursor: 'pointer',
            background: activeTab === t.id ? 'white' : 'transparent',
            color: activeTab === t.id ? 'var(--forest)' : '#888',
            fontWeight: activeTab === t.id ? 700 : 500, fontFamily: 'var(--font-body)', fontSize: '0.9rem',
            boxShadow: activeTab === t.id ? 'var(--shadow-sm)' : 'none',
            transition: 'all 0.2s',
          }}>{t.label}</button>
        ))}
      </div>

      {activeTab === 'submit' && (
        submitted ? (
          <Card className="animate-fade-up" style={{ padding: '3rem', textAlign: 'center' }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#e6f4ea', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CheckCircle size={32} color="#1a7a3c" />
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.5rem' }}>Grievance Registered!</h2>
            <p style={{ color: '#666', marginBottom: '1.5rem' }}>Your complaint has been submitted successfully. Our team will respond within 3–5 business days.</p>
            <div style={{ padding: '1.25rem', borderRadius: 12, background: 'var(--gold-pale)', border: '1px solid rgba(200,147,58,0.2)', display: 'inline-block', marginBottom: '1.5rem' }}>
              <p style={{ fontSize: '0.8rem', color: 'var(--gold)', fontWeight: 600, marginBottom: '0.25rem' }}>Grievance Reference ID</p>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', fontWeight: 800, color: 'var(--forest)' }}>{grievanceId}</p>
            </div>
            <br />
            <button onClick={() => { setSubmitted(false); setForm({ pid: '', name: '', email: '', mobile: '', category: '', subject: '', desc: '' }); }} style={{
              padding: '0.75rem 2rem', borderRadius: 10, border: '1.5px solid var(--forest)',
              background: 'white', color: 'var(--forest)', fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font-body)',
            }}>Submit Another</button>
          </Card>
        ) : (
          <Card className="animate-fade-up" style={{ padding: '2.5rem' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '1.75rem', color: 'var(--ink)' }}>Grievance Details</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1.5rem' }}>
              <InputField label="Property ID" placeholder="PTX-2024-XXXXXX" value={form.pid} onChange={set('pid')} required />
              <InputField label="Full Name" placeholder="Your full name" value={form.name} onChange={set('name')} required />
              <InputField label="Email Address" placeholder="you@example.com" value={form.email} onChange={set('email')} type="email" required />
              <InputField label="Mobile Number" placeholder="+91 XXXXX XXXXX" value={form.mobile} onChange={set('mobile')} />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#555', marginBottom: '0.4rem' }}>
                Category <span style={{ color: 'var(--red)' }}>*</span>
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {categories.map(c => (
                  <button key={c} onClick={() => setForm(f => ({ ...f, category: c }))} style={{
                    padding: '0.4rem 0.9rem', borderRadius: 20,
                    border: form.category === c ? '2px solid var(--forest)' : '1.5px solid #ddd',
                    background: form.category === c ? 'rgba(30,58,47,0.07)' : 'white',
                    color: form.category === c ? 'var(--forest)' : '#666',
                    fontWeight: form.category === c ? 700 : 400, fontSize: '0.82rem', cursor: 'pointer',
                    fontFamily: 'var(--font-body)', transition: 'all 0.15s',
                  }}>{c}</button>
                ))}
              </div>
            </div>

            <InputField label="Subject" placeholder="Brief subject of your grievance" value={form.subject} onChange={set('subject')} required />

            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#555', marginBottom: '0.4rem' }}>
                Description <span style={{ color: 'var(--red)' }}>*</span>
              </label>
              <textarea value={form.desc} onChange={e => setForm(f => ({ ...f, desc: e.target.value }))}
                placeholder="Describe your issue in detail..."
                rows={4}
                style={{
                  width: '100%', padding: '0.75rem 1rem', borderRadius: 9, resize: 'vertical',
                  border: '1.5px solid rgba(200,147,58,0.18)', fontFamily: 'var(--font-body)',
                  fontSize: '0.9rem', outline: 'none', background: 'var(--paper)', color: 'var(--ink)',
                }}
                onFocus={e => e.target.style.borderColor = 'var(--forest)'}
                onBlur={e => e.target.style.borderColor = 'rgba(200,147,58,0.18)'}
              />
            </div>

            <div style={{
              padding: '1rem 1.25rem', borderRadius: 10, background: 'var(--blue-pale)',
              border: '1px solid rgba(26,74,122,0.12)', display: 'flex', gap: '0.6rem', marginBottom: '1.5rem',
            }}>
              <Info size={15} color="var(--blue)" style={{ flexShrink: 0, marginTop: 2 }} />
              <p style={{ fontSize: '0.8rem', color: 'var(--blue)', lineHeight: 1.6 }}>
                Attaching supporting documents speeds up resolution. You may attach receipts, screenshots or assessment orders.
              </p>
            </div>

            <button onClick={handleSubmit} disabled={loading || !form.name || !form.pid || !form.subject} style={{
              width: '100%', padding: '1rem', borderRadius: 12, border: 'none', cursor: loading ? 'wait' : 'pointer',
              background: 'linear-gradient(135deg, var(--forest), var(--forest-mid))',
              color: 'white', fontWeight: 800, fontSize: '0.95rem', fontFamily: 'var(--font-body)',
              boxShadow: '0 6px 20px rgba(30,58,47,0.2)', opacity: !form.name || !form.pid || !form.subject ? 0.6 : 1,
              transition: 'all 0.2s',
            }}>
              {loading ? 'Submitting…' : 'Submit Grievance →'}
            </button>
          </Card>
        )
      )}

      {activeTab === 'track' && (
        <div className="animate-fade-up">
          <Card style={{ padding: '2rem', marginBottom: '1.5rem' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '1.25rem' }}>Track Your Grievance</h3>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <input value={trackId} onChange={e => setTrackId(e.target.value.toUpperCase())} placeholder="Enter Grievance ID  (e.g. GRV-XXXXX)"
                style={{
                  flex: 1, padding: '0.8rem 1rem', borderRadius: 9, border: '1.5px solid rgba(200,147,58,0.18)',
                  fontFamily: 'var(--font-mono)', fontSize: '0.9rem', outline: 'none', background: 'var(--paper)',
                }}
                onFocus={e => e.target.style.borderColor = 'var(--forest)'}
                onBlur={e => e.target.style.borderColor = 'rgba(200,147,58,0.18)'}
              />
              <button 
                onClick={handleTrack} 
                disabled={trackingLoading}
                style={{
                  padding: '0.8rem 1.5rem', borderRadius: 9, border: 'none', cursor: 'pointer',
                  background: 'var(--forest)', color: 'white', fontWeight: 700, fontFamily: 'var(--font-body)',
                  opacity: trackingLoading ? 0.7 : 1
                }}
              >
                {trackingLoading ? 'Loading...' : 'Track'}
              </button>
            </div>
          </Card>

          {trackResult && (
            <Card className="animate-fade-up" style={{ padding: '2rem', marginBottom: '1.5rem', borderLeft: '5px solid var(--gold)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <div>
                  <p style={{ color: 'var(--sage)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.25rem' }}>Grievance Found</p>
                  <h4 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--forest)', fontFamily: 'var(--font-mono)', margin: 0 }}>{trackResult.grievanceId}</h4>
                </div>
                <span style={{
                  padding: '0.4rem 1rem', borderRadius: 20, fontSize: '0.85rem', fontWeight: 700,
                  background: trackResult.status === 'Resolved' ? '#e6f4ea' : trackResult.status === 'Pending' ? '#fff7e6' : '#edf2ff',
                  color: trackResult.status === 'Resolved' ? '#1a7a3c' : trackResult.status === 'Pending' ? '#b45309' : '#364fc7',
                }}>{trackResult.status}</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div>
                  <p style={{ fontSize: '0.75rem', color: '#888', marginBottom: '0.15rem' }}>Subject</p>
                  <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--ink)' }}>{trackResult.subject}</p>
                </div>
                <div>
                  <p style={{ fontSize: '0.75rem', color: '#888', marginBottom: '0.15rem' }}>Submitted On</p>
                  <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>{new Date(trackResult.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
              <div style={{ marginTop: '1.25rem', padding: '1rem', background: 'var(--paper)', borderRadius: 10 }}>
                <p style={{ fontSize: '0.75rem', color: '#888', marginBottom: '0.4rem' }}>Details</p>
                <p style={{ fontSize: '0.88rem', color: '#555', lineHeight: 1.5, margin: 0 }}>{trackResult.description}</p>
              </div>
            </Card>
          ) }

          <Card style={{ overflow: 'hidden' }}>
            <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--cream)' }}>
              <h4 style={{ fontWeight: 700, color: 'var(--ink)', fontFamily: 'var(--font-display)' }}>Recent Grievances</h4>
            </div>
            {userGrievances.length > 0 ? userGrievances.map(g => (
              <div key={g._id} style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--cream)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <p style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.85rem', color: 'var(--forest)', marginBottom: '0.25rem' }}>{g.grievanceId}</p>
                  <p style={{ fontSize: '0.875rem', color: 'var(--ink)', marginBottom: '0.2rem' }}>{g.subject}</p>
                  <p style={{ fontSize: '0.78rem', color: '#aaa' }}>Filed on {new Date(g.createdAt).toLocaleDateString()}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{
                    padding: '0.3rem 0.85rem', borderRadius: 20, fontSize: '0.78rem', fontWeight: 700,
                    background: g.status === 'Resolved' ? '#e6f4ea' : g.status === 'Pending' ? '#fff7e6' : '#edf2ff',
                    color: g.status === 'Resolved' ? '#1a7a3c' : g.status === 'Pending' ? '#b45309' : '#364fc7',
                  }}>{g.status}</span>
                </div>
              </div>
            )) : (
              <div style={{ padding: '2rem', textAlign: 'center', color: '#999' }}>
                No grievances found.
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
};

export default GrievancePage;