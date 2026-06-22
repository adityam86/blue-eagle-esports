import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { User, Mail, Phone, Lock, Gamepad2, ArrowLeft, Activity, Terminal, ShieldAlert } from 'lucide-react';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    role: 'athlete'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await axios.post('/api/auth/register', formData);
      navigate('/verify-otp', { state: { userId: res.data.userId, devOtp: res.data.otp } });
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'REGISTRATION DISRUPTED. PLEASE VALIDATE PROFILE DETAILS.');
    } finally {
      setLoading(false);
    }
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
                ARENA GATEWAY CORE // SYSTEM INITIALIZE
              </span>
            </div>
            <h3 className="text-2xl font-black italic tracking-tighter text-white uppercase">
              CREATE ATHLETE CARD
            </h3>
            <p className="text-[11px] text-slate-400 font-bold mt-1 uppercase tracking-wider">
              ESTABLISH YOUR DIGITAL CAREER PROFILE. REGISTER NOW TO GAIN OVR RATING AND UNLOCK TOURNAMENT MODE.
            </p>
          </div>

          {/* Central Pulsing Game Start */}
          <div className="text-center my-auto flex flex-col items-center">
            <div className="p-4 rounded-full bg-game-volt/10 border border-game-volt/35 mb-4 animate-pulse">
              <Gamepad2 className="w-10 h-10 text-game-volt" />
            </div>
            <div className="relative">
              <span className="absolute -inset-1 bg-game-cyan blur-md opacity-35 animate-ping" />
              <h2 className="relative text-3xl font-black italic tracking-wider text-game-cyan animate-pulse uppercase">
                CREATE PROFILE
              </h2>
            </div>
            <p className="text-[10px] font-black text-slate-500 tracking-[0.3em] uppercase mt-2">
              BUILDING NEW ACCOUNT PROFILE...
            </p>
          </div>

          {/* Bottom Telemetry Ticker */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-slate-950/80 border border-slate-900 p-3 rounded-xl text-center">
              <span className="text-[8px] font-bold text-slate-500 tracking-wider block">STATUS</span>
              <span className="text-xs font-black text-game-cyan">READY</span>
            </div>
            <div className="bg-slate-950/80 border border-slate-900 p-3 rounded-xl text-center">
              <span className="text-[8px] font-bold text-slate-500 tracking-wider block">ROLE DECK</span>
              <span className="text-xs font-black text-game-volt">ATHLETE</span>
            </div>
            <div className="bg-slate-950/80 border border-slate-900 p-3 rounded-xl text-center">
              <span className="text-[8px] font-bold text-slate-500 tracking-wider block">GATEWAY</span>
              <span className="text-xs font-black text-white">SECURE-v4</span>
            </div>
          </div>

        </div>
      </div>

      {/* Right Column - Translucent Cybernetic Glass Form Module */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-12 relative z-10 overflow-y-auto">
        
        {/* Slanted glow elements */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-game-cyan/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-game-volt/5 blur-[120px] pointer-events-none" />

        <div className="w-full max-w-md bg-game-card/75 border border-slate-800 rounded-3xl p-8 backdrop-blur-xl relative overflow-hidden scanlines shadow-[0_15px_40px_rgba(0,0,0,0.6)] my-8">
          {/* Cyan top horizontal light sweep line */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-cyan to-transparent" />
          
          <div className="text-center mb-6">
            <h2 className="text-3xl font-black italic tracking-tighter uppercase text-white">
              INITIALIZE CAREER
            </h2>
            <p className="text-[10px] font-black text-game-cyan tracking-[0.2em] uppercase mt-1">
              ESTABLISH LOBBY ACCOUNT ID
            </p>
          </div>

          {error && (
            <div className="bg-game-crimson/10 border border-game-crimson/30 rounded-xl p-4 mb-5 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-game-crimson shrink-0 mt-0.5 animate-bounce" />
              <p className="text-xs font-bold tracking-wide text-game-crimson uppercase">
                {error}
              </p>
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            
            {/* Full Name */}
            <div className="space-y-1">
              <label className="text-[9px] font-black tracking-widest text-slate-400 uppercase block">
                FULL NAME
              </label>
              <div className="relative group">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-game-cyan transition-colors">
                  <User className="w-4 h-4" />
                </span>
                <input
                  name="name"
                  type="text"
                  placeholder="Marcus Vane"
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="
                    w-full pl-11 pr-4 py-3 bg-slate-950/80 border border-slate-800 rounded-xl
                    text-white placeholder-slate-600 focus:outline-none focus:border-game-cyan
                    focus:shadow-[0_0_20px_rgba(0,240,255,0.15)] transition-all duration-300 font-medium text-sm
                  "
                  required
                />
              </div>
            </div>

            {/* Email Address */}
            <div className="space-y-1">
              <label className="text-[9px] font-black tracking-widest text-slate-400 uppercase block">
                EMAIL ADDRESS
              </label>
              <div className="relative group">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-game-cyan transition-colors">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  name="email"
                  type="email"
                  placeholder="marcus.vane@gmail.com"
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="
                    w-full pl-11 pr-4 py-3 bg-slate-950/80 border border-slate-800 rounded-xl
                    text-white placeholder-slate-600 focus:outline-none focus:border-game-cyan
                    focus:shadow-[0_0_20px_rgba(0,240,255,0.15)] transition-all duration-300 font-medium text-sm
                  "
                  required
                />
              </div>
            </div>

            {/* Mobile Number */}
            <div className="space-y-1">
              <label className="text-[9px] font-black tracking-widest text-slate-400 uppercase block">
                MOBILE NUMBER
              </label>
              <div className="relative group">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-game-cyan transition-colors">
                  <Phone className="w-4 h-4" />
                </span>
                <input
                  name="mobile"
                  type="tel"
                  placeholder="9876543210"
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  className="
                    w-full pl-11 pr-4 py-3 bg-slate-950/80 border border-slate-800 rounded-xl
                    text-white placeholder-slate-600 focus:outline-none focus:border-game-cyan
                    focus:shadow-[0_0_20px_rgba(0,240,255,0.15)] transition-all duration-300 font-medium text-sm
                  "
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label className="text-[9px] font-black tracking-widest text-slate-400 uppercase block">
                CREATE SECURITY KEY
              </label>
              <div className="relative group">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-game-cyan transition-colors">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  name="password"
                  type="password"
                  placeholder="••••••••••••"
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="
                    w-full pl-11 pr-4 py-3 bg-slate-950/80 border border-slate-800 rounded-xl
                    text-white placeholder-slate-600 focus:outline-none focus:border-game-cyan
                    focus:shadow-[0_0_20px_rgba(0,240,255,0.15)] transition-all duration-300 font-medium text-sm
                  "
                  required
                />
              </div>
            </div>

            {/* Select Role */}
            <div className="space-y-1">
              <label className="text-[9px] font-black tracking-widest text-slate-400 uppercase block">
                CHOOSE CAREER ROLE
              </label>
              <div className="relative group">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-game-cyan transition-colors">
                  <Activity className="w-4 h-4" />
                </span>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="
                    w-full pl-11 pr-10 py-3 bg-slate-950/80 border border-slate-800 rounded-xl
                    text-white focus:outline-none focus:border-game-cyan
                    focus:shadow-[0_0_20px_rgba(0,240,255,0.15)] transition-all duration-300 font-semibold text-sm appearance-none cursor-pointer uppercase tracking-wider
                  "
                  required
                >
                  <option value="athlete" className="bg-game-card text-white">ATHLETE SQUAD</option>
                  <option value="coach" className="bg-game-card text-white">PROFESSIONAL COACH</option>
                  <option value="admin" className="bg-game-card text-white">CLUB ADMINISTRATOR</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                  <span className="text-[10px]">▼</span>
                </div>
              </div>
            </div>

            {/* Glowing Slanted Submit Action */}
            <button
              type="submit"
              disabled={loading}
              className="
                w-full py-4 mt-2 bg-gradient-to-r from-game-volt to-game-cyan text-black font-black
                uppercase tracking-widest italic rounded-xl shimmer-glint transition-all duration-300
                shadow-[0_0_20px_rgba(204,255,0,0.3)] hover:shadow-[0_0_30px_rgba(204,255,0,0.6)]
                hover:scale-[1.02] active:scale-95 disabled:opacity-50 text-sm flex items-center justify-center gap-2
              "
              style={{ clipPath: "polygon(5% 0%, 100% 0%, 95% 100%, 0% 100%)" }}
            >
              {loading ? (
                <>
                  <Activity className="w-4 h-4 text-black animate-spin" />
                  <span>CREATING CARD...</span>
                </>
              ) : (
                <span>INITIALIZE CAREER</span>
              )}
            </button>

          </form>

          {/* Account swap referral */}
          <div className="mt-6 pt-5 border-t border-slate-800/80 text-center">
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">
              ALREADY REGISTERED?{' '}
              <Link to="/login" className="text-game-cyan font-black hover:text-game-volt transition-colors inline-flex items-center gap-1">
                LOBBY SIGN-IN <span className="text-[10px]">&gt;&gt;</span>
              </Link>
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}
