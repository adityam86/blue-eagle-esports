import { useState, useEffect } from 'react';
import axios from 'axios';
import { Award, Download, Loader2, Zap, Lock } from 'lucide-react';

export default function MyCertificates() {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        const res = await axios.get('/api/registration/progress', {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        
        if (res.data && res.data.registrationStatus === 'approved') {
          setCertificates([
            {
              id: res.data._id,
              title: 'Certificate of Participation',
              date: new Date().toLocaleDateString(),
              competitionName: 'State Level Tournament'
            }
          ]);
        }
      } catch (err) {
        console.error('Failed to fetch certificates', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCertificates();
  }, []);

  const handleDownload = async (certId) => {
    try {
      const res = await axios.post('/api/certificates/generate', 
        { registrationId: certId, medal: 'Participant' },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
      
      if (res.data.success && res.data.certificateUrl) {
        const url = `http://localhost:5000${res.data.certificateUrl}`;
        window.open(url, '_blank');
      }
    } catch (error) {
      alert('Failed to download certificate. Please try again later.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-10 h-10 text-yellow-500 animate-spin" />
          <p className="font-semibold uppercase tracking-wider text-xs text-slate-500">Unlocking Vault...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8 relative overflow-hidden">
      <div className="absolute w-120 h-120 bg-blue-500/5 blur-[120px] rounded-full -top-40 -left-40"></div>
      <div className="absolute w-120 h-120 bg-yellow-500/5 blur-[120px] rounded-full -bottom-40 -right-40"></div>

      <div className="max-w-5xl mx-auto relative z-10 py-12">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-850 text-yellow-500 font-semibold text-xs uppercase tracking-widest mb-6">
            <Award size={14} className="animate-pulse" /> My Achievements Vault
          </div>
          <h1 className="text-5xl font-black tracking-tight mb-4 uppercase">
            TROPHY ROOM
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-base">
            Review and download your official game certificates, unlocked medals, and participation plaques.
          </p>
        </div>

        {certificates.length === 0 ? (
          <div className="bg-slate-900/40 backdrop-blur-md border border-slate-850 rounded-[2.5rem] p-16 text-center max-w-2xl mx-auto shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-slate-950 border border-slate-850 flex items-center justify-center text-slate-700 mx-auto mb-6">
              <Lock className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight text-slate-400">No Accolades Unlocked Yet</h3>
            <p className="text-slate-500 text-sm mt-3 leading-relaxed">
              Trophies and certificates will appear here once your character license is approved and matching competitions conclude.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className="bg-linear-to-b from-yellow-500/10 via-slate-900/60 to-slate-950 border border-yellow-500/30 rounded-[2.5rem] p-8 shadow-xl hover:border-yellow-500/60 hover:shadow-yellow-500/5 transition-all duration-300 relative overflow-hidden group"
              >
                {/* Large Background Icon Overlay */}
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Award className="w-32 h-32 text-yellow-500" />
                </div>

                <div className="relative z-10 flex flex-col justify-between h-full min-h-[220px]">
                  <div>
                    {/* Icon Badge */}
                    <div className="w-12 h-12 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 rounded-2xl flex items-center justify-center mb-6">
                      <Award className="w-6 h-6" />
                    </div>
                    
                    {/* Details */}
                    <h3 className="text-xl font-black uppercase tracking-tight mb-2 text-white group-hover:text-yellow-400 transition-colors leading-tight">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-bold text-slate-450 uppercase tracking-wide mb-4">
                      {cert.competitionName}
                    </p>
                  </div>

                  <div>
                    <div className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-6">
                      Issued: {cert.date}
                    </div>
                    
                    {/* Action button */}
                    <button
                      onClick={() => handleDownload(cert.id)}
                      className="w-full flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-black text-xs uppercase tracking-widest py-4 rounded-xl transition shadow-lg shadow-yellow-500/10 hover:shadow-yellow-500/20"
                      style={{ color: "#000" }} // Deep premium black contrast
                    >
                      <Download className="w-4 h-4" /> Download PDF
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
