import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Phone, Mail, MapPin, ExternalLink } from 'lucide-react';

const Footer = () => {
  const navigate = useNavigate();

  const handleLinkClick = (path) => {
    navigate(path);
  };

  return (
    <footer style={{
      background: 'var(--forest)',
      color: 'rgba(245,232,204,0.8)',
      padding: '4rem 2rem 2rem',
      marginTop: '5rem',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2.5rem',
          paddingBottom: '3rem',
          borderBottom: '1px solid rgba(245,232,204,0.1)',
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <div style={{
                width: 36, height: 36, borderRadius: 9,
                background: 'rgba(200,147,58,0.2)',
                border: '1px solid rgba(200,147,58,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Building2 size={18} color="var(--gold-light)" />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--gold-light)' }}>PropTax</div>
                <div style={{ fontSize: '0.6rem', opacity: 0.6, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Municipal Corporation</div>
              </div>
            </div>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.7, opacity: 0.7 }}>
              Your trusted portal for seamless property tax management. Pay online, download receipts, and stay compliant.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: 'var(--gold-light)', fontWeight: 600, marginBottom: '1rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Quick Links</h4>
            {[
              { label: 'Home', path: '/' },
              { label: 'Search Property', path: '/search' },
              { label: 'Pay Tax', path: '/payment' },
              { label: 'Transaction History', path: '/history' },
              { label: 'Grievance', path: '/grievance' }
            ].map((item) => (
              <button key={item.label} onClick={() => handleLinkClick(item.path)} style={{
                display: 'block', background: 'none', border: 'none', cursor: 'pointer',
                color: 'rgba(245,232,204,0.65)', fontSize: '0.875rem', padding: '0.3rem 0',
                fontFamily: 'var(--font-body)', textAlign: 'left', transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.target.style.color = 'var(--gold-light)'}
                onMouseLeave={e => e.target.style.color = 'rgba(245,232,204,0.65)'}
              >
                → {item.label}
              </button>
            ))}
          </div>

          {/* Services */}
          <div>
            <h4 style={{ color: 'var(--gold-light)', fontWeight: 600, marginBottom: '1rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Services</h4>
            {['Self-Assessment', 'Name Transfer', 'Bifurcation/Merger', 'Exemption Application', 'Objection Filing'].map(s => (
              <div key={s} style={{ fontSize: '0.875rem', color: 'rgba(245,232,204,0.65)', padding: '0.3rem 0' }}>→ {s}</div>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: 'var(--gold-light)', fontWeight: 600, marginBottom: '1rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Contact Us</h4>
            {[
              { icon: MapPin, text: 'Municipal Corporation Office,\nCoimbatore – 641001' },
              { icon: Phone, text: '1800-123-4567 (Toll Free)' },
              { icon: Mail, text: 'propertytax@coimbatore.gov.in' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} style={{ display: 'flex', gap: '0.6rem', marginBottom: '0.75rem', alignItems: 'flex-start' }}>
                <Icon size={14} style={{ marginTop: 3, flexShrink: 0, color: 'var(--gold-light)' }} />
                <span style={{ fontSize: '0.85rem', color: 'rgba(245,232,204,0.65)', whiteSpace: 'pre-line' }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          paddingTop: '1.5rem', flexWrap: 'wrap', gap: '1rem',
        }}>
          <p style={{ fontSize: '0.8rem', opacity: 0.5 }}>
            © 2025 Municipal Corporation, Coimbatore. All rights reserved. | An initiative under Digital India.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Privacy Policy', 'Terms of Use', 'Accessibility'].map(t => (
              <span key={t} style={{ fontSize: '0.8rem', opacity: 0.5, cursor: 'pointer' }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;