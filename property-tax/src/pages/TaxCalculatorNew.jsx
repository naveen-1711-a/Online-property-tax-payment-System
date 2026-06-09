import React, { useState, useMemo, useEffect } from 'react';
import { Calculator, Home, Building2, Factory, GraduationCap, ChevronDown, ChevronUp, RotateCcw, Zap, Droplets, BookOpen, Lightbulb, Trash2, Shield, Save, Check } from 'lucide-react';

// ─── Design tokens ────────────────────────────────────────────────────────────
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

// ─── 5 Tamil Nadu Districts ───────────────────────────────────────────────────
const DISTRICTS = [
  {
    id: 'chennai',
    label: 'Chennai',
    body: 'Greater Chennai Corporation',
    desc: 'Adyar · Anna Nagar · T. Nagar · Velachery',
    rateMonthly: 1.20,
  },
  {
    id: 'coimbatore',
    label: 'Coimbatore',
    body: 'Coimbatore City Municipal Corporation',
    desc: 'RS Puram · Gandhipuram · Peelamedu · Saibaba Colony',
    rateMonthly: 0.70,
  },
  {
    id: 'madurai',
    label: 'Madurai',
    body: 'Madurai City Municipal Corporation',
    desc: 'Anna Nagar · KK Nagar · Tallakulam · Goripalayam',
    rateMonthly: 0.65,
  },
  {
    id: 'trichy',
    label: 'Tiruchirappalli',
    body: 'Tiruchirappalli City Municipal Corporation',
    desc: 'Srirangam · Ariyamangalam · Thillai Nagar · Woraiyur',
    rateMonthly: 0.60,
  },
  {
    id: 'salem',
    label: 'Salem',
    body: 'Salem City Municipal Corporation',
    desc: 'Fairlands · Hasthampatti · Suramangalam · Kondalampatti',
    rateMonthly: 0.55,
  },
];

// ─── Property types ───────────────────────────────────────────────────────────
const PROPERTY_TYPES = [
  { id: 'res_self',      label: 'Residential',    sub: 'Self-occupied',        icon: Home,          multiplier: 1.0, color: C.forest },
  { id: 'res_let',       label: 'Residential',    sub: 'Let-out / Rented',     icon: Home,          multiplier: 1.5, color: C.sage },
  { id: 'commercial',    label: 'Commercial',     sub: 'Shop / Office / Mall', icon: Building2,     multiplier: 2.5, color: C.gold },
  { id: 'industrial',    label: 'Industrial',     sub: 'Factory / Warehouse',  icon: Factory,       multiplier: 1.8, color: '#b45309' },
  { id: 'institutional', label: 'Institutional',  sub: 'School / Hospital',    icon: GraduationCap, multiplier: 1.2, color: '#1e5799' },
];

// ─── Age bands ────────────────────────────────────────────────────────────────
const AGE_BANDS = [
  { label: 'Built after 2020 (< 5 yrs)',  factor: 1.00 },
  { label: '2015 – 2020 (5–10 yrs)',       factor: 0.95 },
  { label: '2005 – 2015 (10–20 yrs)',      factor: 0.90 },
  { label: '1995 – 2005 (20–30 yrs)',      factor: 0.85 },
  { label: 'Before 1995 (30+ yrs)',        factor: 0.80 },
];

// ─── Amenities ────────────────────────────────────────────────────────────────
const AMENITIES = [
  { id: 'lift',      label: 'Lift / Elevator',   rate:  0.05 },
  { id: 'pool',      label: 'Swimming Pool',      rate:  0.08 },
  { id: 'clubhouse', label: 'Clubhouse / Gym',    rate:  0.04 },
  { id: 'generator', label: 'Generator Backup',   rate:  0.02 },
  { id: 'solar',     label: 'Solar Panels',       rate: -0.02 },
];

// ─── Tax computation ──────────────────────────────────────────────────────────
function computeTax({ district, typeData, builtArea, ageFactor, amenityFactor, floors }) {
  if (!builtArea || builtArea <= 0) return null;

  const totalArea       = builtArea * Math.max(1, floors);
  const annualRentValue = totalArea * district.rateMonthly * 12 * typeData.multiplier * ageFactor * amenityFactor;

  const generalTax    = annualRentValue * 0.12;
  const libraryCess   = generalTax * 0.10;
  const educationTax  = generalTax * 0.05;
  const conservancy   = annualRentValue * 0.06;
  const waterSewerage = Math.min(totalArea * 2.4, 18000);
  const streetLight   = annualRentValue * 0.04;

  const total = generalTax + libraryCess + educationTax + conservancy + waterSewerage + streetLight;

  return {
    annualRentValue: Math.round(annualRentValue),
    generalTax:    Math.round(generalTax),
    libraryCess:   Math.round(libraryCess),
    educationTax:  Math.round(educationTax),
    conservancy:   Math.round(conservancy),
    waterSewerage: Math.round(waterSewerage),
    streetLight:   Math.round(streetLight),
    total:      Math.round(total),
    halfYearly: Math.round(total / 2),
    quarterly:  Math.round(total / 4),
    monthly:    Math.round(total / 12),
    effective:  ((total / annualRentValue) * 100).toFixed(1),
  };
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

const Label = ({ children, sub }) => (
  <div style={{ marginBottom: '0.5rem' }}>
    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#444', display: 'block' }}>{children}</span>
    {sub && <span style={{ fontSize: '0.75rem', color: '#999' }}>{sub}</span>}
  </div>
);

const Pill = ({ children, active, onClick }) => (
  <button onClick={onClick} style={{
    padding: '0.45rem 1rem', borderRadius: 20, cursor: 'pointer',
    background: active ? C.forest : 'white',
    color: active ? 'white' : '#666',
    fontWeight: active ? 700 : 400, fontSize: '0.82rem',
    border: active ? `2px solid ${C.forest}` : '1.5px solid #e0e0e0',
    fontFamily: 'inherit', transition: 'all 0.18s',
  }}>{children}</button>
);

const NumberInput = ({ label, sub, value, onChange, min = 0, max, placeholder }) => (
  <div>
    <Label sub={sub}>{label}</Label>
    <div style={{ position: 'relative' }}>
      <input
        type="number" value={value} onChange={e => onChange(Number(e.target.value))}
        min={min} max={max} placeholder={placeholder}
        style={{
          width: '100%', padding: '0.75rem 3.5rem 0.75rem 1rem', borderRadius: 10,
          border: `1.5px solid rgba(200,147,58,0.2)`, fontFamily: 'inherit',
          fontSize: '0.9rem', outline: 'none', background: C.paper, color: C.ink,
          boxSizing: 'border-box', transition: 'border 0.2s',
        }}
        onFocus={e => e.target.style.borderColor = C.forest}
        onBlur={e  => e.target.style.borderColor = 'rgba(200,147,58,0.2)'}
      />
      <span style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', fontSize: '0.75rem', color: C.sage, fontWeight: 600 }}>sq.ft</span>
    </div>
  </div>
);

const BreakdownRow = ({ icon: Icon, label, amount, color = '#555', highlight }) => (
  <div style={{
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '0.65rem 1rem', borderRadius: 8, marginBottom: '0.4rem',
    background: highlight ? `rgba(30,58,47,0.05)` : 'white',
    border: `1px solid ${highlight ? 'rgba(30,58,47,0.12)' : 'rgba(200,147,58,0.08)'}`,
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
      {Icon && <Icon size={14} color={color} />}
      <span style={{ fontSize: '0.84rem', color: highlight ? C.ink : '#555', fontWeight: highlight ? 700 : 400 }}>{label}</span>
    </div>
    <span style={{ fontSize: '0.9rem', fontWeight: highlight ? 800 : 600, color: highlight ? C.forest : color }}>{fmt(amount)}</span>
  </div>
);

const SummaryCard = ({ label, amount, note, highlight }) => (
  <div style={{
    padding: '1.25rem', borderRadius: 12, textAlign: 'center',
    background: highlight ? `linear-gradient(135deg, ${C.forest}, ${C.forestMid})` : 'white',
    border: `1px solid ${highlight ? 'transparent' : 'rgba(200,147,58,0.15)'}`,
    boxShadow: highlight ? `0 6px 20px rgba(30,58,47,0.2)` : '0 1px 4px rgba(0,0,0,0.04)',
  }}>
    <p style={{ fontSize: '0.75rem', color: highlight ? 'rgba(245,232,204,0.65)' : '#888', fontWeight: 600, marginBottom: '0.35rem', letterSpacing: '0.04em' }}>{label}</p>
    <p style={{ fontSize: '1.3rem', fontWeight: 800, color: highlight ? C.goldLight : C.forest, lineHeight: 1.1 }}>{amount}</p>
    {note && <p style={{ fontSize: '0.72rem', color: highlight ? 'rgba(245,232,204,0.5)' : '#aaa', marginTop: '0.3rem' }}>{note}</p>}
  </div>
);

// ─── Main Page ────────────────────────────────────────────────────────────────
const TaxCalculatorNew = () => {
  const [districts, setDistricts] = useState(DISTRICTS);
  const [types, setTypes]         = useState(PROPERTY_TYPES);
  const [amenitiesList, setAmenitiesList] = useState(AMENITIES);
  const [ageBands, setAgeBands]   = useState(AGE_BANDS);
  const [config, setConfig]       = useState({ lateFee: 2 });
  const [loadingConfig, setLoadingConfig] = useState(true);

  useEffect(() => {
    const fetchConfigs = async () => {
      try {
        const res = await fetch('http://127.0.0.1:5000/api/config/all_public');
        const data = await res.json();
        if (data.districts) setDistricts(data.districts);
        if (data.types)     setTypes(data.types);
        if (data.amenities) setAmenitiesList(data.amenities);
        if (data.ageBands)  setAgeBands(data.ageBands);
        if (data.settings)  setConfig(data.settings);
      } catch (err) {
        console.error('Failed to load calculator configs', err);
      } finally {
        setLoadingConfig(false);
      }
    };
    fetchConfigs();
  }, []);

  const [selDistrict, setSelDistrict] = useState('chennai');
  const [selType, setSelType]         = useState('res_self');
  const [builtArea, setBuiltArea]     = useState(1200);
  const [floors, setFloors]           = useState(1);
  const [ageIdx, setAgeIdx]           = useState(0);
  const [selAmenities, setSelAmenities] = useState([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showBreakdown, setShowBreakdown] = useState(true);

  const [user, setUser] = useState(null);
  const [saveLoading, setSaveLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      setUser(JSON.parse(userInfo));
    }
  }, []);

  const toggleAmenity = (id) =>
    setSelAmenities(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const finalResult = useMemo(() => {
    if (!builtArea || builtArea <= 0 || !districts.length || !types.length || !ageBands.length) return null;
    
    const district   = districts.find(d => d.id === selDistrict) || districts[0];
    const typeData   = types.find(t => t.id === selType) || types[0];
    const ageFactor  = ageBands[ageIdx]?.factor || 1;
    
    // Amenity factor
    const amenityRate = selAmenities.reduce((sum, a) => {
      const am = amenitiesList.find(x => x.id === a);
      return sum + (am && (am.active === undefined || am.active) ? am.rate : 0);
    }, 0);
    const amenityFactor = 1 + amenityRate;

    return computeTax({
       district,
       typeData,
       builtArea,
       ageFactor,
       amenityFactor,
       floors
    });
  }, [selDistrict, selType, builtArea, ageIdx, selAmenities, floors, districts, types, ageBands, amenitiesList]);

  const districtData = useMemo(() => districts.find(d => d.id === selDistrict) || districts[0], [selDistrict, districts]);
  const typeData     = useMemo(() => types.find(t => t.id === selType) || types[0], [selType, types]);

  const handleSave = async () => {
    if (!user || !finalResult) return;
    setSaveLoading(true);
    
    try {
      const response = await fetch('http://127.0.0.1:5000/api/tax', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({
          propertyDetails: {
            propertyType: typeData.label,
            area: builtArea,
            address: districtData.label,
            propertyId: 'CALC-' + Math.random().toString(36).substring(2, 10).toUpperCase(),
          },
          calculation: {
            baseValue: finalResult.annualRentValue,
            totalTax: finalResult.total,
            finalAmount: finalResult.total
          }
        }),
      });

      if (response.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      }
    } catch (error) {
      console.error('Save failed', error);
    } finally {
      setSaveLoading(false);
    }
  };

  const reset = () => {
    setSelDistrict('coimbatore'); setSelType('res_self'); setBuiltArea(1200);
    setAgeIdx(1); setSelAmenities([]); setFloors(1);
  };

  const breakdownItems = finalResult ? [
    { icon: Shield,        label: 'General Property Tax (12% of ARV)',  amount: finalResult.generalTax,    color: C.forest   },
    { icon: BookOpen,      label: 'Library Cess (10% of General Tax)',  amount: finalResult.libraryCess,   color: C.sage     },
    { icon: GraduationCap, label: 'Education Tax (5% of General Tax)',  amount: finalResult.educationTax,  color: '#1e5799'  },
  ] : [];

  if (loadingConfig) {
     return <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', background: C.paper, color: C.forest, fontWeight: 700 }}>Loading Smart Calculator...</div>;
  }

  return (
    <div style={{ padding: '7rem 1.5rem 5rem', maxWidth: 1060, margin: '0 auto', fontFamily: 'sans-serif' }}>

      {/* ── Header ── */}
      <div style={{ marginBottom: '2.5rem' }}>
        <p style={{ color: C.sage, fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.5rem' }}>
          Smart Tool · Tamil Nadu
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: 'clamp(1.9rem,4.5vw,2.7rem)', fontWeight: 900, color: C.ink, lineHeight: 1.1, margin: 0 }}>
              Property Tax Calculator
            </h1>
            <p style={{ color: '#666', marginTop: '0.5rem', fontSize: '0.95rem' }}>
              Estimate your annual tax for 5 major Tamil Nadu district corporations
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            {user && finalResult && (
              <button 
                onClick={handleSave} 
                disabled={saveLoading || saved}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.4rem',
                  padding: '0.55rem 1.1rem', borderRadius: 8,
                  border: 'none', 
                  background: saved ? C.sage : `linear-gradient(135deg, ${C.gold}, ${C.goldLight})`,
                  color: 'white', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(200,147,58,0.2)'
                }}
              >
                {saved ? <Check size={14} /> : saveLoading ? 'Saving...' : <Save size={14} />}
                {saved ? 'Saved!' : 'Save Calculation'}
              </button>
            )}
            <button onClick={reset} style={{
              display: 'flex', alignItems: 'center', gap: '0.4rem',
              padding: '0.55rem 1.1rem', borderRadius: 8,
              border: `1.5px solid rgba(30,58,47,0.2)`, background: 'white',
              color: C.forest, fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer',
            }}>
              <RotateCcw size={13} /> Reset
            </button>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '1.5rem', alignItems: 'start' }}>

        {/* ── Left: Inputs ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

          {/* District Selector */}
          <div style={{ background: 'white', borderRadius: 16, padding: '1.75rem', border: `1px solid rgba(200,147,58,0.15)`, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <Label sub="Select the corporation / district of your property">District</Label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '0.75rem' }}>
              {districts.map(d => (
                <button key={d.id} onClick={() => setSelDistrict(d.id)} style={{
                  padding: '1rem 1.1rem', borderRadius: 12, cursor: 'pointer', textAlign: 'left',
                  border: selDistrict === d.id ? `2px solid ${C.forest}` : `1.5px solid rgba(200,147,58,0.15)`,
                  background: selDistrict === d.id ? `rgba(30,58,47,0.06)` : 'white',
                  transition: 'all 0.18s',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.95rem', color: selDistrict === d.id ? C.forest : C.ink }}>
                      {d.label}
                    </span>
                    <span style={{
                      padding: '0.18rem 0.6rem', borderRadius: 20, fontSize: '0.72rem', fontWeight: 700,
                      background: selDistrict === d.id ? C.forest : 'rgba(200,147,58,0.12)',
                      color: selDistrict === d.id ? C.goldLight : C.gold,
                    }}>₹{d.rateMonthly}/sqft</span>
                  </div>
                  <p style={{ fontSize: '0.72rem', color: selDistrict === d.id ? C.sage : '#999', margin: 0, lineHeight: 1.4 }}>{d.body}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Property Type */}
          <div style={{ background: 'white', borderRadius: 16, padding: '1.75rem', border: `1px solid rgba(200,147,58,0.15)`, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <Label sub="Determines the tax multiplier applied to ARV">Property Type &amp; Usage</Label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '0.6rem', marginTop: '0.5rem' }}>
              {types.map(t => {
                const Icon = { res_self: Home, res_let: Home, commercial: Building2, industrial: Factory, institutional: GraduationCap }[t.id] || Building2;
                const active = selType === t.id;
                const col = active ? (t.color || C.forest) : '#aaa';
                return (
                  <button key={t.id} onClick={() => setSelType(t.id)} style={{
                    padding: '0.85rem 0.75rem', borderRadius: 12, cursor: 'pointer', textAlign: 'center',
                    border: active ? `2px solid ${col}` : `1.5px solid rgba(200,147,58,0.12)`,
                    background: active ? `${col}12` : 'white',
                    transition: 'all 0.18s',
                  }}>
                    <Icon size={20} color={col} style={{ marginBottom: '0.4rem' }} />
                    <div style={{ fontSize: '0.82rem', fontWeight: 700, color: active ? col : C.ink }}>{t.label}</div>
                    <div style={{ fontSize: '0.7rem', color: active ? col : '#aaa', marginTop: '0.1rem' }}>{t.sub}</div>
                    <div style={{
                      marginTop: '0.5rem', padding: '0.15rem 0.4rem', borderRadius: 6,
                      background: active ? `${col}22` : 'rgba(0,0,0,0.04)',
                      fontSize: '0.7rem', fontWeight: 700,
                      color: active ? col : '#aaa', display: 'inline-block',
                    }}>×{t.multiplier.toFixed(1)}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Area & Floors */}
          <div style={{ background: 'white', borderRadius: 16, padding: '1.75rem', border: `1px solid rgba(200,147,58,0.15)`, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <Label>Property Area</Label>
            <div style={{ marginTop: '0.5rem' }}>
              <NumberInput
                label="Built-up Area"
                sub="The constructed floor area"
                value={builtArea}
                onChange={setBuiltArea}
                min={100} max={50000}
                placeholder="e.g. 1200"
              />
            </div>
            <div style={{ marginTop: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#555' }}>Adjust Area</span>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: C.forest }}>{builtArea.toLocaleString('en-IN')} sq.ft</span>
              </div>
              <input
                type="range" min={100} max={10000} step={50} value={builtArea}
                onChange={e => setBuiltArea(Number(e.target.value))}
                style={{ width: '100%', accentColor: C.forest }}
              />
            </div>
            <div style={{ marginTop: '1.25rem' }}>
              <Label sub="Each floor's built-up area is counted separately">Number of Floors</Label>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.4rem' }}>
                {[1, 2, 3, 4, 5, 6].map(n => (
                  <Pill key={n} active={floors === n} onClick={() => setFloors(n)}>G+{n - 1}</Pill>
                ))}
              </div>
            </div>
          </div>

          {/* Advanced Options */}
          <div style={{ background: 'white', borderRadius: 16, overflow: 'hidden', border: `1px solid rgba(200,147,58,0.15)`, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <button onClick={() => setShowAdvanced(v => !v)} style={{
              width: '100%', padding: '1.25rem 1.75rem', border: 'none', background: 'none',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              cursor: 'pointer', fontFamily: 'inherit',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Zap size={15} color={C.gold} />
                <span style={{ fontWeight: 700, color: C.ink, fontSize: '0.9rem' }}>Advanced Options</span>
                <span style={{ fontSize: '0.75rem', color: '#aaa' }}>Age · Amenities</span>
              </div>
              {showAdvanced ? <ChevronUp size={16} color="#999" /> : <ChevronDown size={16} color="#999" />}
            </button>

            {showAdvanced && (
              <div style={{ padding: '0 1.75rem 1.75rem', borderTop: `1px solid rgba(200,147,58,0.1)` }}>
                <div style={{ marginTop: '1.25rem' }}>
                  <Label sub="Older buildings receive a depreciation discount">Building Age</Label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginTop: '0.5rem' }}>
                    {ageBands.map((b, i) => (
                      <button key={i} onClick={() => setAgeIdx(i)} style={{
                        padding: '0.65rem 1rem', borderRadius: 10, cursor: 'pointer',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        border: ageIdx === i ? `2px solid ${C.forest}` : `1.5px solid rgba(200,147,58,0.1)`,
                        background: ageIdx === i ? `rgba(30,58,47,0.05)` : 'white',
                        fontFamily: 'inherit', transition: 'all 0.15s',
                      }}>
                        <span style={{ fontSize: '0.85rem', color: ageIdx === i ? C.forest : '#555', fontWeight: ageIdx === i ? 600 : 400 }}>{b.label}</span>
                        <span style={{
                          fontSize: '0.78rem', fontWeight: 700, padding: '0.15rem 0.5rem', borderRadius: 6,
                          background: ageIdx === i ? C.forest : 'rgba(0,0,0,0.04)',
                          color: ageIdx === i ? C.goldLight : '#888',
                        }}>{(b.factor * 100).toFixed(0)}%</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ marginTop: '1.5rem' }}>
                  <Label sub="Amenities adjust the Annual Rental Value up or down">Special Amenities</Label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginTop: '0.5rem' }}>
                    {amenitiesList.map(a => {
                      const checked = selAmenities.includes(a.id);
                      return (
                        <label key={a.id} onClick={() => toggleAmenity(a.id)} style={{
                          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                          padding: '0.65rem 1rem', borderRadius: 10, cursor: 'pointer',
                          border: checked ? `2px solid ${C.forest}` : `1.5px solid rgba(200,147,58,0.1)`,
                          background: checked ? `rgba(30,58,47,0.05)` : 'white',
                          transition: 'all 0.15s',
                        }}>
                          <span style={{ fontSize: '0.85rem', color: checked ? C.forest : '#555', fontWeight: checked ? 600 : 400 }}>{a.label}</span>
                          <span style={{
                            fontSize: '0.78rem', fontWeight: 700, padding: '0.15rem 0.5rem', borderRadius: 6,
                            background: checked ? (a.rate > 0 ? C.forest : C.red) : 'rgba(0,0,0,0.04)',
                            color: checked ? (a.rate > 0 ? C.goldLight : 'white') : '#888',
                          }}>
                            {a.rate > 0 ? '+' : ''}{(a.rate * 100).toFixed(0)}%
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Right: Results ── */}
        <div style={{ position: 'sticky', top: 90, display: 'flex', flexDirection: 'column', gap: '1rem' }}>

          {/* Main result */}
          <div style={{
            background: `linear-gradient(135deg, ${C.forest} 0%, ${C.forestMid} 100%)`,
            borderRadius: 20, padding: '2rem',
            boxShadow: `0 16px 40px rgba(30,58,47,0.28)`,
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ position: 'absolute', top: -30, right: -30, width: 160, height: 160, borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
            <div style={{ position: 'absolute', bottom: -20, left: -20, width: 120, height: 120, borderRadius: '50%', background: `rgba(200,147,58,0.1)` }} />

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <Calculator size={16} color={C.goldLight} />
              <span style={{ fontSize: '0.78rem', color: 'rgba(245,232,204,0.65)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Estimated Annual Tax
              </span>
            </div>

            {finalResult ? (
              <>
                <p style={{ fontSize: '2.8rem', fontWeight: 900, color: C.goldLight, lineHeight: 1, marginBottom: '0.35rem' }}>
                  {fmt(finalResult.total)}
                </p>
                <p style={{ fontSize: '0.8rem', color: 'rgba(245,232,204,0.55)', marginBottom: '1.75rem' }}>
                  ARV: {fmt(finalResult.annualRentValue)} · Effective rate: {finalResult.effective}%
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
                  <SummaryCard label="HALF-YEARLY" amount={fmt(finalResult.halfYearly)} note="Due Apr & Oct" highlight />
                  <SummaryCard label="QUARTERLY"   amount={fmt(finalResult.quarterly)} />
                  <SummaryCard label="PER MONTH"   amount={fmt(finalResult.monthly)} />
                  <SummaryCard label="PER SQFT/YR" amount={fmt(finalResult.total / builtArea)} />
                </div>
              </>
            ) : (
              <p style={{ color: 'rgba(245,232,204,0.5)', fontSize: '0.9rem' }}>Enter built-up area to calculate.</p>
            )}
          </div>

          {/* Property snapshot */}
          <div style={{ background: 'white', borderRadius: 16, padding: '1.25rem', border: `1px solid rgba(200,147,58,0.15)`, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <p style={{ fontSize: '0.76rem', fontWeight: 700, color: '#999', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Your Property</p>
            {[
              ['District',    districtData?.label],
              ['Corporation', districtData?.body],
              ['Rate',        `₹${districtData?.rateMonthly}/sqft/month`],
              ['Type',        `${typeData?.label} (${typeData?.sub})`],
              ['Multiplier',  `×${typeData?.multiplier?.toFixed(1) || '1.0'}`],
              ['Built Area',  `${builtArea.toLocaleString('en-IN')} sq.ft`],
              ['Floors',      `G+${floors - 1} (${floors} floor${floors > 1 ? 's' : ''})`],
              ['Age Factor',  `${((ageBands[ageIdx]?.factor || 1) * 100).toFixed(0)}%`],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0', borderBottom: `1px solid rgba(200,147,58,0.08)` }}>
                <span style={{ fontSize: '0.8rem', color: '#888' }}>{k}</span>
                <span style={{ fontSize: '0.82rem', fontWeight: 600, color: C.ink }}>{v}</span>
              </div>
            ))}
          </div>

          {/* Tax Breakdown */}
          {finalResult && (
            <div style={{ background: 'white', borderRadius: 16, overflow: 'hidden', border: `1px solid rgba(200,147,58,0.15)`, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
              <button onClick={() => setShowBreakdown(v => !v)} style={{
                width: '100%', padding: '1rem 1.25rem', border: 'none', background: 'none',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                cursor: 'pointer', fontFamily: 'inherit',
              }}>
                <span style={{ fontWeight: 700, fontSize: '0.85rem', color: C.ink }}>Tax Breakdown</span>
                {showBreakdown ? <ChevronUp size={15} color="#999" /> : <ChevronDown size={15} color="#999" />}
              </button>
              {showBreakdown && (
                <div style={{ padding: '0 1rem 1rem' }}>
                  {breakdownItems.map(item => (
                    <BreakdownRow key={item.label} {...item} />
                  ))}
                  <BreakdownRow icon={Calculator} label="Total Annual Tax" amount={finalResult.total} color={C.forest} highlight />
                </div>
              )}
            </div>
          )}

          <div style={{
            padding: '0.85rem 1rem', borderRadius: 10,
            background: `rgba(30,58,47,0.04)`, border: `1px solid rgba(30,58,47,0.1)`,
            fontSize: '0.74rem', color: '#888', lineHeight: 1.6,
          }}>
            <strong style={{ color: C.forest }}>Note:</strong> Indicative estimate based on Tamil Nadu ULB rates. Actual tax may vary by ward and assessment year. Verify with your local municipal corporation.
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaxCalculatorNew;
