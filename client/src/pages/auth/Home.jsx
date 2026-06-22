import { Link } from "react-router-dom";
import { Trophy, Gamepad2, Users, Award, Zap, Activity, ShieldCheck, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [hoveredCard, setHoveredCard] = useState(null);

  // FUT Player Cards Mock Data
  const players = [
    {
      id: 1,
      name: "MARCUS VANE",
      sport: "Football",
      role: "STRIKER",
      ovr: 96,
      pos: "ST",
      bgClass: "from-amber-600 via-yellow-500 to-amber-400",
      glowColor: "rgba(234, 179, 8, 0.4)",
      image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=600&auto=format&fit=crop",
      stats: [
        { label: "PAC", value: 95 },
        { label: "SHO", value: 97 },
        { label: "PAS", value: 90 },
        { label: "DRI", value: 96 },
        { label: "DEF", value: 48 },
        { label: "PHY", value: 89 },
      ],
    },
    {
      id: 2,
      name: "ELENA ROSTOVA",
      sport: "Athletics",
      role: "SPRINTER",
      ovr: 98,
      pos: "SPR",
      bgClass: "from-cyan-600 via-indigo-500 to-purple-400",
      glowColor: "rgba(6, 182, 212, 0.4)",
      image: "https://images.unsplash.com/photo-1483721310020-03333e577078?q=80&w=600&auto=format&fit=crop",
      stats: [
        { label: "PAC", value: 99 },
        { label: "DRI", value: 92 },
        { label: "END", value: 96 },
        { label: "AGI", value: 98 },
        { label: "DEF", value: 30 },
        { label: "PHY", value: 94 },
      ],
    },
    {
      id: 3,
      name: "TYLER JORDAN",
      sport: "Basketball",
      role: "POINT GUARD",
      ovr: 95,
      pos: "PG",
      bgClass: "from-rose-600 via-red-500 to-orange-400",
      glowColor: "rgba(244, 63, 94, 0.4)",
      image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=600&auto=format&fit=crop",
      stats: [
        { label: "PAC", value: 92 },
        { label: "SHO", value: 94 },
        { label: "PAS", value: 97 },
        { label: "DRI", value: 95 },
        { label: "DEF", value: 72 },
        { label: "PHY", value: 83 },
      ],
    },
  ];

  return (
    <div className="bg-game-dark text-white overflow-hidden min-h-screen cyber-grid select-none">
      
      {/* Hero Arena Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-16">
        {/* Cinematic Backdrop Image */}
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/assets/hero_stadium.png')" }}>
          <div className="absolute inset-0 bg-gradient-to-t from-game-dark via-game-dark/60 to-game-dark/95" />
          <div className="absolute inset-0 bg-game-cyan/5 cyber-grid-dense opacity-60" />
        </div>

        {/* Ambient HUD Lighting Lines */}
        <div className="absolute top-1/4 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-game-cyan/35 to-transparent blur-[2px]" />
        <div className="absolute bottom-1/4 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-game-volt/25 to-transparent blur-[2px]" />

        {/* Hero Interactive Terminal */}
        <div className="relative z-10 text-center max-w-5xl mx-auto px-4 mt-12">
          {/* Cyber Active Season Indicator */}
          <div className="relative inline-flex items-center gap-2 mb-8 bg-slate-900/80 border border-game-cyan/35 px-5 py-2 rounded-xl clip-slanted shadow-[0_0_20px_rgba(0,240,255,0.15)]">
            <span className="w-2 h-2 rounded-full bg-game-volt animate-ping shadow-[0_0_8px_#ccff00]" />
            <span className="w-2 h-2 rounded-full bg-game-volt absolute shadow-[0_0_8px_#ccff00]" />
            <span className="text-[10px] font-black tracking-[0.3em] text-game-cyan uppercase">
              SEASON 2026 // SYSTEM ONLINE
            </span>
          </div>

          <h1 className="text-6xl md:text-9xl font-black italic tracking-tighter uppercase leading-none mb-6">
            BLUE EAGLE
            <span className="block text-transparent bg-gradient-to-r from-game-cyan via-white to-game-volt bg-clip-text drop-shadow-[0_0_40px_rgba(0,240,255,0.3)] mt-2">
              SPORTS CLUB
            </span>
          </h1>

          <p className="text-slate-400 text-sm md:text-base tracking-widest font-semibold leading-relaxed mb-10 max-w-2xl mx-auto uppercase">
            ENTER THE MULTI-SPORT CAREER LOBBY. REGISTER AS A CERTIFIED ATHLETE, 
            CHALLENGE IN ACTIVE LEAGUES, TRAIN UNDER ELITE COACHES, AND CLIMB THE GLOBAL LEADERBOARD.
          </p>

          {/* Slanted Console Trigger CTAs */}
          <div className="flex flex-wrap justify-center gap-6 mt-6">
            <Link
              to="/register"
              className="
                px-8 py-4 rounded-xl font-black text-sm uppercase tracking-widest italic
                bg-gradient-to-r from-game-volt to-game-cyan text-black shadow-[0_0_30px_rgba(204,255,0,0.4)]
                hover:scale-105 active:scale-95 transition-all duration-300 shimmer-glint
              "
              style={{ clipPath: "polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)" }}
            >
              KICKOFF CAREER
            </Link>

            <Link
              to="/competitions"
              className="
                px-8 py-4 rounded-xl font-black text-sm uppercase tracking-widest italic border border-game-cyan/50
                bg-game-dark/50 text-game-cyan hover:bg-game-cyan hover:text-black hover:shadow-[0_0_30px_rgba(0,240,255,0.4)]
                hover:scale-105 active:scale-95 transition-all duration-300
              "
              style={{ clipPath: "polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)" }}
            >
              TOURNAMENT LEAGUES
            </Link>
          </div>

          {/* Console Start Prompt */}
          <div className="mt-20 flex flex-col items-center animate-bounce">
            <p className="text-slate-500 font-black text-[9px] tracking-[0.4em] mb-2">
              SCROLL DOWN TO INITIALIZE HUD
            </p>
            <div className="w-5 h-9 border-2 border-game-cyan/35 rounded-full flex justify-center p-1">
              <div className="w-1 h-2 bg-game-cyan rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Floating HUD Performance Stats */}
      <section className="relative z-20 -mt-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: "500+", label: "ROSTER ATHLETES", stat: "98% ACTIVE", icon: Users },
            { value: "35+", label: "ELITE COACHES", stat: "PRO LICENSE", icon: Trophy },
            { value: "120+", label: "TROPHIES WON", stat: "NATIONAL CHAMP", icon: Award },
            { value: "15+", label: "SPORT BRACKETS", stat: "DIVISION I", icon: Gamepad2 },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="
                  bg-game-card/90 backdrop-blur-md border border-slate-800 rounded-2xl p-6 text-center
                  glow-cyan-hover hover:scale-102 transition-all duration-300 relative overflow-hidden group
                "
              >
                {/* Accent mini light */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-[2px] bg-game-cyan opacity-40 group-hover:bg-game-volt transition-colors" />
                <div className="flex justify-center mb-3">
                  <Icon className="w-6 h-6 text-game-cyan group-hover:text-game-volt transition-colors" />
                </div>
                <h2 className="text-3xl font-black text-white italic tracking-tighter mb-1">
                  {item.value}
                </h2>
                <p className="text-[10px] font-black tracking-widest text-slate-400">
                  {item.label}
                </p>
                <div className="mt-3 text-[9px] font-black tracking-wider text-game-volt bg-game-volt/5 py-1 px-3 rounded-md border border-game-volt/10 inline-block">
                  {item.stat}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Console Dashboard Tiles (Game Modes) */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16 relative">
          <div className="inline-block border-l-4 border-game-cyan px-4 py-1 text-left">
            <span className="text-xs font-black tracking-[0.3em] text-game-cyan uppercase block">
              SYSTEM DASHBOARD
            </span>
            <h2 className="text-4xl md:text-5xl font-black italic tracking-tighter uppercase">
              SELECT GAME MODE
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              mode: "MODE 01",
              title: "MY CAREER",
              desc: "Initialize profile. Complete registration documents, process secure membership payments, and customize your athlete profile to start competing.",
              cta: "BUILD ATHLETE ROSTER",
              link: "/register",
              color: "border-game-cyan/20 hover:border-game-cyan shadow-[0_0_20px_rgba(0,240,255,0.05)] hover:shadow-[0_0_30px_rgba(0,240,255,0.25)]",
              glow: "bg-game-cyan/5",
              iconColor: "text-game-cyan"
            },
            {
              mode: "MODE 02",
              title: "ULTIMATE CUP",
              desc: "Browse national competitions, upcoming sport brackets, real-time match fixtures, brackets, tournament tables, and live participant lineups.",
              cta: "ENTER ARENA",
              link: "/competitions",
              color: "border-game-volt/20 hover:border-game-volt shadow-[0_0_20px_rgba(204,255,0,0.05)] hover:shadow-[0_0_30px_rgba(204,255,0,0.25)]",
              glow: "bg-game-volt/5",
              iconColor: "text-game-volt"
            },
            {
              mode: "MODE 03",
              title: "HALL OF FAME",
              desc: "Track club championship history, record board accomplishments, active athlete accolades, and automatically download verified skill certificates.",
              cta: "VIEW CERTIFICATES",
              link: "/login",
              color: "border-game-crimson/20 hover:border-game-crimson shadow-[0_0_20px_rgba(255,0,85,0.05)] hover:shadow-[0_0_30px_rgba(255,0,85,0.25)]",
              glow: "bg-game-crimson/5",
              iconColor: "text-game-crimson"
            }
          ].map((mode, idx) => (
            <Link
              key={idx}
              to={mode.link}
              className={`
                bg-game-card border rounded-3xl p-8 transition-all duration-300 hover:scale-103 group
                flex flex-col justify-between min-h-[380px] relative overflow-hidden scanlines ${mode.color}
              `}
            >
              {/* Dynamic color grid in hover card */}
              <div className="absolute inset-0 bg-cover bg-center cyber-grid opacity-30 group-hover:opacity-75 transition-opacity" />
              <div className={`absolute -right-20 -bottom-20 w-48 h-48 rounded-full blur-[80px] opacity-20 ${mode.glow}`} />

              <div className="relative z-10">
                <div className="flex justify-between items-center mb-6">
                  <span className={`text-[10px] font-black tracking-widest px-2.5 py-1 rounded bg-slate-900 border border-slate-800 ${mode.iconColor}`}>
                    {mode.mode}
                  </span>
                  <Activity className="w-5 h-5 text-slate-600 group-hover:animate-pulse" />
                </div>
                <h3 className="text-3xl font-black italic tracking-tighter text-white uppercase mb-4 group-hover:text-white transition-colors">
                  {mode.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6 font-medium">
                  {mode.desc}
                </p>
              </div>

              <div className="relative z-10 pt-4 border-t border-slate-800/60 flex items-center justify-between group-hover:border-slate-700">
                <span className={`text-xs font-black tracking-wider uppercase italic ${mode.iconColor}`}>
                  {mode.cta}
                </span>
                <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors duration-300">
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Squad Showcase (FUT Ultimate Cards) */}
      <section className="py-24 px-6 bg-game-card/50 relative border-t border-b border-slate-900">
        <div className="absolute inset-0 cyber-grid-dense opacity-30" />

        <div className="max-w-7xl mx-auto text-center mb-20 relative z-10">
          <div className="relative inline-block mb-3">
            <span className="absolute -inset-1 bg-game-volt blur-md opacity-30 animate-pulse" />
            <span className="relative text-xs font-black tracking-[0.3em] text-game-volt uppercase bg-slate-900 px-4 py-1 rounded border border-game-volt/30">
              FEATURED SQUAD
            </span>
          </div>
          <h2 className="text-5xl font-black italic tracking-tighter uppercase mb-4">
            ATHLETES OF THE MONTH
          </h2>
          <p className="text-slate-400 text-sm tracking-wider max-w-xl mx-auto uppercase">
            MEET THE TOP RATED ACTIVE PLAYERS OF BLUE EAGLE. RECOGNISED BY GOLD LEVEL RATING CARDS.
          </p>
        </div>

        {/* 3D FUT Cards Deck Grid */}
        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto relative z-10 perspective-1000">
          {players.map((player) => (
            <div
              key={player.id}
              className="flex justify-center transform-style-3d cursor-pointer"
              onMouseEnter={() => setHoveredCard(player.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* FUT Custom polygonal Shield Card */}
              <div
                className={`
                  w-[310px] h-[450px] clip-fut-card relative p-[2px] transition-all duration-500
                  ${hoveredCard === player.id ? "scale-105" : "scale-100"}
                `}
                style={{
                  background: `linear-gradient(135deg, #ccff00 0%, #00f0ff 50%, #ff0055 100%)`,
                  filter: hoveredCard === player.id 
                    ? `drop-shadow(0 0 25px ${player.glowColor})` 
                    : "drop-shadow(0 10px 15px rgba(0,0,0,0.5))",
                  transform: hoveredCard === player.id ? "rotateY(8deg) rotateX(4deg)" : "rotateY(0deg) rotateX(0deg)"
                }}
              >
                {/* FUT Shield Outer Frame */}
                <div className="w-full h-full clip-fut-card bg-slate-950 flex flex-col justify-between p-4 relative shimmer-glint">
                  
                  {/* Subtle Scanlines overlay */}
                  <div className="absolute inset-0 cyber-grid opacity-10" />

                  {/* FUT CARD HEADER METADATA (OVR / POS) */}
                  <div className="flex justify-between items-start pt-2 relative z-10">
                    <div className="flex flex-col items-center leading-none">
                      <span className="text-4xl font-black italic tracking-tighter text-transparent bg-gradient-to-b from-white to-slate-400 bg-clip-text">
                        {player.ovr}
                      </span>
                      <span className="text-xs font-black tracking-widest text-game-volt mt-1 bg-game-volt/10 px-2 py-0.5 rounded border border-game-volt/20">
                        {player.pos}
                      </span>
                    </div>
                    {/* Sport Badge */}
                    <div className="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-[9px] font-black uppercase tracking-wider text-game-cyan">
                      {player.sport}
                    </div>
                  </div>

                  {/* PLAYER PROFILE PORTRAIT PHOTO */}
                  <div className="w-full h-40 mt-2 relative overflow-hidden flex justify-center z-0">
                    <div className="absolute inset-0 bg-radial-gradient from-transparent to-slate-950 z-10" />
                    <img
                      src={player.image}
                      alt={player.name}
                      className="h-full w-full object-cover grayscale-30 contrast-125 rounded-xl border border-slate-900 opacity-90 transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Glowing ring under player image */}
                    <div className="absolute bottom-0 w-3/4 h-2 bg-gradient-to-r from-game-cyan via-game-volt to-game-crimson blur-md" />
                  </div>

                  {/* PLAYER DETAIL CAPTION CARD */}
                  <div className="relative z-10 mt-2 text-center">
                    <h3 className="text-xl font-black italic tracking-tight uppercase text-transparent bg-gradient-to-r from-white via-white to-slate-400 bg-clip-text">
                      {player.name}
                    </h3>
                    <p className="text-[10px] font-black text-game-cyan tracking-[0.2em] mt-0.5 uppercase">
                      {player.role}
                    </p>
                  </div>

                  {/* STATS HEXAGON TELEMETRY */}
                  <div className="border-t border-slate-800/80 pt-4 pb-2 mt-2 relative z-10">
                    <div className="grid grid-cols-3 gap-y-2 gap-x-1 max-w-[240px] mx-auto text-center">
                      {player.stats.map((stat, sidx) => (
                        <div key={sidx} className="flex flex-col leading-none">
                          <span className="text-[10px] font-semibold text-slate-500 tracking-wider">
                            {stat.label}
                          </span>
                          <span className="text-sm font-black italic tracking-tight text-white mt-0.5">
                            {stat.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Bottom Brand Footer */}
                  <div className="flex justify-center items-center pb-2 relative z-10">
                    <div className="flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-game-volt animate-pulse" />
                      <span className="text-[7px] font-black tracking-[0.2em] text-slate-500 uppercase">
                        BLUE EAGLE ATHLETE VERIFIED
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
