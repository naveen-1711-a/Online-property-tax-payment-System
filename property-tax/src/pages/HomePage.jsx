import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, CreditCard, Download, Shield, Clock, Headphones, ArrowRight, CheckCircle, Building } from 'lucide-react';

const StatBox = ({ number, label }) => (
  <div style={{ textAlign: 'center' }}>
    <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 800, color: 'var(--gold-light)', lineHeight: 1 }}>{number}</div>
    <div style={{ fontSize: '0.8rem', color: 'rgba(245,232,204,0.65)', marginTop: '0.3rem', letterSpacing: '0.03em' }}>{label}</div>
  </div>
);

const FeatureCard = ({ icon: Icon, title, desc, delay }) => (
  <div className={`animate-fade-up-delay-${delay}`} style={{
    padding: '2rem', borderRadius: 'var(--radius-lg)', background: 'white',
    border: '1px solid rgba(200,147,58,0.1)', boxShadow: 'var(--shadow-sm)',
    transition: 'all 0.3s ease', cursor: 'default',
  }}
    onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = 'rgba(200,147,58,0.3)'; }}
    onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = 'rgba(200,147,58,0.1)'; }}
  >
    <div style={{
      width: 52, height: 52, borderRadius: 14,
      background: 'linear-gradient(135deg, rgba(30,58,47,0.08), rgba(30,58,47,0.04))',
      display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.2rem',
    }}>
      <Icon size={24} color="var(--forest)" />
    </div>
    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--ink)' }}>{title}</h3>
    <p style={{ fontSize: '0.875rem', color: '#666', lineHeight: 1.6 }}>{desc}</p>
  </div>
);

const StepCard = ({ num, title, desc }) => (
  <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
    <div style={{
      width: 44, height: 44, borderRadius: 12, flexShrink: 0,
      background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem', color: 'white',
      boxShadow: 'var(--shadow-gold)',
    }}>{num}</div>
    <div>
      <h4 style={{ fontWeight: 700, marginBottom: '0.25rem', color: 'var(--ink)' }}>{title}</h4>
      <p style={{ fontSize: '0.875rem', color: '#666', lineHeight: 1.6 }}>{desc}</p>
    </div>
  </div>
);

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero */}
      <section style={{
        minHeight: '92vh', display: 'flex', alignItems: 'center',
        padding: '8rem 2rem 5rem',
        background: `
          radial-gradient(ellipse 70% 60% at 70% 40%, rgba(30,58,47,0.07) 0%, transparent 60%),
          radial-gradient(ellipse 50% 40% at 15% 80%, rgba(200,147,58,0.06) 0%, transparent 50%),
          var(--paper)
        `,
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Decorative circles */}
        <div style={{
          position: 'absolute', top: '12%', right: '5%', width: 380, height: 380,
          borderRadius: '50%', border: '1.5px solid rgba(200,147,58,0.1)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', top: '18%', right: '10%', width: 220, height: 220,
          borderRadius: '50%', border: '1.5px solid rgba(30,58,47,0.08)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: 1100, margin: '0 auto', width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          {/* Left */}
          <div>
            <div className="animate-fade-up" style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.4rem 1rem', borderRadius: 20,
              background: 'rgba(30,58,47,0.07)', border: '1px solid rgba(30,58,47,0.12)',
              marginBottom: '1.5rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--forest)',
              letterSpacing: '0.04em', textTransform: 'uppercase',
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--sage)' }} />
              Coimbatore Municipal Corporation
            </div>

            <h1 className="animate-fade-up-delay-1" style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(2.4rem, 5vw, 3.5rem)',
              fontWeight: 900, lineHeight: 1.1, color: 'var(--ink)', marginBottom: '1.5rem',
            }}>
              Property Tax <br />
              <span style={{ color: 'var(--forest)' }}>Made</span>{' '}
              <span style={{
                background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>Effortless.</span>
            </h1>

            <p className="animate-fade-up-delay-2" style={{
              fontSize: '1.05rem', color: '#555', lineHeight: 1.7, marginBottom: '2.5rem', maxWidth: 440,
            }}>
              Search your property, calculate dues, and pay taxes securely — all in one place. No queues, no paperwork.
            </p>

            <div className="animate-fade-up-delay-3" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button onClick={() => navigate('/search')} style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.875rem 2rem', borderRadius: 12, border: 'none', cursor: 'pointer',
                background: 'linear-gradient(135deg, var(--forest) 0%, var(--forest-mid) 100%)',
                color: 'white', fontFamily: 'var(--font-body)', fontSize: '0.95rem', fontWeight: 600,
                boxShadow: '0 6px 20px rgba(30,58,47,0.3)',
                transition: 'all 0.25s',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 28px rgba(30,58,47,0.35)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(30,58,47,0.3)'; }}
              >
                <Search size={18} /> Search Property
              </button>
              <button onClick={() => navigate('/history')} style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.875rem 1.75rem', borderRadius: 12,
                border: '1.5px solid rgba(30,58,47,0.2)', background: 'white', cursor: 'pointer',
                fontFamily: 'var(--font-body)', fontSize: '0.95rem', fontWeight: 600, color: 'var(--ink)',
                transition: 'all 0.25s',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--forest)'; e.currentTarget.style.color = 'var(--forest)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(30,58,47,0.2)'; e.currentTarget.style.color = 'var(--ink)'; }}
              >
                View History <ArrowRight size={16} />
              </button>
            </div>

            <div className="animate-fade-up-delay-4" style={{ display: 'flex', gap: '1.5rem', marginTop: '2.5rem', flexWrap: 'wrap' }}>
              {[{ v: 'SSL', l: 'Secured' }, { v: '24/7', l: 'Available' }, { v: '2 min', l: 'To Pay' }].map(({ v, l }) => (
                <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CheckCircle size={15} color="var(--sage)" />
                  <span style={{ fontSize: '0.85rem', color: '#555' }}><strong>{v}</strong> {l}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — visual card */}
          <div className="animate-fade-up-delay-2" style={{ position: 'relative' }}>
            <div style={{
              background: 'linear-gradient(135deg, var(--forest) 0%, var(--forest-mid) 60%, #3d7054 100%)',
              borderRadius: 24, padding: '2.5rem', boxShadow: '0 24px 64px rgba(30,58,47,0.3)',
              position: 'relative', overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute', top: -40, right: -40, width: 200, height: 200,
                borderRadius: '50%', background: 'rgba(255,255,255,0.04)',
              }} />
              <div style={{
                position: 'absolute', bottom: -30, left: -30, width: 150, height: 150,
                borderRadius: '50%', background: 'rgba(200,147,58,0.1)',
              }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                <div>
                  <p style={{ color: 'rgba(245,232,204,0.6)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Property ID</p>
                  <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--gold-light)', fontWeight: 600, fontSize: '0.95rem' }}>PTX-2024-001842</p>
                </div>
                <div style={{ padding: '0.4rem 0.9rem', borderRadius: 20, background: 'rgba(255,165,0,0.15)', border: '1px solid rgba(255,165,0,0.3)' }}>
                  <span style={{ color: '#ffb347', fontSize: '0.75rem', fontWeight: 700 }}>DUE</span>
                </div>
              </div>

              <div style={{ marginBottom: '1.75rem' }}>
                <p style={{ color: 'rgba(245,232,204,0.6)', fontSize: '0.75rem', marginBottom: '0.25rem' }}>Owner</p>
                <p style={{ color: 'var(--gold-pale)', fontWeight: 600, fontSize: '1rem' }}>Rajesh Kumar Sharma</p>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 14, padding: '1.25rem', marginBottom: '1.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span style={{ color: 'rgba(245,232,204,0.6)', fontSize: '0.8rem' }}>Annual Tax</span>
                  <span style={{ color: 'var(--gold-pale)', fontWeight: 600 }}>₹15,540</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span style={{ color: 'rgba(245,232,204,0.6)', fontSize: '0.8rem' }}>Penalty</span>
                  <span style={{ color: '#ff6b6b', fontWeight: 600 }}>₹0</span>
                </div>
                <div style={{ height: 1, background: 'rgba(255,255,255,0.1)', margin: '0.75rem 0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--gold-pale)', fontWeight: 700, fontSize: '0.9rem' }}>Total Due</span>
                  <span style={{ color: 'var(--gold-light)', fontWeight: 800, fontSize: '1.1rem', fontFamily: 'var(--font-display)' }}>₹15,540</span>
                </div>
              </div>

              <button onClick={() => navigate('/payment')} style={{
                width: '100%', padding: '0.9rem', borderRadius: 12, border: 'none', cursor: 'pointer',
                background: 'linear-gradient(135deg, var(--gold) 0%, var(--gold-light) 100%)',
                color: 'var(--forest)', fontWeight: 800, fontSize: '0.95rem', fontFamily: 'var(--font-body)',
                boxShadow: '0 6px 20px rgba(200,147,58,0.35)',
                transition: 'all 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'none'}
              >
                Pay Now →
              </button>
            </div>

            {/* Floating badge */}
            <div style={{
              position: 'absolute', bottom: -18, left: -18, padding: '0.75rem 1.25rem',
              background: 'white', borderRadius: 14, boxShadow: 'var(--shadow)',
              border: '1px solid rgba(200,147,58,0.15)',
              display: 'flex', alignItems: 'center', gap: '0.6rem',
            }}>
              <Shield size={18} color="var(--sage)" />
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--forest)' }}>Bank-grade Security</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section style={{
        background: 'linear-gradient(135deg, var(--forest) 0%, var(--forest-mid) 100%)',
        padding: '3rem 2rem',
      }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '2rem', textAlign: 'center' }}>
          {[
            { n: '4.8L+', l: 'Properties Registered' },
            { n: '₹320Cr', l: 'Collected This Year' },
            { n: '99.8%', l: 'Uptime Guarantee' },
            { n: '<2 min', l: 'Average Payment Time' },
          ].map(s => <StatBox key={s.l} number={s.n} label={s.l} />)}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '6rem 2rem', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <p style={{ color: 'var(--sage)', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.75rem' }}>Why Choose Us</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 800, color: 'var(--ink)' }}>
            Everything you need, <br /><span style={{ color: 'var(--forest)' }}>all in one portal.</span>
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
          {[
            { icon: Search, title: 'Instant Property Lookup', desc: 'Find your property in seconds using PID, owner name, or address.', delay: 1 },
            { icon: CreditCard, title: 'Multiple Payment Modes', desc: 'UPI, Net Banking, Credit/Debit Cards, and more — fast and secure.', delay: 2 },
            { icon: Download, title: 'Instant Receipts', desc: 'Download payment receipts instantly for your records and compliance.', delay: 3 },
            { icon: Clock, title: 'Pay Anytime, Anywhere', desc: 'The portal is available 24×7, so you never miss a deadline.', delay: 4 },
            { icon: Shield, title: 'Fully Secure', desc: '256-bit SSL encryption for every transaction.', delay: 1 },
            { icon: Headphones, title: 'Dedicated Support', desc: 'Reach our helpdesk via phone, email, or chat on all business days.', delay: 2 },
          ].map(f => <FeatureCard key={f.title} {...f} />)}
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: '5rem 2rem', background: 'var(--cream)' }}>
        <div style={{ maxWidth: 820, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <p style={{ color: 'var(--sage)', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.75rem' }}>Simple Process</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: 800, color: 'var(--ink)' }}>Pay in 4 easy steps</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem' }}>
            {[
              { num: '1', title: 'Search Your Property', desc: 'Enter your Property ID or search by owner name to find your property details.' },
              { num: '2', title: 'Review Tax Details', desc: 'Check the breakdown of your property tax, dues, penalties if any.' },
              { num: '3', title: 'Choose Payment Method', desc: 'Select UPI, net banking, or card — all with secure 2FA verification.' },
              { num: '4', title: 'Download Receipt', desc: 'Get your payment receipt instantly via email or download it as PDF.' },
            ].map(s => <StepCard key={s.num} {...s} />)}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <button onClick={() => navigate('/search')} style={{
              padding: '0.9rem 2.5rem', borderRadius: 12, border: 'none', cursor: 'pointer',
              background: 'linear-gradient(135deg, var(--forest) 0%, var(--forest-mid) 100%)',
              color: 'white', fontFamily: 'var(--font-body)', fontSize: '0.95rem', fontWeight: 600,
              boxShadow: '0 6px 20px rgba(30,58,47,0.25)', transition: 'all 0.25s',
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'none'}
            >
              Get Started Now →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
