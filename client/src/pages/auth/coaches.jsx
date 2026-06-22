import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Trophy, Shield, Award, Activity, Search, Sparkles, Terminal, ShieldAlert, Heart, Calendar } from "lucide-react";

const mockCoaches = [
  {
    id: 1,
    name: "Pep Guardiola",
    sport: "Football",
    experience: "16 Years",
    qualification: "UEFA Pro License",
    athletes: 48,
    achievements: 35,
    status: "Active",
    rating: 98,
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Jürgen Klopp",
    sport: "Football",
    experience: "18 Years",
    qualification: "UEFA Pro License",
    athletes: 42,
    achievements: 28,
    status: "Active",
    rating: 96,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Phil Jackson",
    sport: "Basketball",
    experience: "20 Years",
    qualification: "NBA Master Coach",
    athletes: 55,
    achievements: 41,
    status: "Active",
    rating: 99,
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Steve Kerr",
    sport: "Basketball",
    experience: "12 Years",
    qualification: "NBA Professional",
    athletes: 32,
    achievements: 24,
    status: "Active",
    rating: 94,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Patrick Mouratoglou",
    sport: "Tennis",
    experience: "15 Years",
    qualification: "Grand Slam Expert",
    athletes: 28,
    achievements: 30,
    status: "Active",
    rating: 95,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Bob Bowman",
    sport: "Swimming",
    experience: "22 Years",
    qualification: "Olympic Head Coach",
    athletes: 38,
    achievements: 45,
    status: "Active",
    rating: 98,
    image: "https://images.unsplash.com/photo-1519315901367-f34ff9154487?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 7,
    name: "Alberto Salazar",
    sport: "Athletics",
    experience: "14 Years",
    qualification: "IAAF Master Coach",
    athletes: 41,
    achievements: 22,
    status: "On Leave",
    rating: 91,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1200&auto=format&fit=crop",
  }
];

export default function Coaches() {
  const [dbCoaches, setDbCoaches] = useState([]);
  const [myCoach, setMyCoach] = useState(null);
  const [coachStatus, setCoachStatus] = useState("none");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    const fetchCoaches = async () => {
      try {
        const token = localStorage.getItem("token");
        const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};
        
        // Fetch all verified coaches
        const res = await axios.get("/api/coaches", config);
        setDbCoaches(res.data);
        
        // Fetch current athlete's coach status
        if (user.role === "athlete") {
          const coachRes = await axios.get("/api/registration/my-coach", config);
          setMyCoach(coachRes.data.assignedCoach);
          setCoachStatus(coachRes.data.coachRequestStatus);
        }
      } catch (err) {
        console.error("Failed to load backend coaches data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCoaches();
  }, [user.role]);

  const handleRequestCoach = async (coachId) => {
    if (!user.role) {
      toast.error("Please login to assign a coach!");
      return;
    }
    if (user.role !== "athlete") {
      toast.error("Only athletes can request and link with coaches!");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(`/api/registration/request-coach/${coachId}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data.success) {
        toast.success("Squad link request filed successfully!");
        const matched = displayCoaches.find(c => c.id === coachId);
        setMyCoach(matched);
        setCoachStatus("pending");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to request coach.");
    }
  };

  // Merge DB coaches with visual assets if they exist, or fallback to mock coaches
  const displayCoaches = dbCoaches.length > 0 ? dbCoaches.map(dbc => {
    const staticMatch = mockCoaches.find(sc => sc.name.toLowerCase().includes(dbc.name.toLowerCase()));
    return {
      id: dbc._id,
      name: dbc.name,
      sport: staticMatch?.sport || "General Sports",
      experience: staticMatch?.experience || "5 Years",
      qualification: staticMatch?.qualification || "Licensed Instructor",
      athletes: staticMatch?.athletes || 15,
      achievements: staticMatch?.achievements || 8,
      status: dbc.isVerified ? "Active" : "Pending Approval",
      rating: staticMatch?.rating || 88,
      image: staticMatch?.image || "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1200&auto=format&fit=crop"
    };
  }) : mockCoaches;

  const filteredCoaches = displayCoaches.filter(coach => 
    coach.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    coach.sport.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-game-dark text-white px-6 py-24 relative overflow-hidden cyber-grid select-none">
      
      {/* Background Neon Elements */}
      <div className="absolute w-120 h-120 bg-game-cyan/5 blur-[120px] rounded-full -top-40 -left-40 pointer-events-none" />
      <div className="absolute w-120 h-120 bg-game-volt/5 blur-[120px] rounded-full bottom-0 right-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 pt-10">
        
        {/* Header - Esports Lobby Showcase */}
        <div className="text-center mb-16">
          <div className="relative inline-flex items-center gap-2 mb-4 bg-slate-900 border border-game-cyan/35 px-5 py-2 rounded-xl clip-slanted shadow-[0_0_20px_rgba(0,240,255,0.15)]">
            <Trophy className="w-4 h-4 text-game-cyan animate-pulse" />
            <span className="text-[10px] font-black tracking-[0.3em] text-game-cyan uppercase">
              COACH LOBBY // ELITE INSTRUCTORS
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none mb-4">
            CHOOSE YOUR
            <span className="block text-transparent bg-gradient-to-r from-game-cyan via-white to-game-volt bg-clip-text drop-shadow-[0_0_30px_rgba(0,240,255,0.3)] mt-2">
              PRO COACHES
            </span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-xs font-semibold uppercase tracking-wider leading-relaxed">
            SELECT CERTIFIED LEAGUE COACHING LEGENDS TO GUIDE YOUR CAREER PATH AND UNLOCK HIGHER OVR RATING STATS.
          </p>
        </div>

        {/* Dynamic Interactive Search */}
        <div className="max-w-xl mx-auto mb-16 relative">
          <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-500">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            placeholder="FILTER COACHES BY SQUAD NAME OR SPORT..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="
              w-full pl-14 pr-6 py-4 rounded-2xl bg-game-card/85 backdrop-blur-md 
              border border-slate-800 text-white placeholder-slate-650 focus:outline-none 
              focus:border-game-cyan focus:shadow-[0_0_25px_rgba(0,240,255,0.15)] transition-all font-semibold uppercase text-xs tracking-widest
            "
          />
        </div>

        {/* Dashboard Telemetry Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 max-w-5xl mx-auto">
          
          <div className="bg-game-card/90 border border-slate-800 rounded-3xl p-6 text-center relative overflow-hidden shadow-xl scanlines">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-cyan to-transparent" />
            <h2 className="text-3xl font-black italic text-game-cyan mb-1 animate-pulse">
              {displayCoaches.length}+
            </h2>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
              REGISTERED COACHES
            </p>
          </div>

          <div className="bg-game-card/90 border border-slate-800 rounded-3xl p-6 text-center relative overflow-hidden shadow-xl scanlines">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-volt to-transparent" />
            <h2 className="text-3xl font-black italic text-game-volt mb-1 animate-pulse">
              250+
            </h2>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
              ASSIGNED DECK
            </p>
          </div>

          <div className="bg-game-card/90 border border-slate-800 rounded-3xl p-6 text-center relative overflow-hidden shadow-xl scanlines">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-cyan to-transparent" />
            <h2 className="text-3xl font-black italic text-game-cyan mb-1 animate-pulse">
              95%
            </h2>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
              RATING OVERALL
            </p>
          </div>

          <div className="bg-game-card/90 border border-slate-800 rounded-3xl p-6 text-center relative overflow-hidden shadow-xl scanlines">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-volt to-transparent" />
            <h2 className="text-3xl font-black italic text-game-volt mb-1 animate-pulse">
              60+
            </h2>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
              ACTIVE FIXTURES
            </p>
          </div>

        </div>

        {/* Coaches Premium Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredCoaches.map((coach) => {
            const isAssigned = myCoach && (myCoach._id === coach.id || myCoach.id === coach.id);
            return (
              <div
                key={coach.id}
                className={`
                  bg-game-card/95 border rounded-[2.5rem] overflow-hidden 
                  flex flex-col justify-between h-[510px] shadow-2xl group transition-all duration-300 relative scanlines
                  ${isAssigned ? 'border-game-volt shadow-[0_0_35px_rgba(204,255,0,0.15)]' : 'border-slate-800 hover:border-game-cyan hover:shadow-[0_0_35px_rgba(0,240,255,0.2)]'}
                `}
              >
                {/* Highlight top line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-slate-700 to-transparent group-hover:via-white transition-all duration-500" />
                <div className="absolute -right-16 -bottom-16 w-32 h-32 rounded-full blur-[60px] opacity-10 bg-game-cyan pointer-events-none" />

                {/* Cover/Action Image */}
                <div className="h-60 relative w-full overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-game-card via-game-card/20 to-transparent z-10" />
                  <img
                    src={coach.image}
                    alt={coach.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale-30 group-hover:grayscale-0"
                  />
                  
                  {/* Slanted Sport Indicator */}
                  <div 
                    className="absolute top-4 right-4 z-20 bg-gradient-to-r from-game-cyan to-game-volt text-black font-black uppercase text-[9px] py-1 px-4 tracking-widest shadow-lg"
                    style={{ clipPath: "polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)" }}
                  >
                    {coach.sport}
                  </div>

                  {/* Pulsing Rating Shield on bottom left of cover */}
                  <div className="absolute bottom-4 left-6 z-20 flex items-center gap-1.5 bg-slate-950/80 border border-slate-800 px-3 py-1 rounded-xl shadow-inner">
                    <span className="w-1.5 h-1.5 rounded-full bg-game-volt animate-ping" />
                    <span className="text-[10px] font-black text-white tracking-widest uppercase">
                      OVR RATING: <span className="text-game-volt">{coach.rating}</span>
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 pt-4 flex-1 flex flex-col justify-between relative z-10">
                  
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-2xl font-black italic tracking-tighter uppercase text-white truncate max-w-[170px] group-hover:text-game-cyan transition-colors">
                        {coach.name}
                      </h2>
                      <span
                        className={`px-3 py-1 rounded border text-[8px] font-black uppercase tracking-widest ${
                          coach.status === "Active"
                            ? "bg-game-volt/5 border-game-volt/20 text-game-volt"
                            : "bg-game-crimson/5 border-game-crimson/20 text-game-crimson animate-pulse"
                        }`}
                      >
                        {coach.status}
                      </span>
                    </div>

                    <div className="space-y-2.5 text-slate-400 font-semibold text-[11px] uppercase tracking-wider">
                      <div className="flex justify-between border-b border-slate-900 pb-1.5">
                        <span>🏅 Qualification:</span>
                        <span className="text-white font-black">{coach.qualification}</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-900 pb-1.5">
                        <span>⏳ Experience:</span>
                        <span className="text-white font-black">{coach.experience}</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-900 pb-1.5">
                        <span>👥 Active Athletes:</span>
                        <span className="text-game-cyan font-black">{coach.athletes} PROS</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-900 pb-1.5">
                        <span>🏆 Career Trophies:</span>
                        <span className="text-game-volt font-black">{coach.achievements} WINS</span>
                      </div>
                    </div>
                  </div>

                  {/* Slanted Trigger Buttons */}
                  <div className="flex gap-4 mt-6">
                    <button
                      className="
                        flex-1 py-3 bg-gradient-to-r from-game-volt to-game-cyan text-black font-black
                        uppercase tracking-widest italic text-[10px] rounded-lg shimmer-glint transition-all duration-300
                        hover:shadow-[0_0_15px_rgba(204,255,0,0.3)] hover:scale-[1.02] active:scale-95 cursor-pointer
                      "
                      style={{ clipPath: "polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)" }}
                    >
                      VIEW PLAY BOOK
                    </button>

                    <button
                      onClick={() => handleRequestCoach(coach.id)}
                      disabled={isAssigned || coach.status !== "Active"}
                      className={`
                        flex-1 py-3 border font-black uppercase tracking-widest italic text-[10px] rounded-lg transition-all duration-300
                        hover:scale-[1.02] active:scale-95 cursor-pointer
                        ${isAssigned
                          ? "bg-game-volt/20 border-game-volt text-game-volt cursor-not-allowed" 
                          : "border-slate-800 hover:border-game-cyan hover:bg-game-cyan/5 hover:text-white text-slate-300"}
                      `}
                      style={{ clipPath: "polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)" }}
                    >
                      {isAssigned 
                        ? (coachStatus === "accepted" ? "YOUR SQUAD" : "LINK PENDING") 
                        : (coach.status !== "Active" ? "ON LEAVE" : "ENGAGE LOBBY")}
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

        {/* Coach Activity Table (Console telemetry style) */}
        <div className="mt-28 bg-game-card/90 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative scanlines">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-cyan to-transparent" />
          
          <div className="p-8 border-b border-slate-800 bg-slate-950/40">
            <h2 className="text-2xl font-black italic tracking-tighter uppercase text-white">
              COACHING TELEMETRY LOGS
            </h2>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-1">
              LIVE SYSTEM DIRECTORY OF ASSIGNED TRAINERS AND ATHLETIC PERFORMANCE STATUS.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse select-none">
              <thead className="bg-slate-950/60 border-b border-slate-900">
                <tr>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">COACH SQUAD</th>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">SPORT CLASS</th>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">EXPERIENCE LEVEL</th>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">ATHLETE LOAD</th>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">PORTAL STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900/60 font-semibold text-xs uppercase tracking-wider">
                {filteredCoaches.map((coach) => (
                  <tr key={coach.id} className="hover:bg-slate-900/40 transition duration-300">
                    <td className="px-8 py-5 font-black text-white">{coach.name}</td>
                    <td className="px-8 py-5 text-game-cyan">{coach.sport}</td>
                    <td className="px-8 py-5 text-slate-400 font-bold">{coach.experience}</td>
                    <td className="px-8 py-5 text-game-volt font-black font-mono">{coach.athletes} ACTIVE</td>
                    <td className="px-8 py-5">
                      <span className={`text-[8px] font-black px-2.5 py-1 rounded uppercase tracking-widest border ${
                        coach.status === "Active"
                          ? "bg-game-volt/5 border-game-volt/20 text-game-volt"
                          : "bg-game-crimson/5 border-game-crimson/20 text-game-crimson animate-pulse border-game-crimson/20"
                      }`}>
                        {coach.status}
                      </span>
                    </td>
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
