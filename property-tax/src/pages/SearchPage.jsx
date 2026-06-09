import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, User, Building, AlertCircle, ChevronRight, Home, Briefcase } from 'lucide-react';
import { getPropertyByPID, formatCurrency } from '../data/mockData.js';
import Card, { StatusBadge, Spinner } from '../components/Card.jsx';

const InfoRow = ({ label, value, mono }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.7rem 0', borderBottom: '1px solid var(--cream)' }}>
    <span style={{ fontSize: '0.85rem', color: '#777' }}>{label}</span>
    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ink)', fontFamily: mono ? 'var(--font-mono)' : 'inherit' }}>{value}</span>
  </div>
);

const SearchPage = ({ onPropertyFound }) => {
  const [pid, setPid] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('q') || '';
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [samples, setSamples] = useState(['PTX-2024-001842', 'PTX-2024-009371', 'PTX-2024-003256']);
  const navigate = useNavigate();

  // On mount, if pid is in URL, trigger search
  useEffect(() => {
    if (pid) handleSearch(pid);
  }, []);

  useEffect(() => {
    const fetchSamples = async () => {
      try {
        const res = await fetch('http://127.0.0.1:5000/api/tax/samples');
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setSamples(data);
        }
      } catch (err) {
        console.error('Failed to fetch samples', err);
      }
    };
    fetchSamples();
  }, []);

  const handleSearch = async (searchPid) => {
    const query = searchPid || pid.trim();
    if (!query) { setError('Please enter a Property ID.'); return; }
    
    // Sync to URL
    const params = new URLSearchParams(window.location.search);
    params.set('q', query);
    window.history.replaceState({}, '', `${window.location.pathname}?${params}`);

    setLoading(true); setError(''); setResult(null);

    try {
      // 1. First check the Backend MongoDB for a real transaction/record
      const response = await fetch(`http://127.0.0.1:5000/api/tax/search/${query}`);
      if (response.ok) {
        const dbRecord = await response.json();
        setResult({
          _id: dbRecord._id, // Keep DB ID
          id: dbRecord.propertyDetails.propertyId || query,
          owner: dbRecord.propertyDetails.ownerName || dbRecord.user?.name || 'User',
          address: dbRecord.propertyDetails.address,
          locality: 'Municipal Area',
          city: 'Coimbatore',
          pincode: '641001',
          type: dbRecord.propertyDetails.propertyType,
          builtArea: `${dbRecord.propertyDetails.area} sq.ft`,
          plotArea: 'N/A',
          yearBuilt: dbRecord.propertyDetails.yearBuilt || 2020,
          usage: 'Residential',
          zone: 'Primary',
          taxYear: '2024–25',
          status: dbRecord.status.toUpperCase(), // 'PAID' or 'PENDING'
          taxBreakdown: {
            'Total Property Tax': dbRecord.calculation.totalTax
          },
          penalty: dbRecord.calculation.penalty || 0,
        });
        setLoading(false);
        return;
      }
    } catch (err) {
      console.error('DB Search failed', err);
    }

    // 2. Fallback to mock data if not in DB
    await new Promise(r => setTimeout(r, 600));
    const prop = getPropertyByPID(query);
    if (prop) { 
      setResult(prop); 
    }
    else setError('No property found for the given ID. Please verify and try again.');
    setLoading(false);
  };

  const totalDue = result ? Object.values(result.taxBreakdown).reduce((a, b) => a + b, 0) + result.penalty : 0;

  return (
    <div style={{ padding: '7rem 2rem 4rem', maxWidth: 900, margin: '0 auto' }}>
      <div className="animate-fade-up" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <p style={{ color: 'var(--sage)', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.6rem' }}>Property Lookup</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 2.8rem)', fontWeight: 800, color: 'var(--ink)' }}>Search Your Property</h1>
        <p style={{ color: '#666', marginTop: '0.75rem', fontSize: '0.95rem' }}>Enter your Property Identification Number to fetch details and dues</p>
      </div>

      {/* Search Box */}
      <Card style={{ padding: '2.5rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, position: 'relative', minWidth: 240 }}>
            <Search size={18} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--sage)' }} />
            <input
              value={pid}
              onChange={e => { setPid(e.target.value.toUpperCase()); setError(''); }}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              placeholder="Enter Property ID  (e.g. PTX-2024-001842)"
              style={{
                width: '100%', padding: '0.875rem 1rem 0.875rem 2.8rem',
                borderRadius: 10, border: '1.5px solid rgba(200,147,58,0.2)',
                fontFamily: 'var(--font-mono)', fontSize: '0.9rem', outline: 'none',
                background: 'var(--paper)', color: 'var(--ink)',
                transition: 'border 0.2s',
              }}
              onFocus={e => e.target.style.borderColor = 'var(--forest)'}
              onBlur={e => e.target.style.borderColor = 'rgba(200,147,58,0.2)'}
            />
          </div>
          <button onClick={() => handleSearch()} disabled={loading} style={{
            padding: '0.875rem 2rem', borderRadius: 10, border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
            background: 'linear-gradient(135deg, var(--forest), var(--forest-mid))',
            color: 'white', fontWeight: 700, fontSize: '0.9rem', fontFamily: 'var(--font-body)',
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            opacity: loading ? 0.7 : 1, transition: 'all 0.2s',
            boxShadow: '0 4px 14px rgba(30,58,47,0.25)',
          }}>
            {loading ? <Spinner /> : <><Search size={16} /> Search</>}
          </button>
        </div>

        {/* Sample PIDs */}
        <div style={{ marginTop: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.8rem', color: '#999' }}>Try sample IDs:</span>
          {samples.map(s => (
            <button key={s} onClick={() => { setPid(s); handleSearch(s); }} style={{
              padding: '0.3rem 0.8rem', borderRadius: 6, border: '1px solid rgba(200,147,58,0.25)',
              background: 'var(--gold-pale)', cursor: 'pointer',
              fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--forest)',
              fontWeight: 600, transition: 'all 0.15s',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(200,147,58,0.2)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--gold-pale)'}
            >
              {s}
            </button>
          ))}
        </div>

        {error && (
          <div style={{
            marginTop: '1rem', padding: '0.875rem 1rem', borderRadius: 10,
            background: 'var(--red-pale)', border: '1px solid rgba(192,57,43,0.2)',
            display: 'flex', alignItems: 'center', gap: '0.6rem',
          }}>
            <AlertCircle size={16} color="var(--red)" />
            <span style={{ fontSize: '0.875rem', color: 'var(--red)' }}>{error}</span>
          </div>
        )}
      </Card>

      {/* Results */}
      {result && (
        <div className="animate-fade-up">
          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, var(--forest) 0%, var(--forest-mid) 100%)',
            borderRadius: 'var(--radius-lg)', padding: '2rem',
            marginBottom: '1.5rem', color: 'white',
            display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem',
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--gold-light)' }}>{result.id}</span>
                <StatusBadge status={result.status} />
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.3rem' }}>{result.owner}</h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(245,232,204,0.7)', fontSize: '0.875rem' }}>
                <MapPin size={14} />
                <span>{result.address}, {result.locality}, {result.city} – {result.pincode}</span>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ color: 'rgba(245,232,204,0.6)', fontSize: '0.78rem', marginBottom: '0.25rem' }}>Total Amount Due</p>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 900, color: 'var(--gold-light)' }}>{formatCurrency(totalDue)}</p>
              <p style={{ color: 'rgba(245,232,204,0.55)', fontSize: '0.78rem' }}>Due by 31 Mar 2025</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            {/* Property Info */}
            <Card style={{ padding: '1.75rem' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '1rem', fontSize: '1rem', color: 'var(--forest)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Building size={16} /> Property Details
              </h3>
              <InfoRow label="Type" value={result.type} />
              <InfoRow label="Built Area" value={result.builtArea} />
              <InfoRow label="Plot Area" value={result.plotArea} />
              <InfoRow label="Year Built" value={result.yearBuilt} />
              <InfoRow label="Usage" value={result.usage} />
              <InfoRow label="Zone" value={`Zone ${result.zone}`} />
            </Card>

            {/* Tax Breakdown */}
            <Card style={{ padding: '1.75rem' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '1rem', fontSize: '1rem', color: 'var(--forest)' }}>
                Tax Breakdown — {result.taxYear}
              </h3>
              {Object.entries(result.taxBreakdown).map(([k, v]) => (
                <InfoRow key={k} label={k.replace(/([A-Z])/g, ' $1').trim()} value={formatCurrency(v)} />
              ))}
              {result.penalty > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.7rem 0', borderBottom: '1px solid var(--cream)' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--red)' }}>Late Penalty</span>
                  <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--red)' }}>{formatCurrency(result.penalty)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.9rem 0', marginTop: '0.25rem' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--ink)' }}>Total</span>
                <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--forest)', fontFamily: 'var(--font-display)' }}>{formatCurrency(totalDue)}</span>
              </div>

              {result.status !== 'PAID' && result.status !== 'SUCCESS' ? (
                <button onClick={() => { onPropertyFound(result); }} style={{
                  width: '100%', padding: '0.875rem', borderRadius: 10, border: 'none', cursor: 'pointer',
                  background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
                  color: 'var(--forest)', fontWeight: 800, fontSize: '0.95rem', fontFamily: 'var(--font-body)',
                  marginTop: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                  boxShadow: 'var(--shadow-gold)', transition: 'all 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'none'}
                >
                  Pay Now →
                </button>
              ) : (
                <div style={{ marginTop: '0.5rem', textAlign: 'center', padding: '0.875rem', borderRadius: 10, background: 'var(--forest-pale)', color: 'var(--forest)', fontWeight: 700, fontSize: '0.9rem', border: '1.5px solid rgba(30,58,47,0.1)' }}>
                  ✓ Tax Paid Successfully
                </div>
              )}
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchPage;