import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ShieldCheck, ShieldAlert, Award, Calendar, Trophy, ChevronLeft, MapPin } from 'lucide-react';

export default function VerifyCertificate() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const verify = async () => {
      try {
        const res = await axios.get(`/api/certificates/verify/${id}`);
        setData(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Certificate verification critical failure.');
      } finally {
        setLoading(false);
      }
    };
    verify();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white font-game select-none">
        <div className="flex flex-col items-center gap-4 animate-pulse">
          <Award className="w-12 h-12 text-game-cyan animate-spin-slow" />
          <p className="font-semibold uppercase tracking-widest text-[10px] text-game-cyan">Decrypting Certification Records...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-game-dark text-white px-6 py-32 relative overflow-hidden cyber-grid select-none flex items-center justify-center">
      
      {/* Background Neon Elements */}
      <div className="absolute w-120 h-120 bg-game-cyan/5 blur-[120px] rounded-full -top-40 -left-40 pointer-events-none" />
      <div className="absolute w-120 h-120 bg-game-volt/5 blur-[120px] rounded-full bottom-0 right-0 pointer-events-none" />

      <div className="max-w-md w-full relative z-10">
        
        {error ? (
          /* FAILURE HUD */
          <div className="bg-game-card border border-rose-500/35 p-8 rounded-[2.5rem] shadow-[0_0_50px_rgba(239,68,68,0.2)] text-center relative scanlines">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-rose-500 to-transparent" />
            
            <div className="inline-flex p-4 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-500 mb-6 animate-pulse">
              <ShieldAlert size={48} />
            </div>

            <h1 className="text-3xl font-black italic uppercase tracking-tighter text-white mb-2">VERIFICATION FAILED</h1>
            <p className="text-[9px] text-rose-455 font-black uppercase tracking-[0.25em] mb-6">INVALID SECURE SIGNATURE HASH</p>
            
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider leading-relaxed border-t border-slate-900 pt-6 mb-8">
              The credentials or ID parsed do not match any verified athlete registries in the database. Ensure the certificate is genuine.
            </p>

            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-slate-450 hover:text-white text-[10px] font-black uppercase tracking-widest transition"
            >
              <ChevronLeft size={14} /> Back to Lobby
            </Link>
          </div>
        ) : (
          /* SECURE HOLO VERIFIED HUD */
          <div className="bg-game-card border border-game-volt/35 p-8 rounded-[2.5rem] shadow-[0_0_50px_rgba(204,255,0,0.2)] relative scanlines">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-volt to-transparent" />

            <div className="text-center mb-8 border-b border-slate-900 pb-6">
              <div className="inline-flex p-4 rounded-full bg-game-volt/10 border border-game-volt/25 text-game-volt mb-4 shadow-[0_0_20px_rgba(204,255,0,0.25)]">
                <ShieldCheck size={48} />
              </div>
              <h1 className="text-3xl font-black italic uppercase tracking-tighter text-white">SECURELY VERIFIED</h1>
              <p className="text-[9px] text-game-volt font-black uppercase tracking-[0.25em] mt-1">DYNAMIC LEAGUE CERTIFICATION</p>
            </div>

            {/* Verification Roster Info */}
            <div className="space-y-4 font-semibold text-xs uppercase tracking-wider text-slate-400">
              <div className="flex justify-between border-b border-slate-900 pb-2">
                <span>Athlete Player:</span>
                <span className="text-white font-black">{data.athleteName}</span>
              </div>
              
              <div className="flex justify-between border-b border-slate-900 pb-2">
                <span>Category Class:</span>
                <span className="text-game-cyan font-black">{data.category}</span>
              </div>

              <div className="flex justify-between border-b border-slate-900 pb-2">
                <span>Age Group:</span>
                <span className="text-white font-black">{data.ageGroup}</span>
              </div>

              <div className="flex justify-between border-b border-slate-900 pb-2">
                <span>Representing State:</span>
                <span className="text-white font-black">{data.state}</span>
              </div>

              <div className="flex justify-between border-b border-slate-900 pb-2">
                <span>Representing Club:</span>
                <span className="text-white font-black">{data.clubName}</span>
              </div>

              <div className="flex justify-between border-b border-slate-900 pb-2">
                <span>System Status:</span>
                <span className="text-game-volt font-black">ACTIVE MEMBER</span>
              </div>

              <div className="flex justify-between pb-1">
                <span>Registered On:</span>
                <span className="text-slate-300 font-bold">{new Date(data.registeredAt).toLocaleDateString('en-IN')}</span>
              </div>
            </div>

            <div className="text-[7px] text-center text-slate-600 font-bold uppercase tracking-[0.3em] border-t border-slate-900 pt-6 mt-6">
              verifiable digital certificate seal id: {id.toUpperCase()}
            </div>

            <div className="mt-8 text-center">
              <Link 
                to="/" 
                className="inline-flex items-center gap-2 text-slate-450 hover:text-white text-[10px] font-black uppercase tracking-widest transition"
              >
                <ChevronLeft size={14} /> Back to Lobby
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
