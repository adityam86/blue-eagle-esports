import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Users, Trophy, Clock, CheckCircle, RefreshCw, Zap, Shield, Flame } from 'lucide-react';

export default function DashboardHome() {
  const [athletes, setAthletes] = useState([]);
  const [stats, setStats] = useState({
    totalAthletes: 0,
    totalCompetitions: 0,
    pendingDocuments: 0,
    upcomingEvents: 0
  });
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    let fetchedAthletes = [];
    let fetchedCompetitions = [];

    const config = {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    };

    // 1. Fetch Athlete Profiles
    try {
      const athRes = await axios.get('/api/registration/all', config);
      fetchedAthletes = athRes.data || [];
      setAthletes(fetchedAthletes);
    } catch (err) {
      console.error('Athletes sync error:', err);
      toast.error(err.response?.data?.message || 'Failed to sync athlete registrations.');
    }

    // 2. Fetch Tournament Competitions
    try {
      const compRes = await axios.get('/api/competitions/admin', config);
      fetchedCompetitions = compRes.data || [];
    } catch (err) {
      console.error('Competitions sync error:', err);
      toast.error(err.response?.data?.message || 'Failed to sync tournament metrics.');
    }

    // Calculate Stats Safely
    setStats({
      totalAthletes: fetchedAthletes.length,
      totalCompetitions: fetchedCompetitions.length,
      pendingDocuments: fetchedAthletes.filter(a => a.documents?.some(d => d.status === 'pending')).length,
      upcomingEvents: fetchedCompetitions.filter(c => new Date(c.date) > new Date()).length
    });

    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateDocumentStatus = async (profileId, documentType, status, remark = '') => {
    try {
      await axios.put('/api/registration/document-status', {
        profileId, documentType, status, remark
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      toast.success(`Verification ${status} submitted successfully!`);
      fetchData();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to update document status.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-[400px] flex items-center justify-center text-white select-none">
        <div className="flex flex-col items-center gap-4 animate-pulse">
          <Zap className="w-10 h-10 text-cyan-400 animate-spin-slow" />
          <p className="font-semibold uppercase tracking-[0.2em] text-[10px] text-slate-500">Syncing Manager Console...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-16 select-none">
      
      {/* Sci-Fi Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-900 pb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 font-semibold text-[10px] uppercase tracking-widest mb-4 shadow-[0_0_15px_rgba(6,182,212,0.1)]">
            <Shield size={12} className="text-cyan-400 animate-pulse" /> Manager Control Center
          </div>
          <h1 className="text-4xl font-black uppercase tracking-tight bg-linear-to-r from-white to-slate-500 bg-clip-text text-transparent italic">
            MANAGER OVERVIEW
          </h1>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mt-1">
            Overview metrics, active bracket sizes, and verified registration streams.
          </p>
        </div>
        <button
          onClick={fetchData}
          className="flex items-center gap-2 text-xs font-black uppercase tracking-wider bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white px-5 py-3.5 rounded-xl border border-slate-800 transition shadow-lg shadow-black/40 cursor-pointer"
        >
          <RefreshCw size={14} className="animate-spin-slow" /> Sync Metrics
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Metric 1 */}
        <div className="bg-slate-900/40 backdrop-blur-md p-6 rounded-[2rem] border border-slate-850 flex items-center gap-5 hover:border-cyan-555 transition shadow-lg relative overflow-hidden scanlines">
          <div className="bg-cyan-500/10 border border-cyan-500/20 p-4 rounded-2xl text-cyan-400">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Total Rosters</p>
            <h3 className="text-3xl font-black font-mono text-white mt-1">{stats.totalAthletes}</h3>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-slate-900/40 backdrop-blur-md p-6 rounded-[2rem] border border-slate-850 flex items-center gap-5 hover:border-amber-555 transition shadow-lg relative overflow-hidden scanlines">
          <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-2xl text-amber-400">
            <Trophy className="w-8 h-8" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Active Events</p>
            <h3 className="text-3xl font-black font-mono text-white mt-1">{stats.totalCompetitions}</h3>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-slate-900/40 backdrop-blur-md p-6 rounded-[2rem] border border-slate-850 flex items-center gap-5 hover:border-rose-555 transition shadow-lg relative overflow-hidden scanlines">
          <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-2xl text-rose-400">
            <Clock className="w-8 h-8" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Pending Vault</p>
            <h3 className="text-3xl font-black font-mono text-white mt-1">{stats.pendingDocuments}</h3>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-slate-900/40 backdrop-blur-md p-6 rounded-[2rem] border border-slate-850 flex items-center gap-5 hover:border-emerald-555 transition shadow-lg relative overflow-hidden scanlines">
          <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-2xl text-emerald-400">
            <CheckCircle className="w-8 h-8" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Live Brackets</p>
            <h3 className="text-3xl font-black font-mono text-white mt-1">{stats.upcomingEvents}</h3>
          </div>
        </div>

      </div>

      {/* Registrations List */}
      <div className="bg-slate-900/40 backdrop-blur-md rounded-[2.5rem] border border-slate-850 overflow-hidden shadow-2xl relative scanlines">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
        
        <div className="p-8 border-b border-slate-850 flex justify-between items-center bg-slate-900/20">
          <div>
            <h2 className="text-xl font-black uppercase tracking-tight italic">Active Player Registry</h2>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mt-1">Review live player verification steps and manage license states.</p>
          </div>
          <span className="text-[10px] font-bold text-slate-400 px-3.5 py-1.5 bg-slate-950 rounded-full border border-slate-850 uppercase tracking-widest font-mono">
            LOG STREAM
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-950/60 border-b border-slate-850">
              <tr>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Player</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Division</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">License Status</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Credentials</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Admin Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/60 font-semibold text-xs uppercase tracking-wider">
              {athletes.slice(0, 10).map((ath) => (
                <tr key={ath._id} className="hover:bg-slate-900/30 transition group">
                  <td className="px-8 py-5 font-black text-white group-hover:text-cyan-400 transition-colors">{ath.fullName || 'N/A'}</td>
                  <td className="px-8 py-5 text-slate-400 font-bold">{ath.ageGroup || 'N/A'}</td>
                  <td className="px-8 py-5">
                    <span className={`inline-flex items-center px-3 py-1 rounded border text-[9px] font-black uppercase tracking-wider ${
                      ath.registrationStatus === 'approved' ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' : 
                      ath.registrationStatus === 'submitted' || ath.registrationStatus === 'under_review' ? 'bg-amber-500/10 border border-amber-500/20 text-amber-400 animate-pulse' : 
                      'bg-slate-950 border border-slate-850 text-slate-500'
                    }`}>
                      {ath.registrationStatus}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-slate-400 font-bold">{ath.documents?.length || 0} uploads</td>
                  <td className="px-8 py-5 text-center space-x-3 flex items-center justify-center gap-3">
                    <button
                      onClick={() => updateDocumentStatus(ath._id, 'aadhaar', 'approved')}
                      className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition cursor-pointer"
                      style={{ color: "#000" }}
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => {
                        const reason = prompt('Specify rejection reason:');
                        if (reason) updateDocumentStatus(ath._id, 'aadhaar', 'rejected', reason);
                      }}
                      className="bg-rose-500/10 border border-rose-500/20 text-rose-455 hover:bg-rose-500 hover:text-slate-950 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition cursor-pointer"
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
              {athletes.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-8 py-12 text-center text-slate-500 font-bold uppercase tracking-wider">
                    Registry Stream Empty.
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
