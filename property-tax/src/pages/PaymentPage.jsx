import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Smartphone, Building2, Shield, Lock, CheckCircle, ChevronRight, AlertCircle } from 'lucide-react';
import { formatCurrency } from '../data/mockData.js';
import Card, { Spinner } from '../components/Card.jsx';

const PaymentMethod = ({ id, label, icon: Icon, desc, selected, onSelect }) => (
  <button onClick={() => onSelect(id)} style={{
    width: '100%', padding: '1.1rem 1.25rem', borderRadius: 12, cursor: 'pointer',
    border: selected ? '2px solid var(--forest)' : '1.5px solid rgba(200,147,58,0.15)',
    background: selected ? 'rgba(30,58,47,0.05)' : 'white',
    display: 'flex', alignItems: 'center', gap: '1rem', textAlign: 'left',
    transition: 'all 0.2s', marginBottom: '0.75rem',
  }}>
    <div style={{
      width: 42, height: 42, borderRadius: 11, flexShrink: 0,
      background: selected ? 'rgba(30,58,47,0.1)' : 'var(--cream)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <Icon size={20} color={selected ? 'var(--forest)' : '#888'} />
    </div>
    <div style={{ flex: 1 }}>
      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: selected ? 'var(--forest)' : 'var(--ink)', marginBottom: '0.15rem' }}>{label}</div>
      <div style={{ fontSize: '0.78rem', color: '#999' }}>{desc}</div>
    </div>
    <div style={{
      width: 20, height: 20, borderRadius: '50%',
      border: selected ? '6px solid var(--forest)' : '1.5px solid #ccc',
      flexShrink: 0, transition: 'all 0.2s',
    }} />
  </button>
);

const InputField = ({ label, placeholder, value, onChange, type = 'text', icon: Icon }) => (
  <div style={{ marginBottom: '1rem' }}>
    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#555', marginBottom: '0.4rem' }}>{label}</label>
    <div style={{ position: 'relative' }}>
      {Icon && <Icon size={15} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--sage)' }} />}
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{
          width: '100%', padding: `0.75rem ${Icon ? '1rem 0.75rem 2.5rem' : '1rem'}`,
          borderRadius: 9, border: '1.5px solid rgba(200,147,58,0.18)',
          fontFamily: 'var(--font-body)', fontSize: '0.9rem', outline: 'none',
          background: 'var(--paper)', color: 'var(--ink)', transition: 'border 0.2s',
        }}
        onFocus={e => e.target.style.borderColor = 'var(--forest)'}
        onBlur={e => e.target.style.borderColor = 'rgba(200,147,58,0.18)'}
      />
    </div>
  </div>
);

const PaymentPage = ({ selectedProperty, onPaymentSuccess }) => {
  const [method, setMethod] = useState('upi');
  const [step, setStep] = useState(1); // 1=method, 2=confirm, 3=success
  const [processing, setProcessing] = useState(false);
  const [upiId, setUpiId] = useState('');
  const [cardNum, setCardNum] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [netBank, setNetBank] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const navigate = useNavigate();

  const prop = selectedProperty;
  const total = prop ? Object.values(prop.taxBreakdown).reduce((a, b) => a + b, 0) + prop.penalty : 15540;
  const propId = prop ? prop.id : 'PTX-2024-001842';
  const owner = prop ? prop.owner : 'Rajesh Kumar Sharma';

  const handleProceed = async () => {
    if (step === 1) { setStep(2); return; }
    
    // Check if user is logged in

    let userInfo = null;
    try {
      const stored = localStorage.getItem('userInfo');
      if (stored) userInfo = JSON.parse(stored);
    } catch (err) {
      console.error('Auth parse failed', err);
    }

    // No longer mandatory to login for payment, but we use userInfo if it exists

    try {
      // If we have a real property (created via Calculator), update its status
      if (prop && prop._id) {
        const response = await fetch(`http://127.0.0.1:5000/api/tax/${prop._id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            ...(userInfo ? { 'Authorization': `Bearer ${userInfo.token}` } : {})
          },
          body: JSON.stringify({ status: 'Paid' }),
        });
        if (!response.ok) {
          if (response.status === 401) throw new Error("401");
          throw new Error("Update failed");
        }
      } else {
        // Parse the area as a number (removing "sq.ft" and commas if present)
        const cleanArea = prop?.builtArea ? parseInt(prop.builtArea.toString().replace(/[^0-9]/g, '')) : 1200;

        // If it was a mock property (from Search), CREATE it in DB as 'Paid'
        const response = await fetch('http://127.0.0.1:5000/api/tax', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(userInfo ? { 'Authorization': `Bearer ${userInfo.token}` } : {})
          },
          body: JSON.stringify({
            propertyDetails: {
              ownerName: prop?.owner || (userInfo ? userInfo.name : 'Guest User'), 
              propertyType: prop?.type || 'Residential',
              area: cleanArea,
              address: prop?.address || 'Unknown Address',
              propertyId: propId,
            },
            calculation: {
              baseValue: total * 5, // Estimate
              totalTax: total,
              finalAmount: total
            },
            status: 'Paid' // Explicitly set to paid
          }),
        });
        if (!response.ok) {
          if (response.status === 401) throw new Error("401");
          throw new Error("Creation failed");
        }
      }

      const txnId = 'TXN-' + Date.now().toString().slice(-8);
      setTransactionId(txnId);
      setProcessing(false);
      setStep(3);
      if (onPaymentSuccess) onPaymentSuccess({ id: txnId, amount: total, method, pid: propId });
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment processing error: ' + error.message);
      setProcessing(false);
    }
  };

  const methods = [
    { id: 'upi', label: 'UPI Payment', icon: Smartphone, desc: 'GPay, PhonePe, Paytm, BHIM & more' },
    { id: 'card', label: 'Credit / Debit Card', icon: CreditCard, desc: 'Visa, Mastercard, RuPay' },
    { id: 'netbank', label: 'Net Banking', icon: Building2, desc: 'All major Indian banks supported' },
  ];

  if (step === 3) return (
    <div style={{ padding: '7rem 2rem 4rem', maxWidth: 540, margin: '0 auto', textAlign: 'center' }}>
      <div className="animate-fade-up" style={{
        background: 'linear-gradient(135deg, var(--forest) 0%, var(--forest-mid) 100%)',
        borderRadius: 24, padding: '3rem 2.5rem', color: 'white', position: 'relative', overflow: 'hidden',
        marginBottom: '1.5rem',
      }}>
        <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
        <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(200,147,58,0.2)', margin: '0 auto 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid rgba(200,147,58,0.4)' }}>
          <CheckCircle size={36} color="var(--gold-light)" />
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>Payment Successful!</h2>
        <p style={{ color: 'rgba(245,232,204,0.7)', marginBottom: '2rem' }}>Your property tax has been paid successfully.</p>

        <div style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 14, padding: '1.5rem', textAlign: 'left' }}>
          {[
            ['Transaction ID', transactionId],
            ['Property ID', propId],
            ['Owner', owner],
            ['Amount Paid', formatCurrency(total)],
            ['Payment Mode', methods.find(m => m.id === method)?.label],
            ['Date & Time', new Date().toLocaleString('en-IN')],
          ].map(([l, v]) => (
            <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <span style={{ color: 'rgba(245,232,204,0.55)', fontSize: '0.82rem' }}>{l}</span>
              <span style={{ color: 'var(--gold-pale)', fontSize: '0.85rem', fontWeight: 600, fontFamily: l === 'Transaction ID' || l === 'Property ID' ? 'var(--font-mono)' : 'inherit' }}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem' }}>
        <button onClick={() => navigate('/history')} style={{
          flex: 1, padding: '0.875rem', borderRadius: 10, border: '1.5px solid var(--forest)',
          background: 'white', color: 'var(--forest)', fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font-body)',
        }}>
          View History
        </button>
        <button style={{
          flex: 1, padding: '0.875rem', borderRadius: 10, border: 'none',
          background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
          color: 'var(--forest)', fontWeight: 800, cursor: 'pointer', fontFamily: 'var(--font-body)',
          boxShadow: 'var(--shadow-gold)',
        }}>
          Download Receipt
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ padding: '7rem 2rem 4rem', maxWidth: 900, margin: '0 auto' }}>
      <div className="animate-fade-up" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <p style={{ color: 'var(--sage)', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.6rem' }}>Secure Payment</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 800, color: 'var(--ink)' }}>Pay Property Tax</h1>
      </div>

      {/* Steps */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0', marginBottom: '2.5rem' }}>
        {[{ n: 1, l: 'Payment Method' }, { n: 2, l: 'Confirm' }].map((s, i) => (
          <React.Fragment key={s.n}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.85rem',
                background: step >= s.n ? 'var(--forest)' : 'var(--cream)', color: step >= s.n ? 'white' : '#aaa',
                border: step >= s.n ? '2px solid var(--forest)' : '2px solid #ddd',
                transition: 'all 0.3s',
              }}>{s.n}</div>
              <span style={{ fontSize: '0.82rem', fontWeight: step === s.n ? 700 : 400, color: step >= s.n ? 'var(--forest)' : '#aaa' }}>{s.l}</span>
            </div>
            {i === 0 && <div style={{ width: 60, height: 2, background: step >= 2 ? 'var(--forest)' : 'var(--cream)', margin: '0 0.75rem', transition: 'all 0.3s' }} />}
          </React.Fragment>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '1.5rem', alignItems: 'start' }}>
        {/* Left Panel */}
        <Card style={{ padding: '2rem' }}>
          {step === 1 && (
            <>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '1.25rem', color: 'var(--ink)' }}>Select Payment Method</h3>
              {methods.map(m => <PaymentMethod key={m.id} {...m} selected={method === m.id} onSelect={setMethod} />)}

              {/* Method-specific form */}
              <div style={{ marginTop: '1.5rem', padding: '1.5rem', borderRadius: 12, background: 'var(--paper)', border: '1px solid rgba(200,147,58,0.12)' }}>
                {method === 'upi' && (
                  <>
                    <h4 style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--forest)' }}>UPI Details</h4>
                    <InputField label="UPI ID" placeholder="yourname@upi" value={upiId} onChange={setUpiId} icon={Smartphone} />
                  </>
                )}
                {method === 'card' && (
                  <>
                    <h4 style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--forest)' }}>Card Details</h4>
                    <InputField label="Card Number" placeholder="1234 5678 9012 3456" value={cardNum} onChange={v => setCardNum(v.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19))} icon={CreditCard} />
                    <InputField label="Cardholder Name" placeholder="Name on card" value={cardName} onChange={setCardName} />
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <InputField label="Expiry (MM/YY)" placeholder="MM/YY" value={cardExp} onChange={setCardExp} />
                      <InputField label="CVV" placeholder="•••" value={cardCvv} onChange={setCardCvv} type="password" icon={Lock} />
                    </div>
                  </>
                )}
                {method === 'netbank' && (
                  <>
                    <h4 style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--forest)' }}>Select Bank</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                      {['SBI', 'HDFC', 'ICICI', 'Axis', 'Kotak', 'PNB'].map(b => (
                        <button key={b} onClick={() => setNetBank(b)} style={{
                          padding: '0.7rem', borderRadius: 9, border: netBank === b ? '2px solid var(--forest)' : '1.5px solid #e0e0e0',
                          background: netBank === b ? 'rgba(30,58,47,0.06)' : 'white', cursor: 'pointer',
                          fontWeight: 600, fontSize: '0.82rem', color: netBank === b ? 'var(--forest)' : '#555',
                          transition: 'all 0.15s',
                        }}>{b}</button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--ink)' }}>Confirm Payment</h3>
              <div style={{ background: 'var(--paper)', borderRadius: 12, padding: '1.5rem', marginBottom: '1.5rem', border: '1px solid rgba(200,147,58,0.12)' }}>
                {[
                  ['Property ID', propId],
                  ['Owner', owner],
                  ['Tax Year', prop?.taxYear || '2024–25'],
                  ['Payment Method', methods.find(m => m.id === method)?.label],
                  ['Amount', formatCurrency(total)],
                ].map(([l, v]) => (
                  <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid var(--cream)' }}>
                    <span style={{ fontSize: '0.85rem', color: '#777' }}>{l}</span>
                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ink)' }}>{v}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          <button onClick={handleProceed} disabled={processing} style={{
            width: '100%', marginTop: '1.5rem', padding: '1rem', borderRadius: 12, border: 'none', cursor: processing ? 'wait' : 'pointer',
            background: 'linear-gradient(135deg, var(--forest), var(--forest-mid))',
            color: 'white', fontWeight: 800, fontSize: '0.95rem', fontFamily: 'var(--font-body)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
            boxShadow: '0 6px 20px rgba(30,58,47,0.25)', opacity: processing ? 0.8 : 1,
          }}>
            {processing ? (<><Spinner />&nbsp;Processing...</>) : step === 1 ? <>Review & Confirm <ChevronRight size={18} /></> : <>Pay {formatCurrency(total)} <Lock size={16} /></>}
          </button>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', marginTop: '1rem' }}>
            <Shield size={13} color="var(--sage)" />
            <span style={{ fontSize: '0.78rem', color: '#aaa' }}>256-bit SSL encrypted · Powered by RazorPay</span>
          </div>
        </Card>

        {/* Summary */}
        <div>
          <Card style={{ padding: '1.75rem', marginBottom: '1rem' }}>
            <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '1.25rem', color: 'var(--forest)' }}>Payment Summary</h4>
            {prop && Object.entries(prop.taxBreakdown).map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', padding: '0.45rem 0', color: '#666' }}>
                <span>{k.replace(/([A-Z])/g, ' $1').trim()}</span>
                <span style={{ fontWeight: 600 }}>{formatCurrency(v)}</span>
              </div>
            ))}
            {prop?.penalty > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', padding: '0.45rem 0', color: 'var(--red)' }}>
                <span>Late Penalty</span>
                <span style={{ fontWeight: 700 }}>{formatCurrency(prop.penalty)}</span>
              </div>
            )}
            <div style={{ height: 1, background: 'var(--cream)', margin: '1rem 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 700 }}>Total</span>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.25rem', color: 'var(--forest)' }}>{formatCurrency(total)}</span>
            </div>
          </Card>

          <div style={{ padding: '1rem 1.25rem', borderRadius: 12, background: 'rgba(30,58,47,0.04)', border: '1px solid rgba(30,58,47,0.1)', fontSize: '0.8rem', color: '#666', lineHeight: 1.6 }}>
            <strong style={{ color: 'var(--forest)' }}>Note:</strong> Payments are processed instantly. Receipt will be sent to your registered email within 5 minutes.
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;