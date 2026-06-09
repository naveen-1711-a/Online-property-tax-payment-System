import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Building2, Menu, X, Bell, ChevronDown } from 'lucide-react';

const Navbar = ({ user, onLogout }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home', path: '/' },
    { id: 'search', label: 'Search Property', path: '/search' },
    { id: 'payment', label: 'Pay Tax', path: '/payment' },
    { id: 'history', label: 'History', path: '/history' },
    { id: 'grievance', label: 'Grievance', path: '/grievance' },
    { id: 'calculator', label: 'Tax Calculator', path: '/calculator' },
    { id: 'login', label: 'Login', path: '/login', hideIfAuth: true },
    { id: 'signup', label: 'Signup', path: '/signup', hideIfAuth: true },
  ];

  const filteredLinks = navLinks.filter(link => {
    if (link.hideIfAuth && user) return false;
    if (link.showIfAdmin && (!user || (user.role !== 'admin' && user.role !== 'Super Admin'))) return false;
    return true;
  });

  const activeStyle = {
    color: 'var(--forest)',
    background: 'rgba(30,58,47,0.08)',
  };

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: scrolled ? '0.75rem 2rem' : '1.25rem 2rem',
        background: scrolled ? 'rgba(247,244,239,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(200,147,58,0.15)' : 'none',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        transition: 'all 0.3s ease',
        boxShadow: scrolled ? 'var(--shadow-sm)' : 'none',
      }}>
        {/* Logo */}
        <div onClick={() => navigate('/')} style={{
          display: 'flex', alignItems: 'center', gap: '0.6rem',
          background: 'none', border: 'none', cursor: 'pointer',
        }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: 'linear-gradient(135deg, var(--forest) 0%, var(--forest-mid) 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(30,58,47,0.3)',
          }}>
            <Building2 size={20} color="#f5e8cc" />
          </div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--forest)', lineHeight: 1.1 }}>PropTax</div>
            <div style={{ fontSize: '0.6rem', color: 'var(--sage)', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500 }}>Municipal Portal</div>
          </div>
        </div>

        {/* Desktop Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }} className="desktop-nav">
          {filteredLinks.map(link => (
            <NavLink 
              key={link.id} 
              to={link.path} 
              style={({ isActive }) => ({
                textDecoration: 'none',
                padding: '0.5rem 1rem', borderRadius: 8, border: 'none', cursor: 'pointer',
                fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 500,
                color: isActive ? 'var(--forest)' : '#666',
                background: isActive ? 'rgba(30,58,47,0.08)' : 'transparent',
                transition: 'all 0.2s',
              })}
              onMouseEnter={e => { if (!e.target.classList.contains('active')) e.target.style.color = 'var(--forest)'; }}
              onMouseLeave={e => { if (!e.target.classList.contains('active')) e.target.style.color = '#666'; }}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {user ? (
             <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
               <div 
                 onClick={() => navigate('/profile')}
                 style={{ 
                   fontSize: '0.85rem', fontWeight: 600, color: 'var(--forest)', 
                   display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' 
                 }}
               >
                 Hi, {user.name?.split(' ')[0] || user.email?.split('@')[0]}
               </div>
               <button onClick={onLogout} style={{
                 padding: '0.4rem 0.75rem', borderRadius: 6, border: '1px solid var(--red)',
                 background: 'transparent', color: 'var(--red)', cursor: 'pointer',
                 fontSize: '0.75rem', fontWeight: 700, transition: 'all 0.2s'
               }}
                 onMouseEnter={e => { e.target.style.background = 'var(--red)'; e.target.style.color = 'white'; }}
                 onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = 'var(--red)'; }}
               >
                 Logout
               </button>
             </div>
          ) : null}
          <button style={{
            width: 36, height: 36, borderRadius: '50%', border: '1.5px solid var(--cream)',
            background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative',
          }}>
            <Bell size={16} color="var(--sage)" />
            <span style={{
              position: 'absolute', top: 6, right: 6, width: 7, height: 7,
              borderRadius: '50%', background: 'var(--gold)', border: '1.5px solid white',
            }} />
          </button>
          <button onClick={() => navigate('/search')} style={{
            padding: '0.5rem 1.25rem', borderRadius: 8,
            background: 'linear-gradient(135deg, var(--forest) 0%, var(--forest-mid) 100%)',
            color: 'white', border: 'none', cursor: 'pointer',
            fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 600,
            boxShadow: '0 3px 10px rgba(30,58,47,0.25)',
            transition: 'all 0.2s',
          }}
            onMouseEnter={e => e.target.style.transform = 'translateY(-1px)'}
            onMouseLeave={e => e.target.style.transform = 'translateY(0)'}
          >
            Pay Now
          </button>
          {/* Mobile Menu */}
          <button onClick={() => setMenuOpen(!menuOpen)} style={{
            display: 'none', width: 36, height: 36, borderRadius: 8, border: '1.5px solid var(--cream)',
            background: 'white', cursor: 'pointer', alignItems: 'center', justifyContent: 'center',
          }} className="mobile-menu-btn">
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div style={{
          position: 'fixed', top: 70, left: 0, right: 0, zIndex: 999,
          background: 'white', borderBottom: '1px solid var(--cream)',
          padding: '1rem', boxShadow: 'var(--shadow)',
        }}>
          {filteredLinks.map(link => (
            <NavLink 
              key={link.id} 
              to={link.path} 
              onClick={() => setMenuOpen(false)}
              style={({ isActive }) => ({
                display: 'block', width: '100%', padding: '0.75rem 1rem', textAlign: 'left',
                borderRadius: 8, border: 'none', cursor: 'pointer',
                fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 500,
                color: isActive ? 'var(--forest)' : 'var(--ink)',
                background: isActive ? 'rgba(30,58,47,0.06)' : 'transparent',
                marginBottom: '0.25rem',
                textDecoration: 'none',
              })}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
};

export default Navbar;