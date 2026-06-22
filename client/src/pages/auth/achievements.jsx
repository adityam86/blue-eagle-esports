import { Trophy, Shield, Lock, Award, Flame, Search, Sparkles, Activity } from "lucide-react";
import { useState } from "react";

const achievements = [
  {
    id: 1,
    athlete: "Rahul Sharma",
    sport: "Football",
    title: "National Football Champion",
    medal: "Gold",
    year: "2026",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1200&auto=format&fit=crop",
    unlocked: true,
  },
  {
    id: 2,
    athlete: "Aman Verma",
    sport: "Basketball",
    title: "State Basketball Winner",
    medal: "Silver",
    year: "2025",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1200&auto=format&fit=crop",
    unlocked: true,
  },
  {
    id: 3,
    athlete: "Priya Das",
    sport: "Athletics",
    title: "National Athletics Medalist",
    medal: "Bronze",
    year: "2026",
    image: "https://images.unsplash.com/photo-1483721310020-03333e577078?q=80&w=1200&auto=format&fit=crop",
    unlocked: true,
  },
  {
    id: 4,
    athlete: "Locked Player Slot",
    sport: "Tennis",
    title: "Inter-Club Single Finals",
    medal: "Gold",
    year: "2026",
    image: "",
    unlocked: false,
  },
  {
    id: 5,
    athlete: "Locked Player Slot",
    sport: "Swimming",
    title: "Regional Swimming Relay",
    medal: "Silver",
    year: "2026",
    image: "",
    unlocked: false,
  }
];

export default function Achievements() {
  const [search, setSearch] = useState("");

  const getMedalColor = (medal) => {
    switch (medal) {
      case "Gold": 
        return {
          text: "text-game-volt",
          border: "border-game-volt/30 group-hover:border-game-volt",
          bg: "bg-game-volt/5 shadow-[0_0_15px_rgba(204,255,0,0.15)]",
          glow: "bg-game-volt",
          label: "GOLD CHAMPION"
        };
      case "Silver": 
        return {
          text: "text-game-cyan",
          border: "border-game-cyan/30 group-hover:border-game-cyan",
          bg: "bg-game-cyan/5 shadow-[0_0_15px_rgba(0,240,255,0.15)]",
          glow: "bg-game-cyan",
          label: "SILVER RUNNER"
        };
      default: 
        return {
          text: "text-game-crimson",
          border: "border-game-crimson/30 group-hover:border-game-crimson",
          bg: "bg-game-crimson/5 shadow-[0_0_15px_rgba(255,0,85,0.15)]",
          glow: "bg-game-crimson",
          label: "BRONZE CORE"
        };
    }
  };

  const filteredAchievements = achievements.filter(
    (item) =>
      item.athlete.toLowerCase().includes(search.toLowerCase()) ||
      item.sport.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-game-dark text-white px-6 py-24 relative overflow-hidden cyber-grid select-none">
      
      {/* Background Neon Elements */}
      <div className="absolute w-120 h-120 bg-game-cyan/5 blur-[120px] rounded-full -top-40 -left-40 pointer-events-none" />
      <div className="absolute w-120 h-120 bg-game-volt/5 blur-[120px] rounded-full bottom-0 right-0 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 pt-10">
        
        {/* Header - Esports Lobby Showcase */}
        <div className="text-center mb-16">
          <div className="relative inline-flex items-center gap-2 mb-4 bg-slate-900 border border-game-cyan/35 px-5 py-2 rounded-xl clip-slanted shadow-[0_0_20px_rgba(0,240,255,0.15)]">
            <Trophy className="w-4 h-4 text-game-volt animate-bounce" />
            <span className="text-[10px] font-black tracking-[0.3em] text-game-volt uppercase">
              HALL OF FAME // MEDALS CABINET
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none mb-4">
            THE TROPHY
            <span className="block text-transparent bg-gradient-to-r from-game-cyan via-white to-game-volt bg-clip-text drop-shadow-[0_0_30px_rgba(0,240,255,0.3)] mt-2">
              LOBBY ROOM
            </span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-xs font-semibold uppercase tracking-wider leading-relaxed">
            REVIEW ACTIVE CHAMPION ACCLOADES, VERIFIED LEAGUE MEDALS, AND EXCLUSIVE HISTORIC SHIELDS UNLOCKED BY SQUAD ATHLETES.
          </p>
        </div>

        {/* High-Tech Search Bar */}
        <div className="max-w-2xl mx-auto mb-16 relative">
          <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-500">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            placeholder="SEARCH CHAMPION RECORDS BY NAME OR SPORT CLASS..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              w-full pl-14 pr-6 py-4.5 rounded-2xl bg-game-card/85 backdrop-blur-md 
              border border-slate-800 text-white placeholder-slate-600 focus:outline-none 
              focus:border-game-cyan focus:shadow-[0_0_25px_rgba(0,240,255,0.15)] transition-all font-semibold uppercase text-xs tracking-widest
            "
          />
        </div>

        {/* High-Tech Trophy Cabinets Cards Deck */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredAchievements.map((item) => {
            const medal = getMedalColor(item.medal);

            // LOCKED TROPHY CABINETS WIDGETS
            if (!item.unlocked) {
              return (
                <div
                  key={item.id}
                  className="
                    bg-game-card/40 border border-slate-900 rounded-[2rem] p-8 flex flex-col justify-between 
                    items-center text-center relative overflow-hidden h-[400px] shadow-2xl opacity-45 
                    hover:opacity-75 transition-all duration-300 scanlines group
                  "
                >
                  <div className="absolute inset-0 cyber-grid-dense opacity-5 pointer-events-none" />
                  
                  <div className="my-auto space-y-5 relative z-10 flex flex-col items-center">
                    <div className="w-16 h-16 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-center justify-center text-slate-600 shadow-inner group-hover:text-game-cyan group-hover:border-game-cyan/40 transition-colors duration-300">
                      <Lock className="w-6 h-6 animate-pulse" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-black italic uppercase tracking-tight text-slate-500">
                        LOCKED SLOTS
                      </h3>
                      <p className="text-[10px] text-slate-600 font-bold uppercase tracking-wider max-w-[200px]">
                        {item.title}
                      </p>
                    </div>
                  </div>

                  <span className="relative z-10 text-[8px] font-black uppercase text-slate-600 tracking-widest bg-slate-950 px-4 py-1.5 rounded border border-slate-900">
                    CHAMPIONSHIP MEDAL LOCKED
                  </span>
                </div>
              );
            }

            // UNLOCKED TROPHY PLATES
            return (
              <div
                key={item.id}
                className={`
                  bg-game-card/90 border rounded-[2rem] overflow-hidden flex flex-col justify-between 
                  h-[440px] shadow-2xl group hover:scale-102 transition-all duration-300 relative scanlines ${medal.border}
                `}
              >
                {/* Accent top gradient lines */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-slate-700 to-transparent group-hover:via-white transition-all duration-500" />
                <div className={`absolute -right-16 -bottom-16 w-32 h-32 rounded-full blur-[60px] opacity-10 ${medal.glow}`} />

                {/* Cover/Action Image */}
                <div className="h-44 relative w-full overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-game-card via-game-card/40 to-transparent z-10" />
                  <img
                    src={item.image}
                    alt={item.athlete}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale-20 contrast-125"
                  />
                  <span className="absolute top-4 left-4 z-20 text-[9px] font-black text-white bg-slate-950/80 px-3 py-1 rounded border border-slate-800 uppercase tracking-widest">
                    {item.sport}
                  </span>
                </div>

                {/* Details Section */}
                <div className="p-8 flex-1 flex flex-col justify-between relative z-10">
                  <div>
                    <div className="flex justify-between items-start gap-2 mb-4">
                      <h3 className="text-xl font-black italic tracking-tighter uppercase text-white truncate max-w-[150px] group-hover:text-game-cyan transition-colors">
                        {item.athlete}
                      </h3>
                      <span className={`text-[8px] font-black uppercase tracking-widest px-2.5 py-1 rounded border ${medal.bg} ${medal.text}`}>
                        🏆 {medal.label}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-400 leading-relaxed uppercase tracking-wider">
                      {item.title}
                    </p>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-slate-800/80 mt-6">
                    <span className="text-[10px] font-mono text-slate-500 font-black uppercase tracking-widest">
                      SEASON {item.year}
                    </span>
                    <span className="text-[8px] font-black text-game-volt bg-game-volt/5 border border-game-volt/20 px-3 py-1 rounded uppercase tracking-widest animate-pulse flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-game-volt" />
                      UNLOCKED RECORD
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Accolade Chronicles (Futuristic HUD Ranks Leaders) */}
        <div className="mt-28 bg-game-card/90 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative scanlines">
          {/* Top highlight bar */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-cyan to-transparent" />
          
          <div className="p-8 border-b border-slate-800 bg-slate-950/40">
            <h2 className="text-2xl font-black italic tracking-tighter uppercase text-white">
              ACCOLADE CHRONICLES
            </h2>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-1">
              FULL RECORD LOGS OF ALL HISTORIC CLUB VERIFIED LEAGUE ACCLAIMS.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse select-none">
              <thead className="bg-slate-950/60 border-b border-slate-900">
                <tr>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">ATHLETE SQUAD</th>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">SPORT CLASS</th>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">MEDAL RATING</th>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">CHAMPIONSHIP FIXTURE</th>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">SEASON</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900/60 font-semibold text-xs uppercase tracking-wider">
                {achievements.filter(i => i.unlocked).map((item) => (
                  <tr key={item.id} className="hover:bg-slate-900/40 transition duration-300">
                    <td className="px-8 py-5 font-black text-white">{item.athlete}</td>
                    <td className="px-8 py-5 text-game-cyan">{item.sport}</td>
                    <td className="px-8 py-5">
                      <span className={`text-[9px] font-black px-2.5 py-1 rounded bg-slate-950 border border-slate-800 uppercase tracking-widest ${getMedalColor(item.medal).text}`}>
                        {item.medal}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-slate-400 font-bold">{item.title}</td>
                    <td className="px-8 py-5 font-mono text-slate-500 font-black">{item.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
