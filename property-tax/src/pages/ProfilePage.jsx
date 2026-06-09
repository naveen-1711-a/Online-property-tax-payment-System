import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Shield, CreditCard, ChevronRight, Edit2, LogOut } from 'lucide-react';

const C = {
  forest: '#1e3a2f',
  forestMid: '#2d5c47',
  gold: '#c8933a',
  goldLight: '#e8b45a',
  sage: '#5a8a72',
  paper: '#fdfaf6',
  cream: '#f4ede0',
  ink: '#1a1a1a',
  red: '#c0392b',
};

const ProfileItem = ({ icon: Icon, label, value }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem', background: 'white', borderRadius: 16, border: '1px solid rgba(200,147,58,0.1)' }}>
    <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(30,58,47,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Icon size={20} color={C.forest} />
    </div>
    <div>
      <p style={{ fontSize: '0.75rem', color: '#999', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.2rem' }}>{label}</p>
      <p style={{ fontSize: '1rem', color: C.ink, fontWeight: 700 }}>{value || 'Not provided'}</p>
    </div>
  </div>
);

const ProfilePage = () => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('userInfo');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ 
    name: '', email: '', mobile: '', address: '', locality: '', 
    pincode: '', zone: '', dob: '', gender: '', aadhaar: '' 
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    if (userInfo) {
      setUser(userInfo);
      setEditForm({ 
        name: userInfo.name || '', 
        email: userInfo.email || '',
        mobile: userInfo.mobile || '',
        address: userInfo.address || '',
        locality: userInfo.locality || '',
        pincode: userInfo.pincode || '',
        zone: userInfo.zone || '',
        dob: userInfo.dob || '',
        gender: userInfo.gender || '',
        aadhaar: userInfo.aadhaar || '',
      });
      // Fetch user's tax records
      fetch('http://127.0.0.1:5000/api/tax/myrecords', {
        headers: {
          'Authorization': `Bearer ${userInfo.token}`
        }
      })
      .then(res => res.json())
      .then(data => {
        setRecords(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
    }
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const response = await fetch('http://127.0.0.1:5000/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify(editForm),
      });
      const data = await response.json();
      if (response.ok) {
        const newUser = { ...user, ...data };
        localStorage.setItem('userInfo', JSON.stringify(newUser));
        setUser(newUser);
        setIsEditing(false);
        alert('Profile updated successfully!');
        window.location.reload(); // Refresh to update everything
      } else {
        alert(data.message || 'Update failed');
      }
    } catch (error) {
      alert('Connection error');
    } finally {
      setSaving(false);
    }
  };

  if (!user) return (
    <div style={{ padding: '10rem 2rem', textAlign: 'center' }}>
      <h2 style={{ color: C.forest }}>Please log in to view your profile</h2>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: C.paper, padding: '7rem 2rem 5rem' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        
        {/* Edit Modal */}
        {isEditing && (
          <div style={{ 
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
            background: 'rgba(30,58,47,0.4)', backdropFilter: 'blur(8px)',
            zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem'
          }}>
            <div style={{ background: 'white', borderRadius: 24, padding: '2.5rem', width: '100%', maxWidth: 450, boxShadow: '0 20px 50px rgba(0,0,0,0.2)' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', color: C.forest, marginBottom: '0.5rem' }}>Edit Profile</h2>
              <p style={{ color: '#666', fontSize: '0.85rem', marginBottom: '2rem' }}>Update your personal details below.</p>
              
              <form onSubmit={handleUpdateProfile}>
                <div style={{ marginBottom: '1.25rem' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.5rem', color: '#444' }}>Full Name</label>
                  <input 
                    type="text" value={editForm.name} 
                    onChange={e => setEditForm({...editForm, name: e.target.value})}
                    style={{ 
                      width: '100%', padding: '0.8rem 1rem', borderRadius: 12, outline: 'none',
                      border: '1.5px solid rgba(200,147,58,0.2)', background: C.paper, fontFamily: 'var(--font-body)'
                    }} 
                  />
                </div>
                <div style={{ marginBottom: '1.25rem' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.5rem', color: '#444' }}>Email Address</label>
                  <input 
                    type="email" value={editForm.email} 
                    onChange={e => setEditForm({...editForm, email: e.target.value})}
                    style={{ 
                      width: '100%', padding: '0.8rem 1rem', borderRadius: 12, outline: 'none',
                      border: '1.5px solid rgba(200,147,58,0.2)', background: C.paper, fontFamily: 'var(--font-body)'
                    }} 
                  />
                </div>
                <div style={{ marginBottom: '1.25rem' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.5rem', color: '#444' }}>Phone Number</label>
                  <input 
                    type="text" value={editForm.mobile} 
                    onChange={e => setEditForm({...editForm, mobile: e.target.value})}
                    style={{ 
                      width: '100%', padding: '0.8rem 1rem', borderRadius: 12, outline: 'none',
                      border: '1.5px solid rgba(200,147,58,0.2)', background: C.paper, fontFamily: 'var(--font-body)'
                    }} 
                  />
                </div>
                <div style={{ marginBottom: '1.25rem' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.5rem', color: '#444' }}>Address</label>
                  <textarea 
                    value={editForm.address} 
                    onChange={e => setEditForm({...editForm, address: e.target.value})}
                    style={{ 
                      width: '100%', padding: '0.8rem 1rem', borderRadius: 12, outline: 'none', minHeight: '80px',
                      border: '1.5px solid rgba(200,147,58,0.2)', background: C.paper, fontFamily: 'var(--font-body)', resize: 'vertical'
                    }} 
                  />
                </div>
                
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button type="button" onClick={() => setIsEditing(false)} style={{ 
                    flex: 1, padding: '0.9rem', borderRadius: 12, border: '1.5px solid #eee',
                    background: 'white', color: '#666', fontWeight: 700, cursor: 'pointer'
                  }}>
                    Cancel
                  </button>
                  <button type="submit" disabled={saving} style={{ 
                    flex: 1, padding: '0.9rem', borderRadius: 12, border: 'none',
                    background: `linear-gradient(135deg, ${C.forest}, ${C.forestMid})`,
                    color: 'white', fontWeight: 800, cursor: 'pointer', boxShadow: '0 5px 15px rgba(30,58,47,0.3)'
                  }}>
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Header / Cover */}
        <div style={{ 
          background: `linear-gradient(135deg, ${C.forest}, ${C.forestMid})`, 
          borderRadius: 24, padding: '3rem 2.5rem', marginBottom: '2rem',
          position: 'relative', overflow: 'hidden', color: 'white'
        }}>
          <div style={{ position: 'absolute', top: -50, right: -50, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', position: 'relative', zIndex: 1 }}>
            <div style={{ 
              width: 100, height: 100, borderRadius: 30, background: C.goldLight, 
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 10px 25px rgba(0,0,0,0.2)', border: '4px solid white'
            }}>
              <span style={{ fontSize: '2.5rem', fontWeight: 900, color: C.forest }}>
                {user.name?.[0].toUpperCase() || 'U'}
              </span>
            </div>
            <div>
              <h1 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '0.4rem', fontFamily: 'var(--font-display)' }}>
                {user.name}
              </h1>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Shield size={14} /> Citizen ID: {user._id.slice(-6).toUpperCase()}
                </span>
                <span style={{ 
                  background: 'rgba(200,147,58,0.2)', padding: '0.2rem 0.6rem', 
                  borderRadius: 6, fontSize: '0.7rem', fontWeight: 700,
                  color: C.goldLight, textTransform: 'uppercase'
                }}>
                  {user.role}
                </span>
              </div>
            </div>
            <button 
              onClick={() => setIsEditing(true)}
              style={{ 
              marginLeft: 'auto', padding: '0.75rem 1.25rem', borderRadius: 12,
              border: '1.5px solid rgba(255,255,255,0.3)', background: 'transparent',
              color: 'white', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.2s'
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <Edit2 size={16} /> Edit Profile
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem', alignItems: 'start' }}>
          
          {/* Left: Info & History */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <ProfileItem icon={Mail} label="Email Address" value={user.email} />
              <ProfileItem icon={Phone} label="Phone Number" value={user.mobile || 'Not set'} />
              <ProfileItem icon={MapPin} label="Address" value={`${user.address || ''} ${user.locality || ''} ${user.pincode || ''}`.trim() || 'Not set'} />
              <ProfileItem icon={Calendar} label="Date of Birth" value={user.dob || 'Not set'} />
              <ProfileItem icon={Shield} label="Aadhaar Number" value={user.aadhaar ? `XXXX XXXX ${user.aadhaar.slice(-4)}` : 'Not linked'} />
              <ProfileItem icon={User} label="Gender" value={user.gender || 'Not specified'} />
              <ProfileItem icon={Calendar} label="Member Since" value={user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) : 'April 2026'} />
            </div>

            <div style={{ background: 'white', borderRadius: 24, padding: '2rem', border: '1px solid rgba(200,147,58,0.1)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ color: C.forest, fontWeight: 800 }}>Recent Tax Filings</h3>
                <button style={{ background: 'none', border: 'none', color: C.gold, fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer' }}>
                  View All History
                </button>
              </div>

              {loading ? (
                <p style={{ textAlign: 'center', padding: '2rem', color: '#999' }}>Loading records...</p>
              ) : records.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {records.map(r => (
                    <div key={r._id} style={{ 
                      padding: '1rem 1.25rem', borderRadius: 16, border: '1.5px solid var(--paper)',
                      display: 'flex', alignItems: 'center', gap: '1rem', background: C.paper,
                      transition: 'all 0.2s'
                    }}
                      onMouseEnter={e => e.currentTarget.style.borderColor = C.goldLight}
                      onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--paper)'}
                    >
                      <div style={{ width: 40, height: 40, borderRadius: 10, background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <CreditCard size={18} color={C.sage} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: '0.85rem', fontWeight: 700, color: C.ink, margin: 0 }}>
                          {r.propertyDetails.propertyType} - {r.propertyDetails.address}
                        </p>
                        <p style={{ fontSize: '0.75rem', color: '#888', margin: 0 }}>
                          Filed on {new Date(r.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <p style={{ fontSize: '0.9rem', fontWeight: 800, color: C.forest, margin: 0 }}>
                          ₹{r.calculation.totalTax.toLocaleString('en-IN')}
                        </p>
                        <span style={{ 
                          fontSize: '0.65rem', fontWeight: 700, padding: '0.15rem 0.45rem', 
                          borderRadius: 4, background: r.status === 'Paid' ? '#e6f4ea' : '#fff4e5',
                          color: r.status === 'Paid' ? '#1e7e34' : '#b45309'
                        }}>
                          {r.status}
                        </span>
                      </div>
                      <ChevronRight size={16} color="#ccc" />
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '3rem', background: C.paper, borderRadius: 16 }}>
                  <p style={{ color: '#999', margin: 0 }}>No tax records found.</p>
                  <button style={{ marginTop: '1rem', color: C.forest, fontWeight: 700, border: 'none', background: 'none', cursor: 'pointer' }}>
                    Calculate Tax Now →
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ background: 'white', borderRadius: 24, padding: '1.75rem', border: '1px solid rgba(200,147,58,0.1)' }}>
              <h4 style={{ color: C.forest, fontWeight: 800, marginBottom: '1.25rem' }}>Account Security</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem', color: '#666' }}>2FA Authentication</span>
                  <span style={{ color: C.red, fontWeight: 700, fontSize: '0.75rem' }}>Disabled</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem', color: '#666' }}>Password Last Changed</span>
                  <span style={{ color: C.ink, fontWeight: 600, fontSize: '0.8rem' }}>3 months ago</span>
                </div>
                <button style={{ 
                  marginTop: '0.5rem', width: '100%', padding: '0.75rem', borderRadius: 10,
                  border: `1.5px solid rgba(30,58,47,0.1)`, background: 'white',
                  color: C.forest, fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer'
                }}>
                  Change Password
                </button>
              </div>
            </div>

            <div style={{ 
              background: `rgba(192,57,43,0.05)`, borderRadius: 24, padding: '1.5rem', 
              border: '1px solid rgba(192,57,43,0.1)', textAlign: 'center' 
            }}>
              <p style={{ fontSize: '0.82rem', color: '#666', marginBottom: '1rem' }}>
                Danger zone. This will permanently delete your account.
              </p>
              <button style={{ 
                color: C.red, fontWeight: 700, background: 'none', border: 'none', 
                fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', 
                gap: '0.4rem', justifyContent: 'center', width: '100%'
              }}>
                <LogOut size={16} /> Delete Account
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
