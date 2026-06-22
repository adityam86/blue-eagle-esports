import { Link } from "react-router-dom";
import { Calendar, MapPin, Trophy, Shield, Flame, Activity, Zap, Play } from "lucide-react";

export default function Competitions() {
  const publicComps = [
    {
      id: 1,
      name: "National Football Championship",
      date: "15 June 2026",
      venue: "Kolkata Stadium Arena",
      difficulty: "WORLD CLASS",
      fee: "₹1,500",
      category: "DIVISION A",
      glowColor: "rgba(0, 240, 255, 0.4)",
      borderColor: "border-game-cyan/30 hover:border-game-cyan",
      badgeColor: "bg-game-cyan/15 text-game-cyan border-game-cyan/30",
      badgeText: "text-game-cyan",
      lightColor: "bg-game-cyan"
    },
    {
      id: 2,
      name: "State Basketball Tournament",
      date: "28 July 2026",
      venue: "Salt Lake Indoor Arena",
      difficulty: "PROFESSIONAL",
      fee: "₹1,000",
      category: "CONFERENCE EAST",
      glowColor: "rgba(204, 255, 0, 0.4)",
      borderColor: "border-game-volt/30 hover:border-game-volt",
      badgeColor: "bg-game-volt/15 text-game-volt border-game-volt/30",
      badgeText: "text-game-volt",
      lightColor: "bg-game-volt"
    },
    {
      id: 3,
      name: "Blue Eagle Athletics Meet",
      date: "10 August 2026",
      venue: "Blue Eagle Sports Complex",
      difficulty: "AMATEUR LOBBY",
      fee: "₹500",
      category: "ROOKIE SERIES",
      glowColor: "rgba(255, 0, 85, 0.4)",
      borderColor: "border-game-crimson/30 hover:border-game-crimson",
      badgeColor: "bg-game-crimson/15 text-game-crimson border-game-crimson/30",
      badgeText: "text-game-crimson",
      lightColor: "bg-game-crimson"
    },
  ];

  return (
    <div className="min-h-screen bg-game-dark text-white px-6 py-24 relative overflow-hidden cyber-grid select-none">
      
      {/* Background Neon Elements */}
      <div className="absolute w-120 h-120 bg-game-cyan/5 blur-[120px] rounded-full -top-40 -left-40 pointer-events-none" />
      <div className="absolute w-120 h-120 bg-game-volt/5 blur-[120px] rounded-full bottom-0 right-0 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 pt-10">
        
        {/* Lobby Header */}
        <div className="text-center mb-16">
          <div className="relative inline-flex items-center gap-2 mb-4 bg-slate-900 border border-game-cyan/35 px-5 py-2 rounded-xl clip-slanted shadow-[0_0_20px_rgba(0,240,255,0.15)]">
            <Flame className="w-4 h-4 text-game-volt animate-pulse" />
            <span className="text-[10px] font-black tracking-[0.3em] text-game-volt uppercase">
              TOURNAMENT LOBBY // LEAGUES BRACKETS
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none mb-4">
            SELECT MATCH
            <span className="block text-transparent bg-gradient-to-r from-game-cyan via-white to-game-volt bg-clip-text drop-shadow-[0_0_30px_rgba(0,240,255,0.3)] mt-2">
              GAMEPLAY MODE
            </span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-xs font-semibold uppercase tracking-wider leading-relaxed">
            COMPETE IN ACTIVE REGISTRATION LEAGUES. SECURE YOUR SPOT IN BRACKETS AND CLIMB GLOBAL CLUB RANKS.
          </p>
        </div>

        {/* Tournament Brackets Lobby Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {publicComps.map((comp) => (
            <div
              key={comp.id}
              className={`
                bg-game-card/90 backdrop-blur-md rounded-3xl border p-8 flex flex-col justify-between 
                transition-all duration-300 hover:scale-103 group shadow-2xl relative scanlines ${comp.borderColor}
              `}
              style={{
                boxShadow: `0 10px 30px rgba(0,0,0,0.5)`,
              }}
            >
              {/* Cyan top horizontal light sweep line on hover */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-slate-700 to-transparent group-hover:via-white transition-all duration-500" />
              <div className={`absolute -right-16 -bottom-16 w-32 h-32 rounded-full blur-[60px] opacity-10 ${comp.lightColor}`} />

              <div>
                {/* Event Lobby Header Status */}
                <div className="flex justify-between items-center mb-8 relative z-10">
                  <span className={`text-[9px] font-black tracking-widest px-3 py-1 bg-slate-950 rounded border flex items-center gap-1.5 ${comp.badgeColor}`}>
                    <Shield className="w-3.5 h-3.5" />
                    {comp.category}
                  </span>
                  
                  <span className="text-[9px] font-black tracking-widest text-white bg-slate-950 px-3 py-1 rounded border border-slate-900 font-mono">
                    {comp.difficulty}
                  </span>
                </div>

                {/* Event Name */}
                <h2 className="text-2xl font-black italic uppercase tracking-tighter text-white mb-6 group-hover:text-game-cyan transition-colors leading-tight relative z-10">
                  {comp.name}
                </h2>

                {/* Details list */}
                <div className="space-y-4 text-slate-400 mb-8 font-semibold text-xs uppercase tracking-wider relative z-10 pb-4 border-b border-slate-900">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-game-cyan" />
                    <span>SCHEDULE: {comp.date}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-game-cyan" />
                    <span className="truncate max-w-[200px]">{comp.venue}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Trophy className="w-4 h-4 text-game-volt animate-pulse" />
                    <span className="text-game-volt">CHAMPIONSHIP MEDALS ACTIVE</span>
                  </div>
                </div>
              </div>

              {/* Join matches transaction actions */}
              <div className="space-y-5 relative z-10">
                <div className="flex justify-between items-center px-1">
                  <span className="text-[10px] uppercase tracking-widest text-slate-500 font-black">ENTRY TOKEN</span>
                  <span className="text-2xl font-black italic tracking-tight text-white">{comp.fee}</span>
                </div>
                <Link
                  to="/register"
                  className="
                    w-full py-4 bg-gradient-to-r from-game-volt to-game-cyan text-black font-black
                    uppercase tracking-widest italic rounded-xl shimmer-glint transition-all duration-300
                    shadow-[0_0_20px_rgba(204,255,0,0.2)] hover:shadow-[0_0_30px_rgba(204,255,0,0.5)]
                    hover:scale-[1.02] active:scale-95 text-xs flex items-center justify-center gap-1.5
                  "
                  style={{ clipPath: "polygon(5% 0%, 100% 0%, 95% 100%, 0% 100%)" }}
                >
                  <Play className="w-3.5 h-3.5 fill-black text-black shrink-0" />
                  <span>JOIN MATCH LOBBY</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
