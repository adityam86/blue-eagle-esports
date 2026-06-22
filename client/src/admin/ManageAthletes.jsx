import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Filter, CheckCircle, XCircle, FileText, X, Download, Shield, Trophy, Zap, Sparkles } from 'lucide-react';

export default function ManageAthletes() {
  const [athletes, setAthletes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [selectedAthlete, setSelectedAthlete] = useState(null);

  const fetchAthletes = async () => {
    try {
      const res = await axios.get('/api/registration/all', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setAthletes(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAthletes();
  }, []);

  const updateDocumentStatus = async (profileId, documentType, status, remark = '') => {
    try {
      await axios.put('/api/registration/document-status', {
        profileId, documentType, status, remark
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      
      fetchAthletes();
      
      if (selectedAthlete && selectedAthlete._id === profileId) {
        setSelectedAthlete(prev => ({
          ...prev,
          documents: prev.documents.map(d => 
            d.documentType === documentType ? { ...d, status, remark } : d
          )
        }));
      }
    } catch (err) {
      alert('Failed to update document status');
    }
  };

  const filteredAthletes = athletes.filter(ath => {
    const matchesSearch = ath.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          ath.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || ath.registrationStatus === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const exportToCSV = () => {
    const headers = ['Name', 'Email', 'Mobile', 'Age', 'Gender', 'City', 'State', 'Age Group', 'Category', 'Events', 'Status', 'Date Registered'];
    const rows = filteredAthletes.map(ath => [
      ath.fullName,
      ath.email,
      ath.mobile,
      ath.age,
      ath.gender,
      ath.city,
      ath.state,
      ath.ageGroup,
      ath.category,
      (ath.events || []).join(' | '),
      ath.registrationStatus,
      new Date(ath.createdAt).toLocaleDateString()
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(e => e.map(item => `"${item || ''}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `athletes_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const calculateOvr = (ath) => {
    const base = ath.category === "Advanced" ? 88 : ath.category === "Intermediate" ? 80 : 71;
    const nameSeed = (ath.fullName || "").length;
    return base + (nameSeed % 10);
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] bg-game-dark flex flex-col justify-center items-center text-white relative overflow-hidden font-game">
        <div className="absolute inset-0 cyber-grid opacity-10" />
        <div className="relative z-10 flex flex-col items-center">
          <Zap className="w-10 h-10 text-game-cyan animate-bounce mb-4" />
          <h2 className="text-sm font-black tracking-[0.25em] text-game-cyan uppercase">
            ESTABLISHING TELEMETRY LOBBY...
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
              ATHLETE ROSTERS // DATABASE VERIFICATION CORE
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black italic tracking-tighter uppercase leading-none">
            MANAGE
            <span className="block text-transparent bg-gradient-to-r from-game-cyan via-white to-game-volt bg-clip-text drop-shadow-[0_0_20px_rgba(0,240,255,0.2)] mt-1">
              ATHLETE SQUAD
            </span>
          </h1>
        </div>
        
        <button 
          onClick={exportToCSV} 
          className="
            bg-game-card/90 border border-slate-800 px-5 py-3 rounded-xl text-slate-300 hover:text-black 
            hover:bg-gradient-to-r hover:from-game-cyan hover:to-game-volt hover:border-transparent 
            transition-all duration-300 flex items-center gap-2 text-xs font-black uppercase tracking-wider cursor-pointer shadow-lg
          "
        >
          <Download size={14} /> Export CSV Roster
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 relative z-10">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
          <input 
            type="text" 
            placeholder="FILTER ROSTERS BY PLAYER NAME OR EMAIL..." 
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
            <option value="submitted" className="bg-game-dark text-white">Submitted (Pending)</option>
            <option value="approved" className="bg-game-dark text-white">Approved</option>
            <option value="rejected" className="bg-game-dark text-white">Rejected</option>
          </select>
        </div>
      </div>

      {/* Athletes List HUD Table */}
      <div className="bg-game-card/90 border border-slate-800 rounded-[2rem] overflow-hidden shadow-2xl relative z-10 scanlines">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-cyan to-transparent" />
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse select-none">
            <thead className="bg-slate-950/60 border-b border-slate-900">
              <tr>
                <th className="px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Athlete Details</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Demographics</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Events Class</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Uploads & Status</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Telemetry</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/60 font-semibold text-xs uppercase tracking-wider">
              {filteredAthletes.map((ath) => {
                const ovr = calculateOvr(ath);
                return (
                  <tr key={ath._id} className="hover:bg-slate-900/40 transition duration-300">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        {/* Virtual OVR tag */}
                        <div className="flex flex-col items-center justify-center bg-slate-950 border border-slate-800 w-11 h-11 rounded-lg">
                          <span className="text-game-volt font-black italic tracking-tighter text-lg leading-none">{ovr}</span>
                          <span className="text-[7px] text-slate-500 font-bold leading-none tracking-widest uppercase mt-0.5">OVR</span>
                        </div>
                        <div>
                          <p className="font-black text-white text-sm group-hover:text-game-cyan transition-colors">{ath.fullName}</p>
                          <p className="text-[9px] text-slate-500 font-bold tracking-widest uppercase mt-0.5">{ath.email} // {ath.mobile}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-slate-300">Age: {ath.age} ({ath.gender})</p>
                      <p className="text-[10px] text-slate-500 font-bold mt-0.5 tracking-wider">{ath.city}, {ath.state}</p>
                    </td>
                    <td className="px-6 py-5">
                      <span className="bg-game-cyan/5 border border-game-cyan/20 text-game-cyan px-2 py-0.5 rounded text-[10px] font-black tracking-widest mr-2">{ath.ageGroup}</span>
                      <p className="text-[9px] text-slate-500 font-bold mt-1.5 truncate max-w-[150px]">{ath.events?.join(' | ')}</p>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col gap-1.5 items-start">
                        <span className={`px-2.5 py-0.5 rounded border text-[9px] font-black uppercase tracking-widest ${
                          ath.registrationStatus === 'approved' ? 'bg-game-volt/5 border-game-volt/20 text-game-volt' : 
                          ath.registrationStatus === 'rejected' ? 'bg-game-crimson/5 border-game-crimson/20 text-game-crimson animate-pulse' : 
                          'bg-game-cyan/5 border-game-cyan/20 text-game-cyan'
                        }`}>
                          {ath.registrationStatus}
                        </span>
                        <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">{ath.documents?.length || 0} Docs Uploaded</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <button 
                        onClick={() => setSelectedAthlete(ath)}
                        className="
                          text-[10px] font-black uppercase tracking-widest italic bg-game-cyan/10 text-game-cyan 
                          hover:bg-gradient-to-r hover:from-game-cyan hover:to-game-volt hover:text-black 
                          px-4 py-2.5 rounded-lg border border-game-cyan/20 hover:border-transparent transition-all duration-300 cursor-pointer
                        "
                      >
                        VERIFY SYSTEM
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filteredAthletes.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-slate-500 relative">
                    <ShieldAlert className="w-10 h-10 text-slate-800 mx-auto mb-3 animate-bounce" />
                    <span className="text-sm font-black tracking-widest uppercase">NO ACTIVE ATHLETES LOGGED IN TELEMETRY</span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Verification Modal Vault */}
      {selectedAthlete && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-md">
          <div className="bg-game-card border border-slate-800 rounded-[2.5rem] w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl relative scanlines">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-cyan to-transparent animate-pulse" />
            
            {/* Modal Header */}
            <div className="px-8 py-5 border-b border-slate-900 flex justify-between items-center bg-slate-950/40">
              <div>
                <h2 className="text-xl font-black italic tracking-tighter uppercase text-white">DECRYPTION VERIFICATION</h2>
                <p className="text-[10px] font-black text-game-cyan uppercase tracking-widest mt-0.5">
                  {selectedAthlete.fullName} // {selectedAthlete.ageGroup} DIVISION
                </p>
              </div>
              <button onClick={() => setSelectedAthlete(null)} className="text-slate-500 hover:text-white transition cursor-pointer"><X size={20}/></button>
            </div>
            
            {/* Modal Body */}
            <div className="p-8 overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Col: Details */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-xs font-black uppercase text-game-cyan tracking-widest mb-3 border-b border-slate-900 pb-2">Athlete Details</h3>
                  <ul className="text-xs space-y-2 text-slate-400 font-semibold uppercase tracking-wider">
                    <li><span className="text-slate-500">Email:</span> <span className="text-white font-black">{selectedAthlete.email}</span></li>
                    <li><span className="text-slate-500">Mobile:</span> <span className="text-white font-black">{selectedAthlete.mobile}</span></li>
                    <li><span className="text-slate-500">DOB Group:</span> <span className="text-white font-black">{selectedAthlete.dateOfBirth ? new Date(selectedAthlete.dateOfBirth).toLocaleDateString() : 'N/A'}</span></li>
                    <li><span className="text-slate-500">Category Class:</span> <span className="text-game-volt font-black">{selectedAthlete.category}</span></li>
                    <li><span className="text-slate-500">Representing Representation:</span> <span className="text-white font-black">{selectedAthlete.stateRepresentation || "NOT SPECIFIED"}</span></li>
                    <li><span className="text-slate-500">Events Decks:</span> <span className="text-game-cyan font-black">{selectedAthlete.events?.join(' // ')}</span></li>
                  </ul>
                </div>
              </div>

              {/* Right Col: Documents */}
              <div className="space-y-4">
                <h3 className="text-xs font-black uppercase text-game-volt tracking-widest mb-3 border-b border-slate-900 pb-2">Uploaded Telemetry Documents</h3>
                
                {selectedAthlete.documents?.length === 0 ? (
                  <p className="text-xs text-slate-500 italic uppercase font-black tracking-widest">No document files uploaded in core.</p>
                ) : (
                  selectedAthlete.documents?.map(doc => (
                    <div key={doc._id} className="border border-slate-800 bg-slate-950/40 rounded-xl p-4 flex flex-col gap-3 relative overflow-hidden">
                      <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-game-cyan" />
                      
                      <div className="flex items-start justify-between pl-2">
                        <div className="flex items-center gap-3">
                          <div className="bg-slate-900 border border-slate-800 p-2 rounded-lg text-game-cyan">
                            <FileText size={18} />
                          </div>
                          <div>
                            <p className="text-xs font-black text-white uppercase tracking-wider capitalize">{doc.documentType.replace(/([A-Z])/g, ' $1').trim()}</p>
                            <a href={doc.url} target="_blank" rel="noreferrer" className="text-[10px] text-game-cyan hover:text-white hover:underline uppercase font-black tracking-widest mt-0.5 block">View File</a>
                          </div>
                        </div>
                        <span className={`px-2.5 py-0.5 rounded text-[8px] font-black uppercase tracking-widest border ${
                          doc.status === 'approved' ? 'bg-game-volt/5 border-game-volt/20 text-game-volt' :
                          doc.status === 'rejected' ? 'bg-game-crimson/5 border-game-crimson/20 text-game-crimson' : 
                          'bg-game-cyan/5 border-game-cyan/20 text-game-cyan'
                        }`}>
                          {doc.status}
                        </span>
                      </div>

                      {doc.status === 'pending' && (
                        <div className="flex items-center gap-2 mt-2 pl-2">
                          <button 
                            onClick={() => updateDocumentStatus(selectedAthlete._id, doc.documentType, 'approved')}
                            className="
                              flex-1 flex justify-center items-center gap-1 bg-game-volt/10 text-game-volt hover:bg-game-volt 
                              hover:text-black py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all duration-300 border border-game-volt/20 cursor-pointer
                            "
                          >
                            <CheckCircle size={12} /> Approve Card
                          </button>
                          <button 
                            onClick={() => {
                              const remark = prompt('Reason for rejection:');
                              if (remark) updateDocumentStatus(selectedAthlete._id, doc.documentType, 'rejected', remark);
                            }}
                            className="
                              flex-1 flex justify-center items-center gap-1 bg-game-crimson/10 text-game-crimson hover:bg-game-crimson 
                              hover:text-white py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all duration-300 border border-game-crimson/20 cursor-pointer
                            "
                          >
                            <XCircle size={12} /> Reject Card
                          </button>
                        </div>
                      )}
                      
                      {doc.remark && <p className="text-[9px] text-game-crimson bg-game-crimson/5 border border-game-crimson/20 p-2 rounded mt-1 pl-2">Remark: {doc.remark}</p>}
                    </div>
                  ))
                )}
              </div>
            </div>
            
            {/* Modal Footer */}
            <div className="px-8 py-5 border-t border-slate-900 bg-slate-950/40 flex justify-end">
              <button 
                onClick={() => setSelectedAthlete(null)} 
                className="
                  px-6 py-3 bg-gradient-to-r from-game-volt to-game-cyan text-black font-black
                  uppercase tracking-widest italic text-[10px] rounded-lg shimmer-glint transition-all duration-300
                  hover:shadow-[0_0_15px_rgba(204,255,0,0.3)] hover:scale-[1.02] active:scale-95 cursor-pointer
                "
                style={{ clipPath: "polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)" }}
              >
                Close Verification
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
