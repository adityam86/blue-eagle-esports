import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Search, Trophy, ShieldAlert, Award, RefreshCw, Zap, Shield, Sparkles } from "lucide-react";

export default function Athletes() {
  const [athletes, setAthletes] = useState([]);
  const [search, setSearch] = useState("");
  const [flippedCards, setFlippedCards] = useState({});
  const [hoveredCards, setHoveredCards] = useState({});

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/athletes")
      .then((res) => {
        setAthletes(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  const toggleFlip = (id, e) => {
    e.stopPropagation();
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleMouseEnter = (id) => {
    setHoveredCards((prev) => ({
      ...prev,
      [id]: true,
    }));
  };

  const handleMouseLeave = (id) => {
    setHoveredCards((prev) => ({
      ...prev,
      [id]: false,
    }));
  };

  const getCardTheme = (category) => {
    switch (category) {
      case "Advanced":
        return {
          bg: "bg-slate-950/95 border-game-volt/40 text-game-volt",
          badge: "bg-game-volt text-black",
          glow: "rgba(204, 255, 0, 0.35)",
          gradient: "from-amber-500 via-game-volt to-amber-300",
          label: "GOLD ELITE",
          pos: "ST",
        };
      case "Intermediate":
        return {
          bg: "bg-slate-950/95 border-game-cyan/40 text-game-cyan",
          badge: "bg-game-cyan text-black",
          glow: "rgba(0, 240, 255, 0.35)",
          gradient: "from-slate-400 via-game-cyan to-slate-200",
          label: "SILVER PRO",
          pos: "PG",
        };
      default:
        return {
          bg: "bg-slate-950/95 border-game-crimson/40 text-game-crimson",
          badge: "bg-game-crimson text-white",
          glow: "rgba(255, 0, 85, 0.35)",
          gradient: "from-amber-900 via-game-crimson to-amber-700",
          label: "BRONZE CORE",
          pos: "SPR",
        };
    }
  };

  const calculateOvr = (athlete) => {
    const base = athlete.category === "Advanced" ? 88 : athlete.category === "Intermediate" ? 80 : 71;
    const nameSeed = (athlete.name || "").length;
    return base + (nameSeed % 10);
  };

  const generateStats = (athlete) => {
    const seed = (athlete.name || "").length;
    const isAdv = athlete.category === "Advanced";
    const isInt = athlete.category === "Intermediate";
    const base = isAdv ? 85 : isInt ? 76 : 65;
    
    return [
      { name: "SPD", value: base + (seed % 12), label: "Speed" },
      { name: "STR", value: base + ((seed * 3) % 12), label: "Strength" },
      { name: "STA", value: base + ((seed * 7) % 12), label: "Stamina" },
      { name: "SKL", value: base + ((seed * 11) % 12), label: "Skill" },
      { name: "AGI", value: base + ((seed * 13) % 12), label: "Agility" },
    ];
  };

  const filteredAthletes = athletes.filter((athlete) =>
    athlete.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-game-dark text-white px-6 py-24 relative overflow-hidden cyber-grid select-none">
      
      {/* Background neon elements */}
      <div className="absolute w-120 h-120 bg-game-cyan/5 blur-[130px] rounded-full -top-40 -left-40 pointer-events-none" />
      <div className="absolute w-120 h-120 bg-game-volt/5 blur-[130px] rounded-full -bottom-40 -right-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 pt-10">
        
        {/* Title / eSports Lobby Header */}
        <div className="text-center mb-12">
          <div className="relative inline-flex items-center gap-2 mb-4 bg-slate-900 border border-game-cyan/35 px-5 py-2 rounded-xl clip-slanted shadow-[0_0_20px_rgba(0,240,255,0.15)]">
            <span className="w-2 h-2 rounded-full bg-game-cyan animate-ping shadow-[0_0_8px_#00f0ff]" />
            <span className="w-2 h-2 rounded-full bg-game-cyan absolute shadow-[0_0_8px_#00f0ff]" />
            <span className="text-[10px] font-black tracking-[0.3em] text-game-cyan uppercase">
              ATHLETE SELECTION // SYSTEM ONLINE
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none mb-4">
            CHOOSE YOUR
            <span className="block text-transparent bg-gradient-to-r from-game-cyan via-white to-game-volt bg-clip-text drop-shadow-[0_0_30px_rgba(0,240,255,0.3)] mt-2">
              PLAYER CARDS
            </span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-xs font-semibold uppercase tracking-wider leading-relaxed">
            PLACE YOUR CURSOR AUTOMATICALLY ON AN ATHLETE TO REVEAL THEIR DETAILED 3D RATING CORE SKILLS DECKS.
          </p>
        </div>

        {/* High-Tech Search Bar */}
        <div className="max-w-2xl mx-auto mb-16 relative">
          <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-500">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            placeholder="FILTER ROSTERS BY PLAYER NAME..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              w-full pl-14 pr-6 py-4.5 rounded-2xl bg-game-card/85 backdrop-blur-md 
              border border-slate-800 text-white placeholder-slate-600 focus:outline-none 
              focus:border-game-cyan focus:shadow-[0_0_25px_rgba(0,240,255,0.15)] transition-all font-semibold uppercase text-xs tracking-widest
            "
          />
        </div>

        {/* Custom Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 max-w-6xl mx-auto perspective-1000">
          {filteredAthletes.map((athlete) => {
            const theme = getCardTheme(athlete.category || "Beginner");
            const isFlipped = !!flippedCards[athlete._id] || !!hoveredCards[athlete._id];
            const ovr = calculateOvr(athlete);
            const stats = generateStats(athlete);

            return (
              <div
                key={athlete._id}
                className="relative h-[460px] w-[310px] mx-auto select-none cursor-pointer transform-style-3d transition-transform duration-500"
                onMouseEnter={() => handleMouseEnter(athlete._id)}
                onMouseLeave={() => handleMouseLeave(athlete._id)}
                onClick={(e) => toggleFlip(athlete._id, e)}
              >
                {/* 3D Inner Container */}
                <div
                  className="w-full h-full relative transition-all duration-700 ease-out"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: isFlipped ? "rotateY(180deg)" : "none",
                  }}
                >
                  
                  {/* FRONT SIDE (FUT SHIELD STYLE) */}
                  <div
                    className="absolute inset-0 w-full h-full clip-fut-card p-[2px]"
                    style={{
                      background: `linear-gradient(135deg, ${isFlipped ? "#1e293b" : theme.glow} 0%, ${theme.glow} 100%)`,
                      backfaceVisibility: "hidden",
                      filter: `drop-shadow(0 10px 15px rgba(0,0,0,0.6))`
                    }}
                  >
                    <div className={`w-full h-full clip-fut-card ${theme.bg} p-6 flex flex-col justify-between relative overflow-hidden shimmer-glint`}>
                      {/* Grid overlay */}
                      <div className="absolute inset-0 cyber-grid opacity-10" />

                      {/* Top Row - Stats and Position */}
                      <div className="flex justify-between items-start pt-2 relative z-10">
                        <div className="flex flex-col items-center leading-none">
                          <span className="text-4xl font-black italic tracking-tighter text-white">
                            {ovr}
                          </span>
                          <span className="text-[9px] font-black tracking-widest text-slate-400 mt-1 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">
                            {theme.pos}
                          </span>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="text-xl font-black italic text-slate-700">
                            #{((athlete.name || "").length * 7) % 99 || 10}
                          </span>
                          <span className={`text-[8px] px-2.5 py-0.5 mt-1 rounded font-black uppercase tracking-wider ${theme.badge}`}>
                            {theme.label}
                          </span>
                        </div>
                      </div>

                      {/* Player Image Shield Frame */}
                      <div className="my-auto flex justify-center relative">
                        <div className="w-32 h-32 rounded-full overflow-hidden border-2 bg-slate-950 flex items-center justify-center relative z-10 border-slate-900 group-hover:border-game-cyan transition-colors duration-300">
                          <img
                            src={athlete.image || `https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=800&auto=format&fit=crop`}
                            alt={athlete.name}
                            className="w-full h-full object-cover grayscale-30 contrast-125 hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        {/* Glowing platform under player portrait */}
                        <div className="absolute bottom-[-10px] w-36 h-4 bg-gradient-to-r from-transparent via-game-cyan to-transparent blur-md rounded-full -z-0 animate-pulse" />
                      </div>

                      {/* Bottom Details */}
                      <div className="relative z-10 text-center pb-2">
                        <h2 className="text-xl font-black italic uppercase tracking-tight text-white mb-2 truncate">
                          {athlete.name}
                        </h2>
                        <div className="flex justify-center gap-3 items-center">
                          <span className="text-[9px] font-black text-slate-400 bg-slate-950 px-3 py-1 rounded border border-slate-900 uppercase tracking-widest">
                            {athlete.sport || "ATHLETICS"}
                          </span>
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                          <span className="text-[10px] font-black text-game-volt uppercase tracking-widest">
                            AGE {athlete.age || 18}
                          </span>
                        </div>
                      </div>

                      {/* Flip Hint */}
                      <div className="flex justify-center items-center pb-1 relative z-10 text-[8px] font-black text-slate-500 tracking-[0.25em] uppercase">
                        <Sparkles className="w-3 h-3 text-slate-500 animate-pulse mr-1" />
                        HOVER TO FLIP RADAR
                      </div>
                    </div>
                  </div>

                  {/* BACK SIDE (FUT SHIELD STYLE METRICS RADIUS) */}
                  <div
                    className="absolute inset-0 w-full h-full clip-fut-card p-[2px]"
                    style={{
                      background: `linear-gradient(135deg, #1e293b 0%, ${theme.glow} 100%)`,
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                      filter: `drop-shadow(0 10px 15px rgba(0,0,0,0.6))`
                    }}
                  >
                    <div className="w-full h-full clip-fut-card bg-slate-950 p-6 flex flex-col justify-between relative overflow-hidden">
                      <div className="absolute inset-0 cyber-grid-dense opacity-10" />

                      {/* Back Header */}
                      <div className="flex justify-between items-center border-b border-slate-900 pb-3 relative z-10">
                        <div>
                          <h3 className="font-black italic uppercase text-sm text-white truncate max-w-[160px]">
                            {athlete.name}
                          </h3>
                          <p className="text-[8px] text-game-cyan font-black uppercase tracking-[0.2em] mt-0.5">
                            CORE STATISTICS METERS
                          </p>
                        </div>
                        <span className="text-xl font-black italic text-game-volt bg-game-volt/5 border border-game-volt/20 px-2 py-0.5 rounded">
                          OVR {ovr}
                        </span>
                      </div>

                      {/* Stats Telemetry Meters */}
                      <div className="space-y-3.5 my-auto relative z-10">
                        {stats.map((stat) => (
                          <div key={stat.name} className="space-y-1">
                            <div className="flex justify-between text-[9px] font-black uppercase tracking-wider">
                              <span className="text-slate-400">{stat.label}</span>
                              <span className="font-mono text-game-cyan">{stat.value} // 99</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-950">
                              <div
                                className="h-full bg-gradient-to-r from-game-cyan to-game-volt rounded-full transition-all duration-1000"
                                style={{ width: `${stat.value}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Card Footer Button Navigation */}
                      <div className="flex gap-4 relative z-10 pt-3 border-t border-slate-900">
                        <Link
                          to={`/athletes/${athlete._id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="
                            flex-1 text-center bg-gradient-to-r from-game-volt to-game-cyan text-black 
                            font-black text-[10px] uppercase tracking-wider italic py-3 rounded-lg 
                            shadow-lg hover:shadow-[0_0_15px_rgba(204,255,0,0.4)] transition-all duration-300
                          "
                          style={{ clipPath: "polygon(5% 0%, 100% 0%, 95% 100%, 0% 100%)" }}
                        >
                          ENTER PLAYER PRO
                        </Link>
                      </div>

                      {/* Flip Back Indicator */}
                      <div className="text-center text-[7px] font-black text-slate-500 tracking-[0.2em] uppercase pb-1">
                        CLICK OUT TO DE-FLIP
                      </div>

                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredAthletes.length === 0 && (
          <div className="text-center py-24 relative z-10">
            <ShieldAlert className="w-12 h-12 text-slate-700 mx-auto mb-4 animate-bounce" />
            <h2 className="text-2xl font-black italic tracking-tight text-slate-400 mb-2 uppercase">
              NO ATHLETE SLATE FOUND
            </h2>
            <p className="text-slate-600 text-xs font-semibold uppercase tracking-wider">
              Try searching with another name query.
            </p>
          </div>
        )}
        
      </div>
    </div>
  );
}
