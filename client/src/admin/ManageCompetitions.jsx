import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { 
  Plus, Edit2, Trash2, X, Trophy, Zap, Shield, 
  Calendar, MapPin, IndianRupee, Award, Medal, Trash 
} from 'lucide-react';

export default function ManageCompetitions() {
  const [competitions, setCompetitions] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // General CRUD modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingComp, setEditingComp] = useState(null);
  
  // Results score entries state
  const [isResultsModalOpen, setIsResultsModalOpen] = useState(false);
  const [selectedComp, setSelectedComp] = useState(null);
  const [allAthletes, setAllAthletes] = useState([]);
  const [leaderboardEntries, setLeaderboardEntries] = useState([]);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    ageGroup: 'Open',
    category: 'Beginner',
    sport: 'General',
    venue: '',
    date: '',
    registrationDeadline: '',
    fees: { amount: 0, currency: 'INR' },
    status: 'upcoming'
  });

  const config = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };

  const fetchCompetitions = async () => {
    try {
      const res = await axios.get('/api/competitions/admin', config);
      setCompetitions(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCompetitions();
  }, []);

  const handleOpenModal = (comp = null) => {
    if (comp) {
      setEditingComp(comp);
      setFormData({
        name: comp.name,
        description: comp.description || '',
        ageGroup: comp.ageGroup,
        category: comp.category,
        sport: comp.sport || 'General',
        venue: comp.venue || '',
        date: new Date(comp.date).toISOString().split('T')[0],
        registrationDeadline: new Date(comp.registrationDeadline).toISOString().split('T')[0],
        fees: { amount: comp.fees?.amount || 0, currency: 'INR' },
        status: comp.status
      });
    } else {
      setEditingComp(null);
      setFormData({
        name: '', description: '', ageGroup: 'Open', category: 'Beginner',
        sport: 'General', venue: '', date: '', registrationDeadline: '',
        fees: { amount: 0, currency: 'INR' }, status: 'upcoming'
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...formData };

      if (editingComp) {
        await axios.put(`/api/competitions/${editingComp._id}`, payload, config);
        toast.success('Tournament deck updated successfully!');
      } else {
        await axios.post('/api/competitions', payload, config);
        toast.success('New match bracket generated successfully!');
      }
      setIsModalOpen(false);
      fetchCompetitions();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error saving competition');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this competition?')) {
      try {
        await axios.delete(`/api/competitions/${id}`, config);
        toast.success('Competition removed from records.');
        fetchCompetitions();
      } catch {
        toast.error('Failed to delete competition');
      }
    }
  };

  // ==========================================
  // RESULTS LEADERS SCORING MANAGEMENT
  // ==========================================
  const handleOpenResultsModal = async (comp) => {
    setSelectedComp(comp);
    setIsResultsModalOpen(true);
    
    // Map existing scores if they exist
    if (comp.results && comp.results.length > 0) {
      setLeaderboardEntries(comp.results.map(r => ({
        athleteId: r.athlete || '',
        score: r.score || 0,
        rank: r.rank || 1,
        medal: r.medal || 'None',
        remark: r.remark || ''
      })));
    } else {
      setLeaderboardEntries([]);
    }

    try {
      // Fetch all registered/approved athletes in the system
      const res = await axios.get('/api/registration/all', config);
      setAllAthletes(res.data || []);
    } catch (err) {
      toast.error('Failed to load system athletes.');
    }
  };

  const handleAddEntry = () => {
    setLeaderboardEntries([
      ...leaderboardEntries,
      { athleteId: '', score: 0, rank: leaderboardEntries.length + 1, medal: 'None', remark: '' }
    ]);
  };

  const handleRemoveEntry = (index) => {
    setLeaderboardEntries(leaderboardEntries.filter((_, i) => i !== index));
  };

  const handleEntryChange = (index, field, value) => {
    const updated = [...leaderboardEntries];
    updated[index][field] = value;
    setLeaderboardEntries(updated);
  };

  const handleSubmitResults = async (e) => {
    e.preventDefault();
    
    // Validate that all entries have selected an athlete
    if (leaderboardEntries.some(e => !e.athleteId)) {
      toast.error('Please assign a verified athlete for all score logs!');
      return;
    }

    try {
      const res = await axios.post(`/api/competitions/${selectedComp._id}/results`, {
        results: leaderboardEntries
      }, config);

      if (res.data.success) {
        toast.success('Live scores & podium updated successfully!');
        setIsResultsModalOpen(false);
        fetchCompetitions();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit scoreboard.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] bg-game-dark flex flex-col justify-center items-center text-white relative overflow-hidden font-game">
        <div className="absolute inset-0 cyber-grid opacity-10" />
        <div className="relative z-10 flex flex-col items-center">
          <Zap className="w-10 h-10 text-game-cyan animate-bounce mb-4" />
          <h2 className="text-sm font-black tracking-[0.25em] text-game-cyan uppercase">
            SYNCING TOURNAMENT HUD...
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
            <Trophy className="w-4 h-4 text-game-cyan animate-pulse" />
            <span className="text-[9px] font-black tracking-widest text-game-cyan uppercase">
              TOURNAMENT BRACKETS // MATCHMAKER COMMAND
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black italic tracking-tighter uppercase leading-none">
            MANAGE
            <span className="block text-transparent bg-gradient-to-r from-game-cyan via-white to-game-volt bg-clip-text drop-shadow-[0_0_20px_rgba(0,240,255,0.2)] mt-1">
              COMPETITIONS
            </span>
          </h1>
        </div>

        <button 
          onClick={() => handleOpenModal()} 
          className="
            bg-gradient-to-r from-game-volt to-game-cyan text-black font-black
            uppercase tracking-widest italic text-xs py-3.5 px-6 rounded-xl shimmer-glint transition-all duration-300
            hover:shadow-[0_0_20px_rgba(204,255,0,0.3)] hover:scale-[1.02] active:scale-95 cursor-pointer flex items-center gap-2
          "
          style={{ clipPath: "polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)" }}
        >
          <Plus size={16} /> Add Competition
        </button>
      </div>

      {/* Competitions Table Grid */}
      <div className="bg-game-card/90 border border-slate-800 rounded-[2rem] overflow-hidden shadow-2xl relative z-10 scanlines">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-cyan to-transparent" />

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse select-none">
            <thead className="bg-slate-950/60 border-b border-slate-900">
              <tr>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Name & Details</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Date & Venue</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Category Class</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Buy-In Fee</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Queue Status</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/60 font-semibold text-xs uppercase tracking-wider">
              {competitions.map((comp) => (
                <tr key={comp._id} className="hover:bg-slate-900/40 transition duration-300">
                  <td className="px-8 py-5">
                    <p className="font-black text-white text-sm">{comp.name}</p>
                    <p className="text-[9px] text-game-cyan font-bold tracking-widest uppercase mt-0.5">{comp.sport}</p>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-1 text-slate-300">
                      <Calendar size={12} className="text-slate-500" />
                      <span>{new Date(comp.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-slate-500 font-bold mt-1 tracking-wider">
                      <MapPin size={10} className="text-slate-600" />
                      <span>{comp.venue}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="bg-game-cyan/5 border border-game-cyan/20 text-game-cyan px-2 py-0.5 rounded text-[9px] font-black tracking-widest mr-2">{comp.ageGroup}</span>
                    <span className="bg-game-volt/5 border border-game-volt/20 text-game-volt px-2 py-0.5 rounded text-[9px] font-black tracking-widest">{comp.category}</span>
                  </td>
                  <td className="px-8 py-5 text-white font-black font-mono">
                    <div className="flex items-center text-game-volt">
                      <IndianRupee size={12} />
                      <span>{comp.fees?.amount}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`px-2.5 py-0.5 rounded border text-[8px] font-black uppercase tracking-widest ${
                      comp.status === 'upcoming' ? 'bg-game-volt/5 border-game-volt/20 text-game-volt' : 
                      comp.status === 'ongoing' ? 'bg-game-cyan/5 border-game-cyan/20 text-game-cyan' : 
                      comp.status === 'completed' ? 'bg-purple-650/20 border-purple-555 text-purple-400' :
                      'bg-slate-955 border border-slate-850 text-slate-550'
                    }`}>
                      {comp.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-center space-x-3 flex items-center justify-center gap-3">
                    <button 
                      onClick={() => handleOpenResultsModal(comp)} 
                      className="text-slate-500 hover:text-game-volt transition duration-300 cursor-pointer"
                      title="Record Leaders & Standings"
                    >
                      <Trophy size={16} />
                    </button>
                    <button 
                      onClick={() => handleOpenModal(comp)} 
                      className="text-slate-500 hover:text-game-cyan transition duration-300 cursor-pointer"
                      title="Edit Match Details"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => handleDelete(comp._id)} 
                      className="text-slate-500 hover:text-game-crimson transition duration-300 cursor-pointer"
                      title="Delete Tournament"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {competitions.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-8 py-12 text-center text-slate-500 relative">
                    <Trophy className="w-10 h-10 text-slate-800 mx-auto mb-3 animate-bounce" />
                    <span className="text-sm font-black tracking-widest uppercase">NO TOURNAMENTS REGISTERED IN TELEMETRY</span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dynamic Results Scoring Modal */}
      {isResultsModalOpen && selectedComp && (
        <div className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4 backdrop-blur-md">
          <div className="bg-game-card border border-purple-500/35 rounded-[2.5rem] w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl relative scanlines">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-pulse" />

            {/* Header */}
            <div className="px-8 py-5 border-b border-slate-900 flex justify-between items-center bg-slate-950/40">
              <div>
                <h2 className="text-xl font-black italic tracking-tighter uppercase text-white">
                  RECORD TOURNAMENT RESULTS & LIVE STANDINGS
                </h2>
                <p className="text-[9px] text-purple-400 font-black uppercase tracking-widest mt-1">LOBBY MATCH: {selectedComp.name}</p>
              </div>
              <button onClick={() => setIsResultsModalOpen(false)} className="text-slate-500 hover:text-white transition cursor-pointer"><X size={20}/></button>
            </div>

            {/* Modal Body */}
            <div className="p-8 overflow-y-auto flex-1 space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-slate-900">
                <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Configure medal distributions, score points, and custom remarks below.</p>
                <button 
                  type="button"
                  onClick={handleAddEntry}
                  className="px-4 py-2 border border-purple-500/40 hover:border-purple-500 bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 hover:text-white text-[10px] font-black uppercase tracking-widest italic rounded-lg transition"
                >
                  + Add Standings Row
                </button>
              </div>

              {leaderboardEntries.length === 0 ? (
                <div className="text-center py-16">
                  <Medal className="w-12 h-12 text-slate-800 mx-auto mb-4 animate-bounce" />
                  <h4 className="text-sm font-black uppercase tracking-tight text-slate-500">NO STANDINGS ENTRIES REGISTERED</h4>
                  <p className="text-slate-655 text-[9px] uppercase tracking-widest font-black mt-1">Click the top right button to append scoring entries.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {leaderboardEntries.map((entry, index) => (
                    <div 
                      key={index} 
                      className="grid grid-cols-12 gap-4 bg-slate-950/80 p-4 rounded-2xl border border-slate-900 items-center animate-in slide-in-from-top-1 duration-200"
                    >
                      {/* Rank Selection */}
                      <div className="col-span-2">
                        <label className="block text-[8px] font-black uppercase text-slate-500 tracking-wider mb-1">Rank</label>
                        <input 
                          type="number"
                          min="1"
                          required
                          value={entry.rank}
                          onChange={(e) => handleEntryChange(index, 'rank', Number(e.target.value))}
                          className="w-full bg-slate-900 border border-slate-850 p-2.5 rounded-lg outline-none text-xs font-black font-mono text-white"
                        />
                      </div>

                      {/* Athlete Dropdown Selection */}
                      <div className="col-span-3">
                        <label className="block text-[8px] font-black uppercase text-slate-500 tracking-wider mb-1">Select Athlete</label>
                        <select
                          required
                          value={entry.athleteId}
                          onChange={(e) => handleEntryChange(index, 'athleteId', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-850 p-2.5 rounded-lg outline-none text-xs font-semibold uppercase tracking-wider text-white cursor-pointer"
                        >
                          <option value="">-- Choose Athlete --</option>
                          {allAthletes.map(a => (
                            <option key={a._id} value={a._id} className="bg-game-dark">{a.fullName}</option>
                          ))}
                        </select>
                      </div>

                      {/* Score Points Input */}
                      <div className="col-span-2">
                        <label className="block text-[8px] font-black uppercase text-slate-500 tracking-wider mb-1">Score (Pts)</label>
                        <input 
                          type="number"
                          min="0"
                          required
                          value={entry.score}
                          onChange={(e) => handleEntryChange(index, 'score', Number(e.target.value))}
                          className="w-full bg-slate-900 border border-slate-850 p-2.5 rounded-lg outline-none text-xs font-black font-mono text-purple-400"
                        />
                      </div>

                      {/* Medal Award Selector */}
                      <div className="col-span-2">
                        <label className="block text-[8px] font-black uppercase text-slate-500 tracking-wider mb-1">Award Medal</label>
                        <select
                          value={entry.medal}
                          onChange={(e) => handleEntryChange(index, 'medal', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-850 p-2.5 rounded-lg outline-none text-xs font-black uppercase tracking-widest text-game-volt cursor-pointer"
                        >
                          {['None', 'Gold', 'Silver', 'Bronze', 'Participant'].map(m => (
                            <option key={m} value={m} className="bg-game-dark">{m}</option>
                          ))}
                        </select>
                      </div>

                      {/* Remark Context */}
                      <div className="col-span-2">
                        <label className="block text-[8px] font-black uppercase text-slate-500 tracking-wider mb-1">Remark</label>
                        <input 
                          type="text"
                          placeholder="e.g. Excellent defense"
                          value={entry.remark}
                          onChange={(e) => handleEntryChange(index, 'remark', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-850 p-2.5 rounded-lg outline-none text-[10px] font-semibold text-white"
                        />
                      </div>

                      {/* Delete entry */}
                      <div className="col-span-1 text-center pt-4">
                        <button 
                          type="button"
                          onClick={() => handleRemoveEntry(index)}
                          className="text-slate-600 hover:text-game-crimson transition duration-200"
                        >
                          <Trash size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-8 py-5 border-t border-slate-900 bg-slate-950/40 flex justify-end gap-4">
              <button 
                type="button"
                onClick={() => setIsResultsModalOpen(false)} 
                className="px-6 py-3 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white font-black uppercase tracking-widest text-[10px] rounded-lg transition duration-300 cursor-pointer"
                style={{ clipPath: "polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)" }}
              >
                Cancel
              </button>
              <button 
                type="button"
                onClick={handleSubmitResults}
                className="
                  px-6 py-3 bg-gradient-to-r from-game-volt to-purple-650 text-white font-black
                  uppercase tracking-widest italic text-[10px] rounded-lg shimmer-glint transition-all duration-300
                  hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:scale-[1.02] active:scale-95 cursor-pointer
                "
                style={{ clipPath: "polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)" }}
              >
                PUBLISH SCOREBOARD 🏆
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Futuristic Telemetry Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-md">
          <div className="bg-game-card border border-slate-800 rounded-[2.5rem] w-full max-w-2xl max-h-[95vh] flex flex-col overflow-hidden shadow-2xl relative scanlines animate-in zoom-in-95 duration-200">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-cyan to-transparent animate-pulse" />
            
            {/* Modal Header */}
            <div className="px-8 py-5 border-b border-slate-900 flex justify-between items-center bg-slate-950/40">
              <h2 className="text-xl font-black italic tracking-tighter uppercase text-white">
                {editingComp ? 'EDIT TOURNAMENT DECK' : 'GENERATE MATCH BRACKET'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-white transition cursor-pointer"><X size={20}/></button>
            </div>
            
            {/* Modal Body */}
            <div className="p-8 overflow-y-auto flex-1">
              <form id="comp-form" onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  
                  <div className="col-span-2">
                    <label className="block text-[10px] font-black uppercase text-slate-500 tracking-widest mb-1.5">Competition Name *</label>
                    <input 
                      required 
                      value={formData.name} 
                      onChange={e => setFormData({...formData, name: e.target.value})} 
                      className="w-full bg-slate-950 border border-slate-800 p-3.5 rounded-xl outline-none focus:border-game-cyan focus:shadow-[0_0_15px_rgba(0,240,255,0.1)] text-xs font-semibold uppercase tracking-wider text-white" 
                    />
                  </div>
                  
                  <div>
                    <label className="block text-[10px] font-black uppercase text-slate-500 tracking-widest mb-1.5">Sport Class *</label>
                    <input 
                      required 
                      value={formData.sport} 
                      onChange={e => setFormData({...formData, sport: e.target.value})} 
                      className="w-full bg-slate-950 border border-slate-800 p-3.5 rounded-xl outline-none focus:border-game-cyan focus:shadow-[0_0_15px_rgba(0,240,255,0.1)] text-xs font-semibold uppercase tracking-wider text-white" 
                    />
                  </div>
                  
                  <div>
                    <label className="block text-[10px] font-black uppercase text-slate-500 tracking-widest mb-1.5">Venue Location *</label>
                    <input 
                      required 
                      value={formData.venue} 
                      onChange={e => setFormData({...formData, venue: e.target.value})} 
                      className="w-full bg-slate-950 border border-slate-800 p-3.5 rounded-xl outline-none focus:border-game-cyan focus:shadow-[0_0_15px_rgba(0,240,255,0.1)] text-xs font-semibold uppercase tracking-wider text-white" 
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-black uppercase text-slate-500 tracking-widest mb-1.5">Kickoff Event Date *</label>
                    <input 
                      type="date" 
                      required 
                      value={formData.date} 
                      onChange={e => setFormData({...formData, date: e.target.value})} 
                      className="w-full bg-slate-950 border border-slate-800 p-3.5 rounded-xl outline-none focus:border-game-cyan focus:shadow-[0_0_15px_rgba(0,240,255,0.1)] text-xs font-semibold uppercase tracking-wider text-white" 
                    />
                  </div>
                  
                  <div>
                    <label className="block text-[10px] font-black uppercase text-slate-500 tracking-widest mb-1.5">Registration Deadline *</label>
                    <input 
                      type="date" 
                      required 
                      value={formData.registrationDeadline} 
                      onChange={e => setFormData({...formData, registrationDeadline: e.target.value})} 
                      className="w-full bg-slate-950 border border-slate-800 p-3.5 rounded-xl outline-none focus:border-game-cyan focus:shadow-[0_0_15px_rgba(0,240,255,0.1)] text-xs font-semibold uppercase tracking-wider text-white" 
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-black uppercase text-slate-500 tracking-widest mb-1.5">Age Group *</label>
                    <select 
                      value={formData.ageGroup} 
                      onChange={e => setFormData({...formData, ageGroup: e.target.value})} 
                      className="w-full bg-slate-950 border border-slate-800 p-3.5 rounded-xl outline-none focus:border-game-cyan text-xs font-semibold uppercase tracking-wider text-white cursor-pointer"
                    >
                      {['U-8', 'U-10', 'U-12', 'U-14', 'U-16', 'U-18', 'Open', 'Senior'].map(g => <option key={g} value={g} className="bg-game-dark">{g}</option>)}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-[10px] font-black uppercase text-slate-500 tracking-widest mb-1.5">Category Class *</label>
                    <select 
                      value={formData.category} 
                      onChange={e => setFormData({...formData, category: e.target.value})} 
                      className="w-full bg-slate-950 border border-slate-800 p-3.5 rounded-xl outline-none focus:border-game-cyan text-xs font-semibold uppercase tracking-wider text-white cursor-pointer"
                    >
                      {['Beginner', 'Intermediate', 'Advanced'].map(c => <option key={c} value={c} className="bg-game-dark">{c}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black uppercase text-slate-500 tracking-widest mb-1.5">Buy-In Entry Fee (₹) *</label>
                    <input 
                      type="number" 
                      min="0" 
                      required 
                      value={formData.fees.amount} 
                      onChange={e => setFormData({...formData, fees: { amount: e.target.value, currency: 'INR' }})} 
                      className="w-full bg-slate-950 border border-slate-800 p-3.5 rounded-xl outline-none focus:border-game-cyan focus:shadow-[0_0_15px_rgba(0,240,255,0.1)] text-xs font-semibold uppercase tracking-wider text-white" 
                    />
                  </div>
                  
                  <div>
                    <label className="block text-[10px] font-black uppercase text-slate-500 tracking-widest mb-1.5">Queue Status</label>
                    <select 
                      value={formData.status} 
                      onChange={e => setFormData({...formData, status: e.target.value})} 
                      className="w-full bg-slate-950 border border-slate-800 p-3.5 rounded-xl outline-none focus:border-game-cyan text-xs font-semibold uppercase tracking-wider text-white cursor-pointer"
                    >
                      {['upcoming', 'ongoing', 'completed', 'cancelled'].map(s => <option key={s} value={s} className="bg-game-dark">{s}</option>)}
                    </select>
                  </div>

                </div>
              </form>
            </div>
            
            {/* Modal Footer */}
            <div className="px-8 py-5 border-t border-slate-900 bg-slate-950/40 flex justify-end gap-4">
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="px-6 py-3 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white font-black uppercase tracking-widest text-[10px] rounded-lg transition duration-300 cursor-pointer"
                style={{ clipPath: "polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)" }}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                form="comp-form" 
                className="
                  px-6 py-3 bg-gradient-to-r from-game-volt to-game-cyan text-black font-black
                  uppercase tracking-widest italic text-[10px] rounded-lg shimmer-glint transition-all duration-300
                  hover:shadow-[0_0_15px_rgba(204,255,0,0.3)] hover:scale-[1.02] active:scale-95 cursor-pointer
                "
                style={{ clipPath: "polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)" }}
              >
                {editingComp ? 'SAVE BRACKET' : 'GENERATE MATCH'}
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
