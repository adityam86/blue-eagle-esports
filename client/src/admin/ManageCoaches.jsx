import { useState, useEffect } from 'react';
import axios from 'axios';
import { UserCog, CheckCircle, Trash2, Shield, Zap, RefreshCw, XCircle } from 'lucide-react';

export default function ManageCoaches() {
  const [coaches, setCoaches] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCoaches = async () => {
    try {
      const res = await axios.get('/api/coaches', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setCoaches(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCoaches();
  }, []);

  const handleVerify = async (id, isVerified) => {
    try {
      await axios.put(`/api/coaches/${id}/verify`, { isVerified }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      fetchCoaches();
    } catch {
      alert('Failed to update verification status');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to completely remove this coach from the database?')) {
      try {
        await axios.delete(`/api/coaches/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        fetchCoaches();
      } catch {
        alert('Failed to delete coach');
      }
    }
  };

  const calculateOvr = (coach) => {
    const base = coach.name.length % 10;
    return 90 + base;
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] bg-game-dark flex flex-col justify-center items-center text-white relative overflow-hidden font-game">
        <div className="absolute inset-0 cyber-grid opacity-10" />
        <div className="relative z-10 flex flex-col items-center">
          <Zap className="w-10 h-10 text-game-cyan animate-bounce mb-4" />
          <h2 className="text-sm font-black tracking-[0.25em] text-game-cyan uppercase">
            SYNCING COACH REGISTRY...
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-game-dark text-white font-game p-6 relative overflow-hidden select-none">
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />

      {/* Header telemetry node */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 relative z-10">
        <div>
          <div className="relative inline-flex items-center gap-2 mb-3 bg-slate-900 border border-game-cyan/35 px-4 py-1.5 rounded-lg clip-slanted shadow-[0_0_15px_rgba(0,240,255,0.1)]">
            <span className="w-1.5 h-1.5 rounded-full bg-game-cyan animate-ping" />
            <span className="text-[9px] font-black tracking-widest text-game-cyan uppercase">
              COACH SQUADRON // VERIFICATION CORE
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black italic tracking-tighter uppercase leading-none">
            MANAGE
            <span className="block text-transparent bg-gradient-to-r from-game-cyan via-white to-game-volt bg-clip-text drop-shadow-[0_0_20px_rgba(0,240,255,0.2)] mt-1">
              PRO COACHES
            </span>
          </h1>
        </div>

        <button 
          onClick={fetchCoaches} 
          className="
            bg-game-card/90 border border-slate-800 px-5 py-3 rounded-xl text-slate-300 hover:text-black 
            hover:bg-gradient-to-r hover:from-game-cyan hover:to-game-volt hover:border-transparent 
            transition-all duration-300 flex items-center gap-2 text-xs font-black uppercase tracking-wider cursor-pointer shadow-lg
          "
        >
          <RefreshCw size={14} /> Refresh Roster
        </button>
      </div>

      {/* Coaches List HUD Table */}
      <div className="bg-game-card/90 border border-slate-800 rounded-[2rem] overflow-hidden shadow-2xl relative z-10 scanlines">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-cyan to-transparent" />

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse select-none">
            <thead className="bg-slate-950/60 border-b border-slate-900">
              <tr>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Coach Details</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Contact Credentials</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Verified Status</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Roster Clearance</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Terminate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/60 font-semibold text-xs uppercase tracking-wider">
              {coaches.map((coach) => {
                const ovr = calculateOvr(coach);
                return (
                  <tr key={coach._id} className="hover:bg-slate-900/40 transition duration-300">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3.5">
                        {/* Virtual OVR tag */}
                        <div className="flex flex-col items-center justify-center bg-slate-950 border border-slate-800 w-11 h-11 rounded-lg">
                          <span className="text-game-volt font-black italic tracking-tighter text-lg leading-none">{ovr}</span>
                          <span className="text-[7px] text-slate-500 font-bold leading-none tracking-widest uppercase mt-0.5">OVR</span>
                        </div>
                        <div>
                          <p className="font-black text-white text-sm hover:text-game-cyan transition-colors">{coach.name}</p>
                          <p className="text-[9px] text-slate-500 font-bold tracking-widest uppercase mt-0.5">JOINED {new Date(coach.createdAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <p className="text-slate-300 font-medium">{coach.email}</p>
                      <p className="text-[10px] text-slate-500 font-bold mt-0.5 tracking-wider">{coach.mobile}</p>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`px-2.5 py-0.5 rounded border text-[9px] font-black uppercase tracking-widest ${
                        coach.isVerified 
                          ? 'bg-game-volt/5 border-game-volt/20 text-game-volt' 
                          : 'bg-game-crimson/5 border-game-crimson/20 text-game-crimson animate-pulse'
                      }`}>
                        {coach.isVerified ? 'VERIFIED' : 'UNVERIFIED'}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-center">
                      {coach.isVerified ? (
                        <button 
                          onClick={() => handleVerify(coach._id, false)}
                          className="
                            text-[10px] font-black uppercase tracking-widest italic bg-game-crimson/10 text-game-crimson 
                            hover:bg-game-crimson hover:text-white px-4 py-2 rounded-lg border border-game-crimson/20 transition-all duration-300 cursor-pointer
                          "
                        >
                          Revoke Access
                        </button>
                      ) : (
                        <button 
                          onClick={() => handleVerify(coach._id, true)}
                          className="
                            text-[10px] font-black uppercase tracking-widest italic bg-game-volt/10 text-game-volt 
                            hover:bg-game-volt hover:text-black px-4 py-2 rounded-lg border border-game-volt/20 transition-all duration-300 cursor-pointer
                            flex items-center gap-1 mx-auto
                          "
                        >
                          <CheckCircle size={12} /> Verify Coach
                        </button>
                      )}
                    </td>
                    <td className="px-8 py-5 text-center">
                      <button 
                        onClick={() => handleDelete(coach._id)}
                        className="text-slate-500 hover:text-game-crimson transition-all duration-300 cursor-pointer"
                        title="Permanently Remove Coach"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {coaches.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-8 py-12 text-center text-slate-500 relative">
                    <UserCog className="w-10 h-10 text-slate-800 mx-auto mb-3 animate-bounce" />
                    <span className="text-sm font-black tracking-widest uppercase">NO INSTRUCTORS LOGGED IN TELEMETRY</span>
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
