import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, Award, Calendar, Shield, Zap, Medal, Star } from "lucide-react";

export default function AthleteDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [athlete, setAthlete] = useState(null);
  const [loading, setLoading] = useState(true);

  // Static mock roster mapping to ensure smooth lookup of public athletes
  const mockRoster = [
    {
      _id: "1",
      name: "Rahul Sharma",
      sport: "Football",
      age: 17,
      level: "Advanced",
      medal: "Gold",
      competitions: 12,
      certificates: 8,
      image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=800&auto=format&fit=crop",
      bio: "An elite forward with lightning pacing and exceptional ball control. Leading goalscorer for the club in the regional championship.",
    },
    {
      _id: "2",
      name: "Aman Verma",
      sport: "Basketball",
      age: 16,
      level: "Intermediate",
      medal: "Silver",
      competitions: 9,
      certificates: 5,
      image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800&auto=format&fit=crop",
      bio: "A powerful playmaker known for sharp court vision and crucial defensive blocks. Dynamic team captain in regional tournaments.",
    },
    {
      _id: "3",
      name: "Priya Das",
      sport: "Athletics",
      age: 15,
      level: "Advanced",
      medal: "Bronze",
      competitions: 14,
      certificates: 11,
      image: "https://images.unsplash.com/photo-1483721310020-03333e577078?q=80&w=800&auto=format&fit=crop",
      bio: "A record-breaking middle-distance runner. Renowned for incredible bursts of speed and tactical pacing under pressure.",
    },
  ];

  useEffect(() => {
    // Attempt lookup in mock roster first
    const matched = mockRoster.find((a) => a._id === id);
    if (matched) {
      setAthlete(matched);
      setLoading(false);
    } else {
      // Otherwise fetch profile from registration DB for registered athletes
      axios
        .get("http://localhost:5000/api/registration/all")
        .then((res) => {
          const dbAthlete = res.data.find((a) => a._id === id);
          if (dbAthlete) {
            setAthlete({
              _id: dbAthlete._id,
              name: dbAthlete.fullName,
              sport: dbAthlete.events?.[0] || "Athletics",
              age: dbAthlete.age || 18,
              level: dbAthlete.category || "Intermediate",
              medal: "Participant",
              competitions: dbAthlete.events?.length || 1,
              certificates: dbAthlete.registrationStatus === "approved" ? 1 : 0,
              image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=800&auto=format&fit=crop",
              bio: `Fully verified professional athlete enrolled in ${dbAthlete.events?.join(", ") || "sports"} events.`,
            });
          } else {
            navigate("/athletes");
          }
        })
        .catch(() => {
          navigate("/athletes");
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [id, navigate]);

  const calculateOvr = (ath) => {
    const base = ath.level === "Advanced" ? 88 : ath.level === "Intermediate" ? 80 : 71;
    const nameSeed = (ath.name || "").length;
    return base + (nameSeed % 10);
  };

  const getAttributes = (ath) => {
    const seed = (ath.name || "").length;
    const isAdv = ath.level === "Advanced";
    const isInt = ath.level === "Intermediate";
    const base = isAdv ? 85 : isInt ? 76 : 65;

    return [
      { name: "Speed", value: base + (seed % 12), key: "SPD" },
      { name: "Strength", value: base + ((seed * 3) % 12), key: "STR" },
      { name: "Stamina", value: base + ((seed * 7) % 12), key: "STA" },
      { name: "Skill", value: base + ((seed * 11) % 12), key: "SKL" },
      { name: "Agility", value: base + ((seed * 13) % 12), key: "AGI" },
    ];
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="flex flex-col items-center gap-4">
          <Zap className="w-10 h-10 text-blue-500 animate-bounce" />
          <p className="font-semibold uppercase tracking-wider text-xs text-slate-400">Loading Athlete Profile...</p>
        </div>
      </div>
    );
  }

  if (!athlete) return null;

  const ovr = calculateOvr(athlete);
  const attributes = getAttributes(athlete);

  // SVG Radar Coordinates generator
  const cx = 150;
  const cy = 150;
  const r = 100;
  const angleStep = (2 * Math.PI) / 5;

  const getCoordinates = (value, i) => {
    const angle = i * angleStep - Math.PI / 2;
    const x = cx + r * (value / 100) * Math.cos(angle);
    const y = cy + r * (value / 100) * Math.sin(angle);
    return { x, y };
  };

  // Generate background visual lines for Radar
  const backgroundHexagons = [20, 40, 60, 80, 100].map((radiusPct) => {
    return Array.from({ length: 5 })
      .map((_, i) => {
        const angle = i * angleStep - Math.PI / 2;
        const x = cx + r * (radiusPct / 100) * Math.cos(angle);
        const y = cy + r * (radiusPct / 100) * Math.sin(angle);
        return `${x},${y}`;
      })
      .join(" ");
  });

  // Main Radar shape coordinate string
  const radarPoints = attributes
    .map((attr, i) => {
      const coord = getCoordinates(attr.value, i);
      return `${coord.x},${coord.y}`;
    })
    .join(" ");

  // Attributes labels positioning
  const labelPositions = attributes.map((attr, i) => {
    const angle = i * angleStep - Math.PI / 2;
    const offset = 22;
    const x = cx + (r + offset) * Math.cos(angle);
    const y = cy + (r + offset) * Math.sin(angle);
    
    let textAnchor = "middle";
    if (Math.cos(angle) > 0.1) textAnchor = "start";
    else if (Math.cos(angle) < -0.1) textAnchor = "end";

    return { x, y, textAnchor, key: attr.key, name: attr.name };
  });

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden pb-24">
      {/* Background Neon Glows */}
      <div className="absolute w-140 h-140 bg-blue-500/10 blur-[140px] rounded-full -top-40 -left-20"></div>
      <div className="absolute w-140 h-140 bg-purple-500/10 blur-[140px] rounded-full bottom-20 right-10"></div>

      {/* Cinematic Banner */}
      <div className="h-[350px] relative w-full overflow-hidden">
        <div className="absolute inset-0 bg-slate-950/60 z-10"></div>
        <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/40 to-transparent z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=2070&auto=format&fit=crop"
          alt="banner"
          className="w-full h-full object-cover opacity-20 scale-105"
        />
        {/* Stylized background text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
          <h1 className="text-[12rem] font-black uppercase text-white/2 tracking-tighter">
            {athlete.sport}
          </h1>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 -mt-44 relative z-20">
        {/* Back Link */}
        <Link
          to="/athletes"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-6 text-sm font-semibold uppercase tracking-wider bg-slate-900/60 backdrop-blur-md px-4 py-2.5 rounded-xl border border-slate-800"
        >
          <ArrowLeft size={16} /> Return to Selection
        </Link>

        {/* HERO SECTION */}
        <div className="flex flex-col lg:flex-row gap-10 items-stretch mb-14">
          
          {/* Card Hero Portrait */}
          <div className="lg:w-1/3 bg-slate-900/40 backdrop-blur-md border border-slate-850 p-8 rounded-[2.5rem] flex flex-col justify-between relative shadow-2xl">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-bold text-blue-400">
                <Shield size={12} /> PRO PLAYER
              </div>
              <div className="text-3xl font-mono font-bold text-slate-700">
                #{((athlete.name || "").length * 7) % 99 || 10}
              </div>
            </div>

            <div className="my-8 flex justify-center">
              <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-blue-500/20 bg-slate-950 shadow-2xl relative">
                <img
                  src={athlete.image}
                  alt={athlete.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="text-center">
              <h2 className="text-3xl font-black uppercase tracking-tight mb-2">
                {athlete.name}
              </h2>
              <div className="text-blue-400 font-extrabold tracking-wider uppercase text-sm">
                {athlete.sport}
              </div>
            </div>
          </div>

          {/* Details Hero Data */}
          <div className="lg:w-2/3 bg-slate-900/40 backdrop-blur-md border border-slate-850 p-10 rounded-[2.5rem] flex flex-col justify-between shadow-2xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-850">
              <div>
                <span className="text-[10px] bg-blue-600 text-slate-950 font-black px-3 py-1 rounded-full tracking-widest uppercase">
                  ACTIVE ROSTER
                </span>
                <h1 className="text-4xl font-extrabold uppercase mt-3 tracking-tight">
                  {athlete.name}
                </h1>
                <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                  {athlete.bio || "Verified professional club representative athlete."}
                </p>
              </div>

              {/* Massive FIFA rating badge */}
              <div className="flex items-center gap-4 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 shrink-0 shadow-lg">
                <div className="text-5xl font-black font-mono tracking-tighter text-blue-400">
                  {ovr}
                </div>
                <div className="h-10 w-[1px] bg-slate-800"></div>
                <div>
                  <div className="text-xs uppercase tracking-wider font-extrabold text-slate-400">
                    OVR rating
                  </div>
                  <div className="text-[10px] text-blue-400 font-bold uppercase tracking-wider mt-0.5">
                    {athlete.level} class
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
              <div className="bg-slate-950/40 p-5 rounded-2xl border border-slate-900 text-center">
                <div className="text-slate-400 text-xs uppercase font-extrabold tracking-wider mb-2">Age</div>
                <div className="text-2xl font-bold font-mono">{athlete.age}</div>
              </div>
              <div className="bg-slate-950/40 p-5 rounded-2xl border border-slate-900 text-center">
                <div className="text-slate-400 text-xs uppercase font-extrabold tracking-wider mb-2">Tournaments</div>
                <div className="text-2xl font-bold font-mono">{athlete.competitions}</div>
              </div>
              <div className="bg-slate-950/40 p-5 rounded-2xl border border-slate-900 text-center">
                <div className="text-slate-400 text-xs uppercase font-extrabold tracking-wider mb-2">Best Medal</div>
                <div className="text-2xl font-bold font-mono text-yellow-400 flex items-center justify-center gap-1">
                  <Medal size={22} /> {athlete.medal}
                </div>
              </div>
              <div className="bg-slate-950/40 p-5 rounded-2xl border border-slate-900 text-center">
                <div className="text-slate-400 text-xs uppercase font-extrabold tracking-wider mb-2">Certificates</div>
                <div className="text-2xl font-bold font-mono text-blue-400">{athlete.certificates}</div>
              </div>
            </div>
          </div>

        </div>

        {/* STATS & RADAR SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-14">
          
          {/* Radar Chart */}
          <div className="bg-slate-900/40 backdrop-blur-md border border-slate-850 p-10 rounded-[2.5rem] flex flex-col items-center justify-center shadow-2xl">
            <h3 className="text-lg font-extrabold uppercase tracking-wider text-slate-400 mb-8 flex items-center gap-2 self-start">
              <Zap size={18} className="text-blue-500" /> Attributes Radar
            </h3>
            
            {/* SVG Interactive Radar */}
            <div className="relative w-[320px] h-[320px]">
              <svg width="320" height="320" viewBox="0 0 300 300" className="overflow-visible">
                {/* Outer grid Lines */}
                {backgroundHexagons.map((points, i) => (
                  <polygon
                    key={i}
                    points={points}
                    fill="none"
                    stroke="#1e293b"
                    strokeWidth="1"
                    strokeDasharray={i === 4 ? "none" : "3,3"}
                  />
                ))}

                {/* Spoke lines */}
                {Array.from({ length: 5 }).map((_, i) => {
                  const angle = i * angleStep - Math.PI / 2;
                  const x = cx + r * Math.cos(angle);
                  const y = cy + r * Math.sin(angle);
                  return (
                    <line
                      key={i}
                      x1={cx}
                      y1={cy}
                      x2={x}
                      y2={y}
                      stroke="#1e293b"
                      strokeWidth="1.5"
                    />
                  );
                })}

                {/* Main Radar Polygon */}
                <polygon
                  points={radarPoints}
                  fill="rgba(59, 130, 246, 0.2)"
                  stroke="#3b82f6"
                  strokeWidth="2.5"
                  className="animate-pulse"
                />

                {/* Points dots */}
                {attributes.map((attr, i) => {
                  const coord = getCoordinates(attr.value, i);
                  return (
                    <circle
                      key={i}
                      cx={coord.x}
                      cy={coord.y}
                      r="4.5"
                      fill="#3b82f6"
                      stroke="#fff"
                      strokeWidth="1.5"
                    />
                  );
                })}

                {/* Labels */}
                {labelPositions.map((pos, i) => (
                  <g key={i}>
                    <text
                      x={pos.x}
                      y={pos.y - 4}
                      textAnchor={pos.textAnchor}
                      fill="#94a3b8"
                      fontSize="10"
                      fontWeight="bold"
                      className="uppercase font-mono tracking-wider"
                    >
                      {pos.key}
                    </text>
                    <text
                      x={pos.x}
                      y={pos.y + 6}
                      textAnchor={pos.textAnchor}
                      fill="#fff"
                      fontSize="9"
                      fontWeight="600"
                    >
                      {pos.name}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>

          {/* Stats sliders */}
          <div className="bg-slate-900/40 backdrop-blur-md border border-slate-850 p-10 rounded-[2.5rem] flex flex-col justify-between shadow-2xl">
            <h3 className="text-lg font-extrabold uppercase tracking-wider text-slate-400 mb-6 flex items-center gap-2">
              <Star size={18} className="text-blue-500" /> Attributes breakdown
            </h3>
            
            <div className="space-y-6 flex-1 flex flex-col justify-center">
              {attributes.map((attr) => (
                <div key={attr.name} className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-bold uppercase">
                    <span className="text-slate-400 tracking-wider">{attr.name}</span>
                    <span className="font-mono text-blue-400 font-extrabold text-base">{attr.value}</span>
                  </div>
                  <div className="h-3 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-900 p-0.5">
                    <div
                      className="h-full bg-linear-to-r from-blue-600 to-cyan-400 rounded-full transition-all duration-1000"
                      style={{ width: `${attr.value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* TIMELINE & COMPETITIONS HISTORY */}
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-850 p-10 rounded-[2.5rem] shadow-2xl">
          <h3 className="text-lg font-extrabold uppercase tracking-wider text-slate-400 mb-8 flex items-center gap-2">
            <Calendar size={18} className="text-blue-500" /> Player Activity Timeline
          </h3>

          <div className="relative border-l border-slate-800 ml-4 pl-8 space-y-8">
            {/* Timeline Item 1 */}
            <div className="relative">
              <div className="absolute -left-12.5 top-1.5 bg-blue-600 text-slate-950 w-9 h-9 rounded-full flex items-center justify-center border-4 border-slate-950 font-bold shadow-lg shadow-blue-600/30">
                1
              </div>
              <div>
                <span className="text-[10px] font-bold text-blue-400 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full uppercase tracking-wider">
                  Championship
                </span>
                <h4 className="text-xl font-bold uppercase mt-3">State Level Tournament</h4>
                <p className="text-slate-400 text-sm mt-1">Participated as a key club representative, securing high scores and winning dynamic certificates.</p>
                <div className="text-xs text-slate-500 mt-2 font-mono">Date: Oct 2025 | Venue: Club Stadium</div>
              </div>
            </div>

            {/* Timeline Item 2 */}
            <div className="relative">
              <div className="absolute -left-12.5 top-1.5 bg-slate-800 text-slate-400 w-9 h-9 rounded-full flex items-center justify-center border-4 border-slate-950 font-bold">
                2
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full uppercase tracking-wider">
                  Trial Event
                </span>
                <h4 className="text-xl font-bold uppercase mt-3">Inter-Club Friendly Match</h4>
                <p className="text-slate-400 text-sm mt-1">Excellent performance trials evaluating speed drills and stamina reserves under pressure.</p>
                <div className="text-xs text-slate-500 mt-2 font-mono">Date: Aug 2025 | Venue: District Court</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
