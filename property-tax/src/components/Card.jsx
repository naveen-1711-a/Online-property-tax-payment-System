import React from 'react';

const Card = ({ children, style = {}, hover = false, glass = false }) => {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      onMouseEnter={() => hover && setHovered(true)}
      onMouseLeave={() => hover && setHovered(false)}
      style={{
        background: glass ? 'rgba(255,255,255,0.7)' : 'white',
        backdropFilter: glass ? 'blur(12px)' : 'none',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid rgba(200,147,58,0.12)',
        boxShadow: hovered ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
        transform: hovered ? 'translateY(-3px)' : 'none',
        transition: 'all 0.3s ease',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const StatusBadge = ({ status }) => {
  const map = {
    PAID: { bg: '#e6f4ea', color: '#1a7a3c', label: 'Paid' },
    DUE: { bg: '#fff7e6', color: '#b45309', label: 'Due' },
    OVERDUE: { bg: '#fde8e8', color: 'var(--red)', label: 'Overdue' },
    Success: { bg: '#e6f4ea', color: '#1a7a3c', label: 'Success' },
    Pending: { bg: '#f0f3ff', color: '#3b5998', label: 'Pending' },
    Failed: { bg: '#fde8e8', color: 'var(--red)', label: 'Failed' },
  };
  const s = map[status] || map.DUE;
  return (
    <span style={{
      padding: '0.25rem 0.75rem', borderRadius: 20, fontSize: '0.75rem',
      fontWeight: 600, background: s.bg, color: s.color, letterSpacing: '0.03em',
    }}>
      {s.label}
    </span>
  );
};

export const Spinner = () => (
  <div style={{
    width: 32, height: 32, border: '3px solid var(--cream)',
    borderTop: '3px solid var(--forest)', borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  }} />
);

export default Card;