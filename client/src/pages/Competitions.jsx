import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Calendar, MapPin, Users, IndianRupee, Shield, Flame, 
  Sword, Award, Search, Trophy, Medal, X, ChevronRight 
} from 'lucide-react';

export default function Competitions() {
  const [activeTab, setActiveTab] = useState('active'); // 'active' or 'results'
  const [competitions, setCompetitions] = useState([]);
  const [registeredIds, setRegisteredIds] = useState([]);
  const [loading, setLoading] = useState(true);

  // Leaderboard Modal State
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [selectedComp, setSelectedComp] = useState(null);
  const [leaderboardData, setLeaderboardData] = useState(null);
  const [leaderboardLoading, setLeaderboardLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchCompetitions = async () => {
    setLoading(true);
    try {
      // Fetch all active competitions (upcoming + completed)
      const compRes = await axios.get('/api/competitions');
      
      // Fetch athlete progress to check enrolled matches
      const profileRes = await axios.get('/api/registration/progress', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      }).catch(() => null);

      setCompetitions(compRes.data);
      if (profileRes && profileRes.data) {
        setRegisteredIds(profileRes.data.registeredCompetitions || []);
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCompetitions();
  }, []);

  // Fetch Leaderboard for completed matches
  const handleOpenLeaderboard = async (comp) => {
    setSelectedComp(comp);
    setShowLeaderboard(true);
    setLeaderboardLoading(true);
    try {
      const res = await axios.get(`/api/competitions/${comp._id}/leaderboard`);
      setLeaderboardData(res.data);
    } catch (err) {
      console.error('Failed to load leaderboard:', err);
    } finally {
      setLeaderboardLoading(false);
    }
  };

  const registerForCompetition = async (comp) => {
    if (!window.confirm(`Join Match: ${comp.name}?`)) return;

    try {
      const paymentRes = await axios.post('/api/payments/create-order', {
        amount: comp.fees.amount,
        competitionId: comp._id
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });

      const user = JSON.parse(localStorage.getItem('user'));

      const rzp = new window.Razorpay({
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: comp.fees.amount * 100,
        currency: 'INR',
        name: 'Sports Club Management',
        description: comp.name,
        order_id: paymentRes.data.orderId,
        prefill: {
          name: user?.name,
          email: user?.email,
        },
        handler: async function (response) {
          try {
            await axios.post('/api/payments/verify', {
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature
            }, {
              headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });

            alert('✅ Match Joined Successfully! Prepare for Battle.');
            fetchCompetitions();
          } catch (err) {
            console.error(err);
            alert('Lobby entry verification failed');
          }
        }
      });

      rzp.open();

    } catch (err) {
      alert(err.response?.data?.message || 'Failed to initiate matchmaking');
    }
  };

  const getDifficultyLabel = (category) => {
    switch (category) {
      case 'Advanced': return 'WORLD CLASS';
      case 'Intermediate': return 'PROFESSIONAL';
      default: return 'AMATEUR';
    }
  };

  const getTheme = (category) => {
    switch (category) {
      case 'Advanced':
        return 'from-amber-600/10 to-orange-500/10 border-orange-500/30 hover:border-orange-500/60 shadow-orange-500/5 hover:shadow-orange-500/15';
      case 'Intermediate':
        return 'from-purple-600/10 to-pink-500/10 border-pink-500/30 hover:border-pink-500/60 shadow-pink-500/5 hover:shadow-pink-500/15';
      default:
        return 'from-blue-600/10 to-cyan-500/10 border-cyan-500/30 hover:border-cyan-500/60 shadow-cyan-500/5 hover:shadow-cyan-500/15';
    }
  };

  // Filter competitions based on tab selection
  const displayedCompetitions = competitions.filter(comp => {
    if (activeTab === 'active') {
      return comp.status !== 'completed';
    } else {
      return comp.status === 'completed';
    }
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="flex flex-col items-center gap-4 animate-pulse">
          <Flame className="w-10 h-10 text-orange-500" />
          <p className="font-semibold uppercase tracking-wider text-xs text-slate-400">Syncing Lobbies...</p>
        </div>
      </div>
    );
  }

  // Find podium rankings
  const firstPlace = leaderboardData?.results?.find(r => r.rank === 1);
  const secondPlace = leaderboardData?.results?.find(r => r.rank === 2);
  const thirdPlace = leaderboardData?.results?.find(r => r.rank === 3);
  const remainingResults = leaderboardData?.results?.filter(r => r.rank > 3) || [];

  const filteredRemaining = remainingResults.filter(r => 
    r.athlete?.fullName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8 relative overflow-hidden select-none">
      <div className="absolute w-120 h-120 bg-blue-500/5 blur-[120px] rounded-full -top-40 -left-40 pointer-events-none" />
      <div className="absolute w-120 h-120 bg-purple-500/5 blur-[120px] rounded-full -bottom-40 -right-40 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 pt-10">
        
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-blue-400 font-semibold text-xs uppercase tracking-widest mb-6">
            <Sword size={14} className="animate-pulse" /> Matchmaking Deck
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-4 uppercase italic">
            BATTLEGROUNDS
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-xs uppercase tracking-wider leading-relaxed font-semibold">
            Choose an active queue to compete for ratings, stakes, and verify dynamic e-sports achievements.
          </p>
        </div>

        {/* Tab switch control */}
        <div className="flex justify-center mb-12">
          <div className="bg-slate-900/80 border border-slate-850 p-1.5 rounded-2xl flex gap-2">
            <button 
              onClick={() => setActiveTab('active')}
              className={`px-6 py-3 font-black text-xs uppercase tracking-wider rounded-xl transition duration-300 ${activeTab === 'active' ? 'bg-blue-600 text-black shadow-lg hover:shadow-blue-500/20' : 'text-slate-400 hover:text-white'}`}
            >
              🔥 ACTIVE BATTLEGROUNDS
            </button>
            <button 
              onClick={() => setActiveTab('results')}
              className={`px-6 py-3 font-black text-xs uppercase tracking-wider rounded-xl transition duration-300 ${activeTab === 'results' ? 'bg-purple-650 text-white shadow-lg hover:shadow-purple-500/20' : 'text-slate-400 hover:text-white'}`}
            >
              🏁 LOBBY RECAPS & RESULTS
            </button>
          </div>
        </div>

        {/* Competitions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedCompetitions.map((comp) => {
            const diff = getDifficultyLabel(comp.category);
            const cardTheme = getTheme(comp.category);
            const isRegistered = registeredIds.includes(comp._id);
            const slotsPct = Math.min(((comp.currentParticipants || 0) / (comp.maxParticipants || 100)) * 100, 100);

            return (
              <div
                key={comp._id}
                className={`bg-slate-900/60 backdrop-blur-md rounded-[2.5rem] border p-8 flex flex-col justify-between hover:scale-102 transition-all duration-300 group shadow-lg ${cardTheme}`}
              >
                <div>
                  {/* Category Header */}
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-[10px] font-bold text-slate-400 tracking-wider flex items-center gap-1.5 px-3 py-1 bg-slate-950 rounded-full border border-slate-850">
                      <Shield size={12} className="text-blue-400" /> TOURNAMENT
                    </span>
                    <span className="text-[10px] font-black text-white bg-slate-950 px-3 py-1 rounded-full border border-slate-850 tracking-widest font-mono">
                      {diff}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-black uppercase tracking-tight mb-6 group-hover:text-blue-400 transition-colors leading-tight">
                    {comp.name}
                  </h3>

                  {/* Visual slots progress bar */}
                  {comp.status !== 'completed' && (
                    <div className="mb-6 space-y-2">
                      <div className="flex justify-between text-[11px] font-bold text-slate-400 uppercase">
                        <span>Roster Slots filled</span>
                        <span className="font-mono">{comp.currentParticipants || 0}/{comp.maxParticipants || 100}</span>
                      </div>
                      <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-850 p-0.5">
                        <div
                          className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full transition-all duration-1000"
                          style={{ width: `${slotsPct}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  {/* Details */}
                  <div className="space-y-4 text-slate-400 mb-8 font-semibold text-xs">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-blue-400" />
                      <span>{new Date(comp.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-blue-400" />
                      <span>{comp.venue}</span>
                    </div>
                  </div>
                </div>

                {/* Join Match / Action section */}
                <div className="space-y-4 pt-4 border-t border-slate-850">
                  {comp.status === 'completed' ? (
                    <button
                      onClick={() => handleOpenLeaderboard(comp)}
                      className="w-full flex items-center justify-center bg-purple-650/20 border border-purple-555 hover:bg-purple-650 text-white font-black text-xs uppercase tracking-widest py-4 rounded-2xl transition shadow-lg"
                    >
                      VIEW LEADERBOARD 🏆
                    </button>
                  ) : (
                    <>
                      <div className="flex justify-between items-center px-1">
                        <span className="text-xs uppercase tracking-wider text-slate-500 font-bold">Stakes</span>
                        <div className="flex items-center gap-0.5 text-2xl font-black font-mono text-white">
                          <IndianRupee className="w-5 h-5" />
                          {comp.fees.amount}
                        </div>
                      </div>

                      {isRegistered ? (
                        <button
                          disabled
                          className="w-full flex items-center justify-center bg-green-500/10 border border-green-500/20 text-green-400 font-black text-xs uppercase tracking-widest py-4 rounded-2xl cursor-not-allowed shadow-inner"
                        >
                          ✓ ENROLLED & READY
                        </button>
                      ) : (
                        <button
                          onClick={() => registerForCompetition(comp)}
                          className="w-full flex items-center justify-center bg-blue-600 hover:bg-blue-500 text-slate-950 font-black text-xs uppercase tracking-widest py-4 rounded-2xl transition shadow-lg"
                          style={{ color: "#000" }}
                        >
                          JOIN MATCH LOBBY
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {displayedCompetitions.length === 0 && (
          <div className="text-center py-24 bg-slate-900/30 rounded-[2rem] border border-slate-850">
            <Trophy className="w-12 h-12 text-slate-700 mx-auto mb-4 animate-pulse" />
            <p className="text-slate-550 text-sm font-bold uppercase tracking-widest">
              No tournament registries loaded under this category yet.
            </p>
          </div>
        )}

        {/* LEADERBOARD / PODIUM MODAL */}
        {showLeaderboard && selectedComp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-6">
            <div className="bg-slate-900 border border-purple-500/30 p-8 rounded-[2.5rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-[0_0_50px_rgba(168,85,247,0.2)] relative animate-in zoom-in-95 duration-200">
              
              <button 
                onClick={() => setShowLeaderboard(false)}
                className="absolute top-6 right-6 p-2 rounded-full border border-slate-800 hover:border-white text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X size={16} />
              </button>

              <div className="border-b border-slate-850 pb-6 mb-8">
                <span className="text-[10px] font-black uppercase text-purple-400 tracking-[0.25em]">lobby recap statistics</span>
                <h3 className="text-3xl font-black italic uppercase tracking-tight text-white mt-1">{selectedComp.name}</h3>
                <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mt-1 flex items-center gap-4">
                  <span>📅 Date: {new Date(selectedComp.date).toLocaleDateString()}</span>
                  <span>📍 Venue: {selectedComp.venue}</span>
                </p>
              </div>

              {leaderboardLoading ? (
                <div className="text-center py-20 animate-pulse">
                  <Award className="w-12 h-12 text-purple-400 mx-auto mb-4 animate-spin-slow" />
                  <p className="text-slate-500 text-xs font-black uppercase tracking-wider">Compiling podium results feed...</p>
                </div>
              ) : (
                <div className="space-y-10">
                  {/* GLOWING 3D VISUAL PODIUM */}
                  {(!firstPlace && !secondPlace && !thirdPlace) ? (
                    <div className="text-center py-10 bg-slate-950/40 rounded-3xl border border-slate-850/60">
                      <Medal className="w-10 h-10 text-slate-700 mx-auto mb-3" />
                      <h4 className="text-sm font-black uppercase tracking-tight text-slate-500">NO PODIUM DATA YET</h4>
                      <p className="text-slate-655 text-[9px] uppercase tracking-widest font-black mt-1">Official scores are pending verification by the league directors core.</p>
                    </div>
                  ) : (
                    <div>
                      <h4 className="text-center text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-8">VERIFIED CHAMPIONS PODIUM</h4>
                      <div className="flex flex-col md:flex-row items-end justify-center gap-6 md:gap-0 max-w-2xl mx-auto mb-10 h-[280px]">
                        
                        {/* 2ND PLACE PODIUM STEP */}
                        <div className="flex-1 flex flex-col items-center w-full md:w-auto">
                          {secondPlace ? (
                            <div className="text-center mb-3 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-100">
                              <Medal className="w-8 h-8 text-slate-300 mx-auto mb-1 drop-shadow-[0_0_10px_rgba(203,213,225,0.4)]" />
                              <h5 className="font-black text-sm uppercase text-white truncate max-w-[130px]">{secondPlace.athlete?.fullName}</h5>
                              <p className="text-[10px] font-black text-slate-400 font-mono mt-0.5">{secondPlace.score} PTS</p>
                            </div>
                          ) : (
                            <div className="text-slate-700 text-[10px] font-bold uppercase mb-4">Empty</div>
                          )}
                          <div className="w-full md:w-36 h-28 bg-gradient-to-t from-slate-950 to-slate-800 border-t border-l border-r border-slate-700/60 rounded-t-2xl shadow-inner flex items-center justify-center relative">
                            <span className="text-4xl font-black italic text-slate-600/40">2</span>
                          </div>
                        </div>

                        {/* 1ST PLACE PODIUM STEP (HIGHEST) */}
                        <div className="flex-1 flex flex-col items-center w-full md:w-auto z-10">
                          {firstPlace ? (
                            <div className="text-center mb-3 animate-in fade-in slide-in-from-bottom-8 duration-800">
                              <Trophy className="w-12 h-12 text-yellow-400 mx-auto mb-1 drop-shadow-[0_0_20px_rgba(250,204,21,0.5)] animate-bounce" />
                              <h5 className="font-black text-base uppercase text-white truncate max-w-[150px]">{firstPlace.athlete?.fullName}</h5>
                              <p className="text-[10px] font-black text-yellow-400 font-mono mt-0.5">{firstPlace.score} PTS</p>
                            </div>
                          ) : (
                            <div className="text-slate-700 text-[10px] font-bold uppercase mb-4">Empty</div>
                          )}
                          <div className="w-full md:w-44 h-40 bg-gradient-to-t from-slate-950 via-slate-800 to-yellow-500/10 border-t-2 border-l border-r border-yellow-500/40 rounded-t-3xl shadow-[0_-15px_30px_rgba(234,179,8,0.15)] flex items-center justify-center relative">
                            <div className="absolute inset-0 bg-yellow-500/5 blur-[20px] rounded-t-3xl pointer-events-none" />
                            <span className="text-6xl font-black italic text-yellow-500/20">1</span>
                          </div>
                        </div>

                        {/* 3RD PLACE PODIUM STEP */}
                        <div className="flex-1 flex flex-col items-center w-full md:w-auto">
                          {thirdPlace ? (
                            <div className="text-center mb-3 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
                              <Medal className="w-8 h-8 text-amber-700 mx-auto mb-1 drop-shadow-[0_0_10px_rgba(180,83,9,0.4)]" />
                              <h5 className="font-black text-sm uppercase text-white truncate max-w-[130px]">{thirdPlace.athlete?.fullName}</h5>
                              <p className="text-[10px] font-black text-slate-400 font-mono mt-0.5">{thirdPlace.score} PTS</p>
                            </div>
                          ) : (
                            <div className="text-slate-700 text-[10px] font-bold uppercase mb-4">Empty</div>
                          )}
                          <div className="w-full md:w-36 h-20 bg-gradient-to-t from-slate-950 to-slate-800 border-t border-l border-r border-slate-700/60 rounded-t-2xl shadow-inner flex items-center justify-center relative">
                            <span className="text-3xl font-black italic text-amber-800/40">3</span>
                          </div>
                        </div>

                      </div>
                    </div>
                  )}

                  {/* SEACHABLE REMAINING STANDINGS */}
                  {leaderboardData?.results?.length > 0 && (
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-slate-850 pt-8">
                        <h4 className="text-sm font-black uppercase tracking-wider text-slate-400">COMPLETE STANDINGS REGISTRY</h4>
                        
                        <div className="relative w-full sm:w-64">
                          <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-550" />
                          <input 
                            type="text"
                            placeholder="SEARCH STANDINGS..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-850 text-[10px] font-semibold tracking-wider text-white uppercase placeholder-slate-750 focus:outline-none focus:border-purple-500"
                          />
                        </div>
                      </div>

                      <div className="border border-slate-850 rounded-2xl overflow-hidden bg-slate-950/20">
                        <table className="w-full text-left border-collapse">
                          <thead className="bg-slate-950 border-b border-slate-900">
                            <tr>
                              <th className="px-6 py-4 text-[9px] font-black text-slate-500 uppercase tracking-widest">RANK</th>
                              <th className="px-6 py-4 text-[9px] font-black text-slate-500 uppercase tracking-widest">ATHLETE</th>
                              <th className="px-6 py-4 text-[9px] font-black text-slate-500 uppercase tracking-widest">SCORE</th>
                              <th className="px-6 py-4 text-[9px] font-black text-slate-500 uppercase tracking-widest">AWARDED MEDAL</th>
                              <th className="px-6 py-4 text-[9px] font-black text-slate-500 uppercase tracking-widest">REMARK</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-900/60 font-semibold text-xs uppercase tracking-wider">
                            {leaderboardData?.results
                              .filter(r => r.athlete?.fullName?.toLowerCase().includes(searchQuery.toLowerCase()))
                              .map((res) => (
                                <tr key={res._id} className="hover:bg-slate-900/30 transition duration-150">
                                  <td className="px-6 py-4 font-mono font-black text-slate-400">#{res.rank}</td>
                                  <td className="px-6 py-4 font-black text-white">{res.athlete?.fullName || 'N/A'}</td>
                                  <td className="px-6 py-4 font-mono font-black text-purple-400">{res.score} PTS</td>
                                  <td className="px-6 py-4">
                                    <span className={`text-[8px] font-black px-2 py-0.5 rounded tracking-widest uppercase border ${
                                      res.medal === 'Gold' ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400' :
                                      res.medal === 'Silver' ? 'bg-slate-300/10 border-slate-300/20 text-slate-200' :
                                      res.medal === 'Bronze' ? 'bg-amber-700/10 border-amber-700/20 text-amber-500' :
                                      'bg-slate-800/10 border-slate-800/20 text-slate-500'
                                    }`}>
                                      {res.medal}
                                    </span>
                                  </td>
                                  <td className="px-6 py-4 text-[10px] text-slate-450 italic lowercase first-letter:uppercase">{res.remark || 'No remark'}</td>
                                </tr>
                              ))
                            }
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
