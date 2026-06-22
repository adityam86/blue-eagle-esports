import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { 
  UserCircle, Trophy, FileText, CheckCircle, Clock, 
  ShieldAlert, Award, Users, BarChart3, Download, 
  Activity, Sparkles, Plus, Check, X, ShieldCheck 
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, Legend 
} from 'recharts';

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Athlete-specific state
  const [stats, setStats] = useState([]);
  const [showIdCard, setShowIdCard] = useState(false);
  const [assignedCoach, setAssignedCoach] = useState(null);
  const [coachStatus, setCoachStatus] = useState('none');
  
  // Coach-specific state
  const [roster, setRoster] = useState([]);
  const [showLogModal, setShowLogModal] = useState(false);
  const [selectedAthlete, setSelectedAthlete] = useState(null);
  
  // Telemetry Logging state
  const [metrics, setMetrics] = useState({
    speed: 80,
    strength: 75,
    stamina: 80,
    agility: 85,
    skill: 70,
    eventName: 'Weekly Routine Trial'
  });

  const token = localStorage.getItem('token');
  const config = { headers: { Authorization: `Bearer ${token}` } };

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (user.role === 'athlete') {
          // Fetch Athlete Profile
          const profileRes = await axios.get('/api/registration/progress', config);
          setProfile(profileRes.data);

          // Fetch Athlete Performance Logs
          const statsRes = await axios.get('/api/performance/my-stats', config);
          setStats(statsRes.data.logs || []);

          // Fetch Assigned Coach
          const coachRes = await axios.get('/api/registration/my-coach', config);
          setAssignedCoach(coachRes.data.assignedCoach);
          setCoachStatus(coachRes.data.coachRequestStatus);
        } else if (user.role === 'coach') {
          // Fetch Coach's Assigned Athletes
          const rosterRes = await axios.get('/api/coaches/my-athletes', config);
          setRoster(rosterRes.data || []);
        }
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user.role]);

  // Coach responds to request
  const handleRespondRequest = async (athleteId, action) => {
    try {
      const res = await axios.post('/api/coaches/respond-request', { athleteId, action }, config);
      if (res.data.success) {
        toast.success(`Request ${action} successfully!`);
        // Refresh roster
        const rosterRes = await axios.get('/api/coaches/my-athletes', config);
        setRoster(rosterRes.data || []);
      }
    } catch (err) {
      toast.error('Failed to respond to request.');
    }
  };

  // Coach opens logging modal
  const openLoggingModal = (athlete) => {
    setSelectedAthlete(athlete);
    setShowLogModal(true);
  };

  // Submit telemetry data
  const handleLogPerformance = async (e) => {
    e.preventDefault();
    if (!selectedAthlete) return;

    try {
      const res = await axios.post('/api/performance/log', {
        athleteId: selectedAthlete._id,
        ...metrics
      }, config);

      if (res.data.success) {
        toast.success('Performance indices logged successfully!');
        setShowLogModal(false);
        // Reset form
        setMetrics({
          speed: 80,
          strength: 75,
          stamina: 80,
          agility: 85,
          skill: 70,
          eventName: 'Weekly Routine Trial'
        });
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to log performance.');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'rejected': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      case 'submitted': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'under_review': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-6 h-6 text-emerald-400" />;
      case 'rejected': return <ShieldAlert className="w-6 h-6 text-rose-400" />;
      case 'submitted':
      case 'under_review': return <Clock className="w-6 h-6 text-amber-400 animate-pulse" />;
      default: return <FileText className="w-6 h-6 text-slate-450" />;
    }
  };

  // Formatted data for Recharts Telemetry Progression Graph
  const chartData = stats.map((log) => ({
    date: new Date(log.date || log.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
    OVR: log.overallRating,
    SPD: log.metrics.speed,
    STR: log.metrics.strength,
    STA: log.metrics.stamina,
    AGI: log.metrics.agility,
    SKL: log.metrics.skill,
  }));

  // ==========================================
  // COACH DASHBOARD VIEW
  // ==========================================
  if (user.role === 'coach') {
    return (
      <div className="min-h-screen bg-game-dark text-white px-6 py-24 relative overflow-hidden cyber-grid select-none">
        {/* Background Neon Elements */}
        <div className="absolute w-120 h-120 bg-game-cyan/5 blur-[120px] rounded-full -top-40 -left-40 pointer-events-none" />
        <div className="absolute w-120 h-120 bg-game-volt/5 blur-[120px] rounded-full bottom-0 right-0 pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10 pt-10">
          
          {/* Header block */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 bg-game-card/95 border border-slate-800 p-8 rounded-[2rem] shadow-2xl relative scanlines">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-cyan to-transparent" />
            <div className="flex items-center gap-5">
              <div className="bg-game-cyan/10 border border-game-cyan/20 p-4 rounded-full text-game-cyan">
                <UserCircle size={48} />
              </div>
              <div>
                <h1 className="text-3xl font-black italic tracking-tighter uppercase text-white mb-1">Welcome, Coach {user.name}</h1>
                <p className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">VERIFIED INSTRUCTOR PORTAL</p>
              </div>
            </div>
            
            <div className={`flex items-center gap-3 px-5 py-3 rounded-2xl border ${user.isVerified ? 'bg-game-volt/10 text-game-volt border-game-volt/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20 animate-pulse'}`}>
              {user.isVerified ? <CheckCircle className="w-6 h-6 text-game-volt" /> : <Clock className="w-6 h-6 text-amber-400" />}
              <div>
                <p className="text-[8px] uppercase tracking-widest font-black opacity-80">VERIFICATION SEAL</p>
                <p className="font-black italic uppercase text-xs tracking-wider">{user.isVerified ? 'VERIFIED ACTIVE' : 'PENDING REVIEW'}</p>
              </div>
            </div>
          </div>

          {!user.isVerified && (
            <div className="bg-amber-500/5 border border-amber-500/20 rounded-3xl p-6 flex gap-4 items-start mb-8 shadow-lg">
              <ShieldAlert className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-amber-400 font-black italic uppercase text-sm mb-1">ACCOUNT UNDER REVIEW</h4>
                <p className="text-slate-400 text-xs font-semibold leading-relaxed">Your professional coaching profile is currently pending validation by the administrator core. Features will unlock fully once approval is completed.</p>
              </div>
            </div>
          )}

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-game-card/90 border border-slate-800 rounded-3xl p-6 relative overflow-hidden shadow-xl scanlines">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-cyan to-transparent" />
              <h2 className="text-3xl font-black italic text-game-cyan mb-1 animate-pulse">
                {roster.filter(a => a.coachRequestStatus === 'accepted').length}
              </h2>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">ACTIVE ATHLETES</p>
            </div>
            <div className="bg-game-card/90 border border-slate-800 rounded-3xl p-6 relative overflow-hidden shadow-xl scanlines">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-volt to-transparent" />
              <h2 className="text-3xl font-black italic text-game-volt mb-1 animate-pulse">
                {roster.filter(a => a.coachRequestStatus === 'pending').length}
              </h2>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">PENDING LOBBY REQUESTS</p>
            </div>
            <Link to="/competitions" className="bg-game-card/95 border border-slate-850 hover:border-game-cyan rounded-3xl p-6 transition flex flex-col justify-between group relative overflow-hidden shadow-xl scanlines">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-slate-700 to-transparent group-hover:via-game-cyan" />
              <Trophy size={28} className="text-game-cyan group-hover:scale-110 transition duration-300" />
              <div>
                <h3 className="text-sm font-black uppercase italic tracking-wider text-white mt-4 group-hover:text-game-cyan">Browse Events</h3>
                <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest">Browse upcoming state tournaments</p>
              </div>
            </Link>
          </div>

          {/* ACTIVE ROSTER SECTION */}
          <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-6 text-white flex items-center gap-2">
            <Users className="text-game-cyan" /> ATHLETE TEAM ROSTER // telemetry management
          </h2>

          <div className="bg-game-card/95 border border-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl relative scanlines">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-cyan to-transparent" />
            {roster.length === 0 ? (
              <div className="text-center py-20">
                <Users className="w-12 h-12 text-slate-700 mx-auto mb-4 animate-pulse" />
                <h3 className="text-xl font-black italic uppercase tracking-tight text-slate-500 mb-1">NO ATHLETES ASSIGNED</h3>
                <p className="text-slate-600 text-xs font-semibold uppercase tracking-widest">Athletes can choose you from the coaches page to submit link requests.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-950/60 border-b border-slate-900">
                    <tr>
                      <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">ATHLETE PLAYER</th>
                      <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">SPORT EVENT</th>
                      <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">CATEGORY</th>
                      <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">LOBBY STATUS</th>
                      <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">SYSTEM ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900/60 font-semibold text-xs uppercase tracking-wider">
                    {roster.map((athlete) => (
                      <tr key={athlete._id} className="hover:bg-slate-900/40 transition duration-300">
                        <td className="px-8 py-5">
                          <div className="font-black text-white">{athlete.fullName}</div>
                          <div className="text-[10px] text-slate-500 font-mono mt-0.5">{athlete.user?.email || 'Registered User'}</div>
                        </td>
                        <td className="px-8 py-5 text-game-cyan">{athlete.events?.[0] || 'ATHLETICS'}</td>
                        <td className="px-8 py-5 text-game-volt font-black font-mono">{athlete.category || 'Intermediate'}</td>
                        <td className="px-8 py-5">
                          <span className={`text-[8px] font-black px-2.5 py-1 rounded uppercase tracking-widest border ${
                            athlete.coachRequestStatus === 'accepted' 
                              ? 'bg-game-volt/5 border-game-volt/20 text-game-volt' 
                              : 'bg-amber-500/5 border-amber-500/20 text-amber-400 animate-pulse'
                          }`}>
                            {athlete.coachRequestStatus === 'accepted' ? 'ACTIVE ROSTER' : 'PENDING ACCEPTANCE'}
                          </span>
                        </td>
                        <td className="px-8 py-5 text-right flex gap-3 justify-end items-center h-full">
                          {athlete.coachRequestStatus === 'pending' ? (
                            <>
                              <button 
                                onClick={() => handleRespondRequest(athlete._id, 'accepted')}
                                className="p-2 bg-game-volt text-black rounded-lg hover:scale-105 transition shadow-lg cursor-pointer"
                              >
                                <Check size={16} />
                              </button>
                              <button 
                                onClick={() => handleRespondRequest(athlete._id, 'rejected')}
                                className="p-2 bg-rose-500/20 border border-rose-500/45 text-rose-450 rounded-lg hover:scale-105 transition cursor-pointer"
                              >
                                <X size={16} />
                              </button>
                            </>
                          ) : (
                            <button 
                              onClick={() => openLoggingModal(athlete)}
                              className="px-4 py-2 bg-gradient-to-r from-game-volt to-game-cyan text-black font-black italic uppercase tracking-wider text-[10px] rounded-lg shadow-md hover:shadow-[0_0_15px_rgba(204,255,0,0.3)] hover:scale-[1.02] cursor-pointer"
                            >
                              LOG PERFORMANCE
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* TELEMETRY INPUT MODAL */}
          {showLogModal && selectedAthlete && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md">
              <div className="bg-game-card border border-game-cyan/40 p-8 rounded-[2.5rem] w-full max-w-lg shadow-[0_0_50px_rgba(0,240,255,0.25)] relative scanlines animate-in zoom-in-95 duration-250">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-cyan to-transparent" />
                
                <h3 className="text-2xl font-black italic uppercase tracking-tight text-white mb-2">LOG PERFORMANCE METRICS</h3>
                <p className="text-slate-500 text-[10px] uppercase font-black tracking-widest border-b border-slate-900 pb-4 mb-6">
                  Updating indices for: <span className="text-game-cyan">{selectedAthlete.fullName}</span>
                </p>

                <form onSubmit={handleLogPerformance} className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Assessment / Event Title</label>
                    <input 
                      type="text"
                      value={metrics.eventName}
                      onChange={(e) => setMetrics({ ...metrics, eventName: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs uppercase font-semibold tracking-wider focus:outline-none focus:border-game-cyan"
                    />
                  </div>

                  {['speed', 'strength', 'stamina', 'agility', 'skill'].map((metric) => (
                    <div key={metric} className="space-y-1.5">
                      <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-wider">
                        <span className="text-slate-400">{metric} index</span>
                        <span className="text-game-volt">{metrics[metric]} / 100</span>
                      </div>
                      <div className="flex gap-4 items-center">
                        <input 
                          type="range" 
                          min="0" 
                          max="100" 
                          value={metrics[metric]}
                          onChange={(e) => setMetrics({ ...metrics, [metric]: Number(e.target.value) })}
                          className="w-full accent-game-volt bg-slate-900 h-1.5 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>
                    </div>
                  ))}

                  <div className="flex gap-4 pt-6">
                    <button 
                      type="button" 
                      onClick={() => setShowLogModal(false)}
                      className="flex-1 py-3 border border-slate-800 hover:border-white text-slate-400 hover:text-white font-black uppercase tracking-widest italic text-[10px] rounded-lg transition"
                    >
                      CANCEL
                    </button>
                    <button 
                      type="submit" 
                      className="flex-1 py-3 bg-gradient-to-r from-game-volt to-game-cyan text-black font-black uppercase tracking-widest italic text-[10px] rounded-lg shadow-lg hover:shadow-[0_0_15px_rgba(204,255,0,0.3)] transition"
                    >
                      LOG INDICES
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

        </div>
      </div>
    );
  }

  // ==========================================
  // ATHLETE VIEW (DEFAULT)
  // ==========================================
  return (
    <div className="min-h-screen bg-slate-950 text-white px-6 py-24 relative overflow-hidden cyber-grid select-none">
      
      {/* Background Neon Elements */}
      <div className="absolute w-120 h-120 bg-game-cyan/5 blur-[120px] rounded-full -top-40 -left-40 pointer-events-none" />
      <div className="absolute w-120 h-120 bg-game-volt/5 blur-[120px] rounded-full bottom-0 right-0 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 pt-10">
        
        {/* Profile overview bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 bg-game-card/95 border border-slate-800 p-8 rounded-[2rem] shadow-2xl relative scanlines">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-cyan to-transparent" />
          <div className="flex items-center gap-5">
            <div className="bg-game-cyan/10 border border-game-cyan/20 p-4 rounded-full text-game-cyan shadow-[0_0_15px_rgba(0,240,255,0.1)]">
              <UserCircle size={48} />
            </div>
            <div>
              <h1 className="text-3xl font-black italic tracking-tighter uppercase text-white mb-1">Welcome back, {user.name} 👋</h1>
              <p className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                {user.role === 'admin' ? 'SYSTEM ADMINISTRATOR CORE' : 'ATHLETIC OPERATIONAL HUB'}
              </p>
            </div>
          </div>
          
          {!loading && profile && (
            <div className={`flex items-center gap-3 px-5 py-3 rounded-2xl border ${getStatusColor(profile.registrationStatus)}`}>
              {getStatusIcon(profile.registrationStatus)}
              <div>
                <p className="text-[8px] uppercase tracking-widest font-black opacity-80">REGISTRATION STATUS</p>
                <p className="font-black italic uppercase text-xs tracking-wider">{profile.registrationStatus || 'DRAFT CORE'}</p>
              </div>
            </div>
          )}
        </div>

        {/* Quick Actions Grid */}
        <h2 className="text-xl font-black italic uppercase tracking-tighter text-slate-400 mb-6">QUICK CONTROLS</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          
          <Link to="/registration" className="bg-game-card/95 border border-slate-850 hover:border-game-cyan p-6 rounded-3xl transition flex flex-col justify-between group h-44 shadow-lg relative overflow-hidden scanlines">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-slate-700 to-transparent group-hover:via-game-cyan" />
            <FileText size={28} className="text-game-cyan group-hover:scale-110 transition duration-300" />
            <div>
              <h3 className="text-sm font-black uppercase italic tracking-wider text-white group-hover:text-game-cyan">My Profile</h3>
              <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest">Update 8-step registration</p>
            </div>
          </Link>

          <Link to="/my-competitions" className="bg-game-card/95 border border-slate-850 hover:border-game-cyan p-6 rounded-3xl transition flex flex-col justify-between group h-44 shadow-lg relative overflow-hidden scanlines">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-slate-700 to-transparent group-hover:via-game-cyan" />
            <Trophy size={28} className="text-game-cyan group-hover:scale-110 transition duration-300" />
            <div>
              <h3 className="text-sm font-black uppercase italic tracking-wider text-white group-hover:text-game-cyan">Competitions</h3>
              <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest">Browse and enroll in tournaments</p>
            </div>
          </Link>

          <Link to="/my-certificates" className="bg-game-card/95 border border-slate-850 hover:border-game-cyan p-6 rounded-3xl transition flex flex-col justify-between group h-44 shadow-lg relative overflow-hidden scanlines">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-slate-700 to-transparent group-hover:via-game-cyan" />
            <Award size={28} className="text-game-cyan group-hover:scale-110 transition duration-300" />
            <div>
              <h3 className="text-sm font-black uppercase italic tracking-wider text-white group-hover:text-game-cyan">Certificates</h3>
              <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest">Download dynamic achievements</p>
            </div>
          </Link>

          <button 
            onClick={() => setShowIdCard(true)}
            className="text-left bg-gradient-to-r from-game-volt to-game-cyan text-black p-6 rounded-3xl transition flex flex-col justify-between group h-44 shadow-xl relative overflow-hidden shimmer-glint cursor-pointer hover:shadow-[0_0_20px_rgba(204,255,0,0.25)] hover:scale-[1.02]"
          >
            <ShieldCheck size={28} className="text-black group-hover:scale-110 transition duration-300" />
            <div>
              <h3 className="text-sm font-black uppercase italic tracking-wider text-black">Digital Cyberpass</h3>
              <p className="text-[9px] text-slate-900 uppercase font-black tracking-widest">Download official club ID Card</p>
            </div>
          </button>
        </div>

        {/* INTERACTIVE PERFORMANCE TELEMETRY SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-10 items-stretch">
          
          {/* Recharts Analytics Panel */}
          <div className="lg:col-span-2 bg-game-card/95 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl relative scanlines flex flex-col justify-between min-h-[350px]">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-cyan to-transparent" />
            
            <div className="flex justify-between items-center border-b border-slate-900 pb-4 mb-6">
              <h3 className="text-lg font-black italic uppercase tracking-wider text-white flex items-center gap-2">
                <BarChart3 className="text-game-cyan" /> Performance Progression Telemetry
              </h3>
              <span className="text-[8px] font-black px-2.5 py-1 rounded bg-game-cyan/10 border border-game-cyan/20 text-game-cyan tracking-widest uppercase">
                recharts live feed
              </span>
            </div>

            {chartData.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-10">
                <Activity className="w-12 h-12 text-slate-700 animate-pulse mb-3" />
                <h4 className="text-sm font-black uppercase tracking-wider text-slate-500 mb-1">NO TELEMETRY RECORDED</h4>
                <p className="text-slate-655 text-[10px] font-semibold uppercase tracking-wider max-w-sm">
                  {coachStatus === 'accepted' 
                    ? 'Your linked coach has not logged physical index metrics yet.' 
                    : 'Link with a verified coach lobby to log physical ratings telemetry.'}
                </p>
              </div>
            ) : (
              <div className="w-full h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorOvr" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ccff00" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#ccff00" stopOpacity={0.0}/>
                      </linearGradient>
                      <linearGradient id="colorSpd" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#00f0ff" stopOpacity={0.0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#0f172a" />
                    <XAxis dataKey="date" stroke="#475569" fontSize={9} fontWeight="bold" />
                    <YAxis stroke="#475569" fontSize={9} fontWeight="bold" domain={[0, 100]} />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#fff', fontSize: 10, borderRadius: 12 }} />
                    <Legend wrapperStyle={{ fontSize: 9, fontWeight: 'bold', paddingTop: 10 }} />
                    <Area type="monotone" dataKey="OVR" name="Overall Stat" stroke="#ccff00" strokeWidth={2.5} fillOpacity={1} fill="url(#colorOvr)" />
                    <Area type="monotone" dataKey="SPD" name="Speed" stroke="#00f0ff" strokeWidth={1.5} fillOpacity={1} fill="url(#colorSpd)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Coach Status Panel */}
          <div className="bg-game-card/95 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl relative scanlines flex flex-col justify-between">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-volt to-transparent" />
            
            <div className="border-b border-slate-900 pb-4 mb-4">
              <h3 className="text-base font-black italic uppercase tracking-wider text-white">COACHING SQUAD</h3>
              <p className="text-[8px] text-slate-500 uppercase font-black tracking-widest mt-0.5">linked training instructors lobby</p>
            </div>

            {assignedCoach ? (
              <div className="space-y-4 my-auto">
                <div className="flex items-center gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-900">
                  <div className="bg-game-volt/10 border border-game-volt/20 text-game-volt p-3 rounded-xl">
                    <Users size={20} />
                  </div>
                  <div>
                    <h4 className="font-black italic uppercase text-sm tracking-tight text-white">{assignedCoach.name}</h4>
                    <p className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">LOBBY INSTRUCTOR</p>
                  </div>
                </div>

                <div className="space-y-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  <div className="flex justify-between border-b border-slate-900 pb-1.5">
                    <span>Contact:</span>
                    <span className="text-white font-black">{assignedCoach.mobile}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-900 pb-1.5">
                    <span>Email:</span>
                    <span className="text-white font-black truncate max-w-[140px]">{assignedCoach.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Link Status:</span>
                    <span className={`font-black text-[9px] px-2 py-0.5 rounded border ${
                      coachStatus === 'accepted' 
                        ? 'bg-game-volt/5 border-game-volt/20 text-game-volt' 
                        : 'bg-amber-500/5 border-amber-500/20 text-amber-400 animate-pulse'
                    }`}>
                      {coachStatus === 'accepted' ? 'ACTIVE SQUAD LINK' : 'LINK REQUEST PENDING'}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="my-auto text-center py-6">
                <Users className="w-10 h-10 text-slate-800 mx-auto mb-3" />
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-1">NO COACH LINKED</h4>
                <p className="text-slate-655 text-[9px] font-bold uppercase tracking-widest mb-4">You have not requested squad coaching link yet.</p>
                <Link 
                  to="/coaches" 
                  className="inline-block px-4 py-2.5 bg-gradient-to-r from-game-volt to-game-cyan text-black font-black italic uppercase tracking-wider text-[9px] rounded-lg shadow-md hover:scale-102"
                >
                  ENGAGE COACH LOBBY
                </Link>
              </div>
            )}
            
            <div className="text-[7px] text-center text-slate-600 font-bold uppercase tracking-widest border-t border-slate-900 pt-3 mt-4">
              sports club management roster module
            </div>
          </div>

        </div>

        {/* Draft Notice */}
        {!loading && profile && profile.registrationStatus === 'draft' && (
          <div className="bg-amber-500/5 border border-amber-500/20 rounded-3xl p-6 flex gap-4 items-start shadow-xl relative overflow-hidden scanlines">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
            <ShieldAlert className="w-6 h-6 text-amber-400 shrink-0 mt-0.5 animate-pulse" />
            <div>
              <h4 className="text-amber-400 font-black italic uppercase text-sm mb-1">INCOMPLETE PLATFORM REGISTRATION</h4>
              <p className="text-slate-400 text-xs font-semibold leading-relaxed mb-4">You have not completed all steps of your official athlete profile enrollment. Ensure your documentation and payments are completed to unlock tournament registrations.</p>
              <Link to="/registration" className="text-[10px] bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20 text-amber-400 px-4 py-2.5 rounded-lg font-black uppercase tracking-widest italic transition cursor-pointer">
                COMPLETE NOW
              </Link>
            </div>
          </div>
        )}

        {/* DIGITAL ID CYBERPASS MODAL */}
        {showIdCard && profile && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md">
            <div className="bg-game-card border border-game-cyan/35 p-8 rounded-[2.5rem] w-full max-w-sm shadow-[0_0_50px_rgba(0,240,255,0.2)] relative scanlines animate-in zoom-in-95 duration-200">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-cyan to-transparent" />
              
              {/* ID Card Front Card Layout */}
              <div className="bg-slate-950 border border-slate-900 rounded-[2rem] p-6 relative overflow-hidden scanlines shadow-2xl flex flex-col justify-between h-[450px]">
                {/* Cyber Grid */}
                <div className="absolute inset-0 cyber-grid opacity-15 pointer-events-none" />
                
                {/* Top header */}
                <div className="flex justify-between items-start relative z-10">
                  <div className="flex flex-col">
                    <span className="text-[8px] font-black tracking-widest text-game-cyan uppercase">SPORTS CLUB</span>
                    <span className="text-[7px] font-mono text-slate-500 mt-0.5">OFFICIAL CYBERPASS</span>
                  </div>
                  <div className="text-[7px] px-2 py-0.5 font-black uppercase tracking-wider bg-game-volt text-black rounded">
                    {profile.category || 'PRO athlete'}
                  </div>
                </div>

                {/* Portrait & Stats */}
                <div className="my-auto flex flex-col items-center relative z-10">
                  <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-game-cyan/40 bg-slate-900 shadow-xl mb-4 relative">
                    <img 
                      src="https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=800&auto=format&fit=crop" 
                      alt="athlete portrait"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-black italic uppercase tracking-tight text-white mb-0.5">{profile.fullName}</h3>
                  <p className="text-[9px] text-game-cyan font-black uppercase tracking-widest">{profile.events?.[0] || 'ATHLETICS REPRESENTATIVE'}</p>
                </div>

                {/* Grid info */}
                <div className="grid grid-cols-2 gap-3 text-[8px] font-semibold uppercase tracking-wider text-slate-400 border-t border-b border-slate-900 py-3 my-2 relative z-10">
                  <div>
                    <span className="block text-[6px] text-slate-600 font-bold">DOB</span>
                    <span className="text-white font-black">{profile.dateOfBirth ? new Date(profile.dateOfBirth).toLocaleDateString('en-IN') : 'N/A'}</span>
                  </div>
                  <div>
                    <span className="block text-[6px] text-slate-600 font-bold">Blood Group</span>
                    <span className="text-game-volt font-black">{profile.bloodGroup || 'N/A'}</span>
                  </div>
                  <div>
                    <span className="block text-[6px] text-slate-600 font-bold">Reg ID</span>
                    <span className="text-white font-black font-mono">ATH-{profile._id.slice(-6).toUpperCase()}</span>
                  </div>
                  <div>
                    <span className="block text-[6px] text-slate-600 font-bold">Lobby State</span>
                    <span className="text-white font-black">{profile.state || 'N/A'}</span>
                  </div>
                </div>

                {/* Simulation Barcode */}
                <div className="flex flex-col items-center relative z-10 gap-1 mt-1">
                  <div className="h-6 w-full bg-slate-900/50 border border-slate-900/60 rounded flex items-center justify-center text-[5px] text-slate-500 font-mono tracking-[0.45em]">
                    ||||| ||| |||| || ||||| || ||||
                  </div>
                  <div className="text-[5px] text-slate-600 font-mono tracking-widest uppercase">system authentication encrypted barcode</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-6">
                <button 
                  onClick={() => setShowIdCard(false)}
                  className="flex-1 py-2.5 border border-slate-800 hover:border-white text-slate-400 hover:text-white font-black uppercase tracking-widest italic text-[10px] rounded-lg transition"
                >
                  CLOSE
                </button>
                <button 
                  onClick={() => window.print()}
                  className="flex-1 py-2.5 bg-gradient-to-r from-game-volt to-game-cyan text-black font-black uppercase tracking-widest italic text-[10px] rounded-lg shadow-lg hover:shadow-[0_0_15px_rgba(204,255,0,0.35)] transition flex items-center justify-center gap-1.5"
                >
                  <Download size={12} /> DOWNLOAD PASS
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
