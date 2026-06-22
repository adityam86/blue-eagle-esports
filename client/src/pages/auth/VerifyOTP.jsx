import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../../features/auth/authSlice';
import axios from 'axios';
import { Terminal, ShieldCheck, Activity, ShieldAlert, ArrowLeft, Key, Sparkles } from 'lucide-react';

export default function VerifyOTP() {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  // Retrieve userId and devOtp from Register navigation state
  const userId = location.state?.userId;
  const devOtp = location.state?.devOtp;

  if (!userId) {
    return (
      <div className="min-h-screen bg-game-dark flex items-center justify-center p-6 cyber-grid text-white font-game select-none">
        <div className="bg-game-card border border-game-crimson/30 p-8 rounded-3xl max-w-md w-full text-center relative scanlines shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-crimson to-transparent" />
          <ShieldAlert className="w-12 h-12 text-game-crimson mx-auto mb-4 animate-bounce" />
          <h2 className="text-2xl font-black italic tracking-tighter uppercase text-white mb-2">
            INVALID TELEMETRY
          </h2>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-6 leading-relaxed">
            Direct lobby entry is restricted. You must register an account profile or request authorization first.
          </p>
          <button 
            onClick={() => navigate('/login')} 
            className="
              px-6 py-3.5 bg-game-crimson hover:bg-red-650 text-white font-black text-xs uppercase tracking-widest italic rounded-xl
              shadow-[0_0_15px_rgba(255,0,85,0.3)] hover:scale-105 active:scale-95 transition-all duration-300
            "
            style={{ clipPath: "polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)" }}
          >
            RETURN TO LOBBY
          </button>
        </div>
      </div>
    );
  }

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await axios.post('/api/auth/verify-otp', { userId, otp });
      // Dispatch and save profile in Redux/localStorage
      dispatch(loginSuccess(res.data));
      
      // Role based portal access routing
      if (res.data.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'DECRYPTION FAILURE. PASSCODE EXPIRED OR INVALID.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-game-dark flex items-center justify-center p-6 relative overflow-hidden cyber-grid text-white font-game select-none">
      
      {/* Background neon glows */}
      <div className="absolute w-120 h-120 bg-game-cyan/5 blur-[120px] rounded-full -top-40 -left-40 pointer-events-none" />
      <div className="absolute w-120 h-120 bg-game-volt/5 blur-[120px] rounded-full -bottom-40 -right-40 pointer-events-none" />

      {/* Main Terminal Frame */}
      <div className="w-full max-w-md bg-game-card/85 border border-slate-800 rounded-3xl p-8 backdrop-blur-xl relative overflow-hidden scanlines shadow-[0_15px_40px_rgba(0,0,0,0.6)]">
        {/* Cyan top horizontal light sweep line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-cyan to-transparent" />

        <div className="text-center mb-6">
          <div className="relative inline-flex items-center gap-2 mb-4 bg-slate-900 border border-game-cyan/35 px-4 py-1.5 rounded-lg clip-slanted shadow-[0_0_15px_rgba(0,240,255,0.1)]">
            <Key className="w-3.5 h-3.5 text-game-cyan animate-pulse" />
            <span className="text-[9px] font-black tracking-[0.25em] text-game-cyan uppercase">
              DECRYPTOR MODULE // PASSCODE SECURE
            </span>
          </div>
          <h2 className="text-3xl font-black italic tracking-tighter uppercase text-white">
            VERIFY SECURITY ID
          </h2>
          <p className="text-[10px] font-black text-slate-500 tracking-[0.2em] uppercase mt-1">
            ENTER THE 6-DIGIT CORE VERIFICATION CODE
          </p>
        </div>

        {/* Development Telemetry Bypass Alert Box */}
        {devOtp && (
          <div className="bg-game-volt/10 border border-game-volt/35 rounded-2xl p-4.5 mb-6 relative overflow-hidden text-left shadow-[0_0_20px_rgba(204,255,0,0.08)] animate-pulse">
            <div className="flex items-center gap-2 mb-2.5">
              <Sparkles className="w-3.5 h-3.5 text-game-volt" />
              <span className="text-[9px] font-black text-game-volt tracking-[0.2em] uppercase">
                DEV TELEMETRY // BYPASS DECRYPT KEY
              </span>
            </div>
            <div className="flex justify-between items-center bg-slate-950/90 px-4 py-2.5 rounded-xl border border-slate-900">
              <span className="text-[10px] font-black tracking-wider text-slate-500">AUTO OTP:</span>
              <span className="text-base font-black tracking-[0.4em] font-mono text-game-volt select-all cursor-pointer">
                {devOtp}
              </span>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-game-crimson/10 border border-game-crimson/30 rounded-xl p-4 mb-5 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-game-crimson shrink-0 mt-0.5 animate-bounce" />
            <p className="text-xs font-bold tracking-wide text-game-crimson uppercase leading-relaxed">
              {error}
            </p>
          </div>
        )}

        <form onSubmit={handleVerify} className="space-y-6">
          
          <div className="space-y-1">
            <label className="text-[9px] font-black tracking-widest text-slate-400 uppercase block text-center">
              ENTER 6-DIGIT PASSCODE
            </label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="0 0 0 0 0 0"
              className="
                w-full text-center text-3xl tracking-[0.3em] font-mono py-4.5 bg-slate-950/80 border border-slate-800 rounded-xl
                text-game-cyan placeholder-slate-800 focus:outline-none focus:border-game-cyan
                focus:shadow-[0_0_25px_rgba(0,240,255,0.15)] transition-all font-black
              "
              maxLength={6}
              required
            />
          </div>

          {/* Decrypt trigger slanted action button */}
          <button
            type="submit"
            disabled={loading || otp.length < 6}
            className="
              w-full py-4 bg-gradient-to-r from-game-volt to-game-cyan text-black font-black
              uppercase tracking-widest italic rounded-xl shimmer-glint transition-all duration-300
              shadow-[0_0_20px_rgba(204,255,0,0.3)] hover:shadow-[0_0_30px_rgba(204,255,0,0.6)]
              hover:scale-[1.02] active:scale-95 disabled:opacity-50 text-xs flex items-center justify-center gap-2
            "
            style={{ clipPath: "polygon(5% 0%, 100% 0%, 95% 100%, 0% 100%)" }}
          >
            {loading ? (
              <>
                <Activity className="w-4 h-4 text-black animate-spin" />
                <span>DECRYPTING SECURE PASS...</span>
              </>
            ) : (
              <span>DECRYPT TERMINAL</span>
            )}
          </button>
        </form>

        {/* Back Link Option */}
        <div className="mt-6 pt-5 border-t border-slate-800/80 text-center">
          <Link to="/register" className="text-slate-500 font-bold text-xs uppercase tracking-widest hover:text-white transition-colors inline-flex items-center gap-1.5">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>RESTART CAREER INITIALIZATION</span>
          </Link>
        </div>

      </div>

    </div>
  );
}
