import React, { useState, useEffect } from 'react';
import { Download, Search, Receipt, Calendar, CreditCard, IndianRupee, Clock } from 'lucide-react';
import { formatCurrency, formatDate } from '../data/mockData.js';
import Card, { StatusBadge, Spinner } from '../components/Card.jsx';

const StatCard = ({ label, value, icon: Icon, color = 'var(--gold)' }) => (
  <Card style={{ padding: '1.5rem' }}>
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
      <div>
        <p style={{ fontSize: '0.8rem', color: '#888', marginBottom: '0.4rem', textTransform: 'uppercase', fontWeight: 700 }}>{label}</p>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 800, color }}>{value}</p>
      </div>
      <div style={{ width: 40, height: 40, borderRadius: 10, background: `${color}14`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon size={18} color={color} />
      </div>
    </div>
  </Card>
);

const HistoryPage = () => {
  const [search, setSearch] = useState('');
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      if (!userInfo) {
        setLoading(false);
        return;
      }
      try {
        const response = await fetch('http://127.0.0.1:5000/api/tax/myrecords', {
          headers: { 'Authorization': `Bearer ${userInfo.token}` }
        });
        const data = await response.json();
        if (response.ok) {
          const formatted = data.map(r => ({
            id: r._id.slice(-8).toUpperCase(),
            pid: r.propertyDetails?.propertyId || r._id.slice(-8).toUpperCase(),
            date: r.createdAt,
            amount: r.calculation?.totalTax || 0,
            method: 'Online',
            status: (r.status && r.status.toLowerCase() === 'paid') ? 'Success' : 'Pending'
          }));
          setRecords(formatted);
        }
      } catch (err) {
        console.error('History fetch failed', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const all = [...records];
  const filtered = all.filter(t =>
    t.id.toLowerCase().includes(search.toLowerCase()) ||
    t.pid.toLowerCase().includes(search.toLowerCase())
  );

  const totalPaid = all.filter(t => t.status === 'Success').reduce((s, t) => s + t.amount, 0);

  const handleExport = () => {
    if (filtered.length === 0) return;
    
    Promise.all([
      import('jspdf'),
      import('jspdf-autotable')
    ]).then(([ { default: jsPDF }, autoTableModule ]) => {
        const doc = new jsPDF();
        
        // jspdf-autotable usually adds itself to jsPDF as doc.autoTable
        // or provides a function.
        const autoTableFunc = autoTableModule.default || autoTableModule;

        doc.setFontSize(18);
        doc.setTextColor(30, 58, 47);
        doc.text("Property Tax - Transaction History", 14, 20);
        
        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 28);
        
        const tableColumn = ["TXN ID", "Property ID", "Date", "Amount", "Method", "Status"];
        const tableRows = filtered.map(t => [
          t.id,
          t.pid,
          new Date(t.date).toLocaleDateString(),
          `Rs. ${t.amount}`,
          t.method,
          t.status
        ]);

        autoTableFunc(doc, {
          head: [tableColumn],
          body: tableRows,
          startY: 35,
          theme: 'striped',
          headStyles: { fillColor: [30, 58, 47] },
        });

        doc.save(`tax_history_${Date.now()}.pdf`);
    });
  };

  return (
    <div style={{ padding: '8rem 2rem 4rem', maxWidth: 1000, margin: '0 auto' }}>
      <div style={{ marginBottom: '2.5rem', textAlign: 'center', position: 'relative' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 900, color: 'var(--ink)', marginBottom: '0.5rem' }}>Transaction History</h1>
        <p style={{ color: '#666', fontSize: '1.05rem' }}>All your property tax payment records in one place</p>
        <button 
          onClick={() => window.location.reload()} 
          style={{ position: 'absolute', right: 0, bottom: 0, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--forest)', fontWeight: 700, fontSize: '0.85rem' }}
        >
          ↻ Refresh History
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <StatCard label="Total Transactions" value={all.length} icon={Receipt} />
        <StatCard label="Total Amount Paid" value={formatCurrency(totalPaid)} icon={IndianRupee} color="var(--forest)" />
        <StatCard label="Last Payment" value={all.length > 0 ? formatDate(all[0].date) : '—'} icon={Clock} />
      </div>

      <Card padding={0}>
        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--cream)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1, maxWidth: 400 }}>
            <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search history..."
              style={{
                width: '100%', padding: '0.65rem 1rem 0.65rem 2.5rem', borderRadius: 10,
                border: '1.5px solid rgba(200,147,58,0.15)', background: 'var(--paper)',
                fontSize: '0.875rem', outline: 'none'
              }}
            />
          </div>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: '1.8fr 1.4fr 0.9fr 1fr 0.8fr 0.7fr',
          padding: '0.75rem 1.5rem', background: 'var(--paper)',
          borderBottom: '1px solid var(--cream)',
        }}>
          {['Transaction ID', 'Property ID', 'Date', 'Amount', 'Method', 'Status'].map(h => (
            <span key={h} style={{ fontSize: '0.75rem', fontWeight: 700, color: '#999', textTransform: 'uppercase' }}>{h}</span>
          ))}
        </div>

        {loading ? (
             <div style={{ padding: '4rem', textAlign: 'center' }}>
               <Spinner />
             </div>
        ) : filtered.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: '#aaa' }}>
            <p>No transactions found. If you recently paid, please click Refresh.</p>
          </div>
        ) : filtered.map((t) => (
          <div key={t.id} style={{
            display: 'grid', gridTemplateColumns: '1.8fr 1.4fr 0.9fr 1fr 0.8fr 0.7fr',
            padding: '1rem 1.5rem', borderBottom: '1px solid var(--cream)',
          }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', fontWeight: 600, color: 'var(--forest)' }}>{t.id}</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: '#555' }}>{t.pid}</span>
            <span style={{ fontSize: '0.85rem', color: '#666' }}>{formatDate(t.date)}</span>
            <span style={{ fontSize: '0.9rem', fontWeight: 700 }}>{formatCurrency(t.amount)}</span>
            <span style={{ fontSize: '0.82rem', color: '#666' }}>{t.method}</span>
            <StatusBadge status={t.status} />
          </div>
        ))}

        <div style={{ padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.82rem', color: '#aaa' }}>Showing {filtered.length} of {all.length} records</span>
          <button onClick={handleExport} style={{
            display: 'flex', alignItems: 'center', gap: '0.4rem',
            padding: '0.5rem 1rem', borderRadius: 8,
            border: '1.5px solid rgba(30,58,47,0.15)', background: 'white', cursor: 'pointer',
            fontSize: '0.82rem', fontWeight: 600, color: 'var(--forest)'
          }}>
            <Download size={14} /> Download PDF
          </button>
        </div>
      </Card>
    </div>
  );
};

export default HistoryPage;