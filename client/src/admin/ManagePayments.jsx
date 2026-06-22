import { useState, useEffect } from 'react';
import axios from 'axios';
import { CreditCard, Filter, Search, Download, Zap, RefreshCw, IndianRupee, ShieldAlert } from 'lucide-react';

export default function ManagePayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const fetchPayments = async () => {
    try {
      const res = await axios.get('/api/payments/all', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setPayments(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          payment.razorpayOrderId?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || payment.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const exportToCSV = () => {
    const headers = ['Order ID', 'Payment ID', 'Athlete Name', 'Email', 'Amount', 'Currency', 'Status', 'Date'];
    const rows = filteredPayments.map(p => [
      p.razorpayOrderId,
      p.razorpayPaymentId || 'N/A',
      p.user?.name || 'Unknown',
      p.user?.email || 'Unknown',
      p.amount,
      p.currency,
      p.status,
      new Date(p.createdAt).toLocaleDateString()
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(e => e.map(item => `"${item}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `payments_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] bg-game-dark flex flex-col justify-center items-center text-white relative overflow-hidden font-game">
        <div className="absolute inset-0 cyber-grid opacity-10" />
        <div className="relative z-10 flex flex-col items-center">
          <Zap className="w-10 h-10 text-game-cyan animate-bounce mb-4" />
          <h2 className="text-sm font-black tracking-[0.25em] text-game-cyan uppercase">
            SYNCING TRANSACTION LEDGER...
          </h2>
        </div>
      </div>
    );
  }

  const totalRevenue = payments.filter(p => p.status === 'paid').reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="min-h-screen bg-game-dark text-white font-game p-6 relative overflow-hidden select-none">
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />

      {/* Header telemetry node */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 relative z-10">
        <div>
          <div className="relative inline-flex items-center gap-2 mb-3 bg-slate-900 border border-game-cyan/35 px-4 py-1.5 rounded-lg clip-slanted shadow-[0_0_15px_rgba(0,240,255,0.15)]">
            <CreditCard className="w-4 h-4 text-game-cyan animate-pulse" />
            <span className="text-[9px] font-black tracking-widest text-game-cyan uppercase">
              FINANCIAL TELEMETRY // TRANSACTION DECK
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black italic tracking-tighter uppercase leading-none">
            PAYMENT
            <span className="block text-transparent bg-gradient-to-r from-game-cyan via-white to-game-volt bg-clip-text drop-shadow-[0_0_20px_rgba(0,240,255,0.2)] mt-1">
              LEDGER AUDIT
            </span>
          </h1>
        </div>

        {/* Glowing Total Revenue Card */}
        <div className="bg-game-card/90 border border-slate-800 rounded-3xl px-6 py-4 flex items-center gap-4 relative overflow-hidden shadow-2xl scanlines group hover:border-game-volt transition-all duration-300">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-volt to-transparent" />
          <div className="bg-game-volt/10 border border-game-volt/20 p-3 rounded-xl text-game-volt animate-pulse">
            <IndianRupee className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest leading-none">TOTAL REVENUE</p>
            <p className="text-xl font-black font-mono text-game-volt mt-1 leading-none">₹{totalRevenue}</p>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 relative z-10">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
          <input 
            type="text" 
            placeholder="FILTER LEDGER BY ATHLETE NAME OR ORDER ID..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="
              w-full pl-11 pr-4 py-3 bg-game-card/80 border border-slate-800 rounded-xl text-white 
              placeholder-slate-600 focus:outline-none focus:border-game-cyan focus:shadow-[0_0_15px_rgba(0,240,255,0.1)] 
              transition-all text-xs font-semibold uppercase tracking-wider
            "
          />
        </div>
        
        <div className="flex items-center gap-2 bg-game-card/80 border border-slate-800 px-4 py-3 rounded-xl">
          <Filter className="text-slate-500 w-4 h-4" />
          <select 
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
            className="bg-transparent outline-none text-xs font-black uppercase tracking-wider text-slate-300 cursor-pointer"
          >
            <option value="All" className="bg-game-dark text-white">All Statuses</option>
            <option value="paid" className="bg-game-dark text-white">Paid</option>
            <option value="pending" className="bg-game-dark text-white">Pending</option>
            <option value="failed" className="bg-game-dark text-white">Failed</option>
          </select>
        </div>

        <button 
          onClick={exportToCSV} 
          className="
            bg-game-card/90 border border-slate-800 px-5 py-3 rounded-xl text-slate-300 hover:text-black 
            hover:bg-gradient-to-r hover:from-game-cyan hover:to-game-volt hover:border-transparent 
            transition-all duration-300 flex items-center gap-2 text-xs font-black uppercase tracking-wider cursor-pointer shadow-lg
          "
        >
          <Download size={14} /> Export CSV Ledger
        </button>
      </div>

      {/* Payments Table HUD */}
      <div className="bg-game-card/90 border border-slate-800 rounded-[2rem] overflow-hidden shadow-2xl relative z-10 scanlines">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-cyan to-transparent" />

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse select-none">
            <thead className="bg-slate-950/60 border-b border-slate-900">
              <tr>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Transaction Details</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Athlete Account</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Buy-In Amount</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">License Status</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Telemetry Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/60 font-semibold text-xs uppercase tracking-wider">
              {filteredPayments.map((payment) => (
                <tr key={payment._id} className="hover:bg-slate-900/40 transition duration-300">
                  <td className="px-8 py-5">
                    <p className="font-black text-white text-sm">{payment.razorpayOrderId}</p>
                    <p className="text-[9px] text-game-cyan font-bold tracking-widest uppercase mt-0.5">{payment.razorpayPaymentId || 'N/A'}</p>
                  </td>
                  <td className="px-8 py-5">
                    <p className="text-white font-black">{payment.user?.name || 'Unknown Athlete'}</p>
                    <p className="text-[10px] text-slate-500 font-bold mt-0.5 tracking-wider">{payment.user?.email}</p>
                  </td>
                  <td className="px-8 py-5 text-white font-black font-mono">
                    <div className="flex items-center text-game-volt">
                      <IndianRupee size={12} />
                      <span>{payment.amount}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`px-2.5 py-0.5 rounded border text-[8px] font-black uppercase tracking-widest ${
                      payment.status === 'paid' ? 'bg-game-volt/5 border-game-volt/20 text-game-volt' : 
                      payment.status === 'failed' ? 'bg-game-crimson/5 border-game-crimson/20 text-game-crimson animate-pulse' : 
                      'bg-game-cyan/5 border-game-cyan/20 text-game-cyan'
                    }`}>
                      {payment.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-slate-400">
                    <p className="text-slate-300">{new Date(payment.createdAt).toLocaleDateString()}</p>
                    <p className="text-[9px] text-slate-500 font-bold mt-0.5 tracking-wider">{new Date(payment.createdAt).toLocaleTimeString()}</p>
                  </td>
                </tr>
              ))}
              {filteredPayments.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-8 py-12 text-center text-slate-500 relative">
                    <ShieldAlert className="w-10 h-10 text-slate-800 mx-auto mb-3 animate-bounce" />
                    <span className="text-sm font-black tracking-widest uppercase">NO PAYMENTS REGISTERED IN TELEMETRY</span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
