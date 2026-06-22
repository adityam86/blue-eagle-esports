import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../../features/auth/authSlice';
import axios from 'axios';
import { Mail, Lock, Gamepad2, ArrowLeft, Activity, Terminal, ShieldAlert } from 'lucide-react';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await axios.post('/api/auth/login', formData);
      dispatch(loginSuccess(res.data));
      
      if (res.data.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'LOBBY LOGIN FAILURE. CHECK PROFILE CREDENTIALS.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-game-dark flex items-stretch text-white font-game select-none overflow-hidden relative">
      
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 cyber-grid opacity-20 z-0 pointer-events-none" />

      {/* Floating back button to return to home */}
      <Link 
        to="/" 
        className="absolute top-6 left-6 z-50 flex items-center gap-2 bg-slate-900/90 border border-slate-800 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-game-cyan hover:text-white hover:border-game-cyan transition-all duration-300"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>BACK TO HOME</span>
      </Link>

      {/* Left Column - Cinematic Sports-Art Splash Dashboard */}
      <div className="hidden lg:flex w-1/2 relative items-center justify-center overflow-hidden border-r border-slate-900 bg-black">
        {/* Splash Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-85 scale-102"
          style={{ backgroundImage: "url('/assets/auth_splash.png')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-game-dark" />
          <div className="absolute inset-0 bg-gradient-to-t from-game-dark/95 via-transparent to-game-dark/80" />
        </div>

        {/* Live HUD Telemetry Widget Overlay */}
        <div className="relative z-10 w-full max-w-lg p-8 flex flex-col justify-between h-[80vh] font-game">
          
          {/* Header HUD info */}
          <div className="bg-slate-950/80 border border-game-cyan/20 p-5 rounded-2xl backdrop-blur-md">
            <div className="flex items-center gap-2 mb-3">
              <Terminal className="w-4 h-4 text-game-cyan animate-pulse" />
              <span className="text-[10px] font-black text-game-cyan tracking-[0.2em] uppercase">
                ARENA GATEWAY CORE // v4.2.1
              </span>
            </div>
            <h3 className="text-2xl font-black italic tracking-tighter text-white uppercase">
              BLUE EAGLE ARENA
            </h3>
            <p className="text-[11px] text-slate-400 font-bold mt-1 uppercase tracking-wider">
              AUTHORISED CREDENTIAL SIGN-IN LOBBY. ACCESS ATHLETE METRICS, LEAGUE FICTURES, AND FINANCE WIDGETS.
            </p>
          </div>

          {/* Central Pulsing Game Start */}
          <div className="text-center my-auto flex flex-col items-center">
            <div className="p-4 rounded-full bg-game-cyan/10 border border-game-cyan/35 mb-4 animate-pulse">
              <Gamepad2 className="w-10 h-10 text-game-cyan" />
            </div>
            <div className="relative">
              <span className="absolute -inset-1 bg-game-volt blur-md opacity-35 animate-ping" />
              <h2 className="relative text-3xl font-black italic tracking-wider text-game-volt animate-pulse uppercase">
                PRESS START
              </h2>
            </div>
            <p className="text-[10px] font-black text-slate-500 tracking-[0.3em] uppercase mt-2">
              ESTABLISHING CONNECTION SECURE...
            </p>
          </div>

          {/* Bottom Telemetry Ticker */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-slate-950/80 border border-slate-900 p-3 rounded-xl text-center">
              <span className="text-[8px] font-bold text-slate-500 tracking-wider block">SERVER LOBBY</span>
              <span className="text-xs font-black text-game-volt">ONLINE</span>
            </div>
            <div className="bg-slate-950/80 border border-slate-900 p-3 rounded-xl text-center">
              <span className="text-[8px] font-bold text-slate-500 tracking-wider block">PING RETRY</span>
              <span className="text-xs font-black text-game-cyan">18ms</span>
            </div>
            <div className="bg-slate-950/80 border border-slate-900 p-3 rounded-xl text-center">
              <span className="text-[8px] font-bold text-slate-500 tracking-wider block">ENCRYPTION</span>
              <span className="text-xs font-black text-white">SSL-256</span>
            </div>
          </div>

        </div>
      </div>

      {/* Right Column - Translucent Cybernetic Glass Form Module */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16 relative z-10">
        
        {/* Slanted glow elements */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-game-cyan/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-game-volt/5 blur-[120px] pointer-events-none" />

        <div className="w-full max-w-md bg-game-card/75 border border-slate-800 rounded-3xl p-8 backdrop-blur-xl relative overflow-hidden scanlines shadow-[0_15px_40px_rgba(0,0,0,0.6)]">
          {/* Cyan top horizontal light sweep line */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-cyan to-transparent" />
          
          <div className="text-center mb-8">
            <h2 className="text-3xl font-black italic tracking-tighter uppercase text-white">
              INITIALIZE PROFILE
            </h2>
            <p className="text-[10px] font-black text-game-cyan tracking-[0.2em] uppercase mt-1">
              CONNECT SECURE CLIENT ID
            </p>
          </div>

          {error && (
            <div className="bg-game-crimson/10 border border-game-crimson/30 rounded-xl p-4 mb-6 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-game-crimson shrink-0 mt-0.5 animate-bounce" />
              <p className="text-xs font-bold tracking-wide text-game-crimson uppercase">
                {error}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Email field */}
            <div className="space-y-2">
              <label className="text-[10px] font-black tracking-widest text-slate-400 uppercase block">
                PROFILE EMAIL
              </label>
              <div className="relative group">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-game-cyan transition-colors">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  name="email"
                  placeholder="name@eaglesports.com"
                  onChange={handleChange}
                  className="
                    w-full pl-11 pr-4 py-4 bg-slate-950/80 border border-slate-800 rounded-xl
                    text-white placeholder-slate-600 focus:outline-none focus:border-game-cyan
                    focus:shadow-[0_0_20px_rgba(0,240,255,0.15)] transition-all duration-300 font-medium text-sm
                  "
                  required
                />
              </div>
            </div>

            {/* Password field */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-black tracking-widest text-slate-400 uppercase block">
                  SECURITY KEY
                </label>
                <Link to="/forgot-password" className="text-[10px] font-black text-game-cyan hover:text-white transition-colors uppercase tracking-wider">
                  FORGOT KEY?
                </Link>
              </div>
              <div className="relative group">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-game-cyan transition-colors">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  name="password"
                  placeholder="••••••••••••"
                  onChange={handleChange}
                  className="
                    w-full pl-11 pr-4 py-4 bg-slate-950/80 border border-slate-800 rounded-xl
                    text-white placeholder-slate-600 focus:outline-none focus:border-game-cyan
                    focus:shadow-[0_0_20px_rgba(0,240,255,0.15)] transition-all duration-300 font-medium text-sm
                  "
                  required
                />
              </div>
            </div>

            {/* Glowing Slanted Submit Action */}
            <button
              type="submit"
              disabled={loading}
              className="
                w-full py-4 bg-gradient-to-r from-game-volt to-game-cyan text-black font-black
                uppercase tracking-widest italic rounded-xl shimmer-glint transition-all duration-300
                shadow-[0_0_20px_rgba(204,255,0,0.3)] hover:shadow-[0_0_30px_rgba(204,255,0,0.6)]
                hover:scale-[1.02] active:scale-95 disabled:opacity-50 text-sm flex items-center justify-center gap-2
              "
              style={{ clipPath: "polygon(5% 0%, 100% 0%, 95% 100%, 0% 100%)" }}
            >
              {loading ? (
                <>
                  <Activity className="w-4 h-4 text-black animate-spin" />
                  <span>SYNCHRONISING...</span>
                </>
              ) : (
                <span>CONNECT PROFILE</span>
              )}
            </button>

          </form>

          {/* Account swap referral */}
          <div className="mt-8 pt-6 border-t border-slate-800/80 text-center">
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">
              NEW ATHLETE AGENT?{' '}
              <Link to="/register" className="text-game-cyan font-black hover:text-game-volt transition-colors inline-flex items-center gap-1">
                CREATE PROFILE <span className="text-[10px]">&gt;&gt;</span>
              </Link>
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}
