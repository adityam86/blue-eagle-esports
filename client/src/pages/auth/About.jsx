import {
  Trophy,
  Users,
  ShieldCheck,
  BarChart3,
  Medal,
  Bell,
  FileCheck,
  Target,
  Activity,
  Cpu,
  Layers,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";

export default function About() {
  const features = [
    {
      icon: <Users className="w-6 h-6 text-game-cyan" />,
      title: "Roster Management",
      description:
        "Complete secure registration and high-fidelity profile management system for active athletes, coaches, and administrators.",
    },
    {
      icon: <Trophy className="w-6 h-6 text-game-volt" />,
      title: "Match Bracket Engine",
      description:
        "Deploy, monitor, and participate in local and national sports competitions with automated age/weight category parameters.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-game-cyan" />,
      title: "Lobby Security Core",
      description:
        "Military-grade client authentication, OTP verification, role-restricted dashboard pathways, and secure transaction checks.",
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-game-volt" />,
      title: "Real-time Telemetry Dashboard",
      description:
        "Provides admin executives with live athlete registration analytics, payment metrics trackers, and operational overviews.",
    },
    {
      icon: <FileCheck className="w-6 h-6 text-game-cyan" />,
      title: "Verifiable Credential Upload",
      description:
        "Translucent document verification desk allowing administrators to approve or decline athlete files in a centralized dashboard.",
    },
    {
      icon: <Bell className="w-6 h-6 text-game-volt" />,
      title: "Push Notifications",
      description:
        "Automated digital telegrams and emails notifying users about upcoming matches, dues, approved certificates, and rankings.",
    },
  ];

  const stats = [
    { number: "10K+", label: "ACTIVE ATHLETES", meter: "w-[92%]", color: "bg-game-cyan" },
    { number: "500+", label: "TOURNAMENTS PLAYED", meter: "w-[85%]", color: "bg-game-volt" },
    { number: "100+", label: "COACH CARD RETAINERS", meter: "w-[78%]", color: "bg-game-cyan" },
    { number: "99.9%", label: "LOBBY UPTIME STABILITY", meter: "w-[99%]", color: "bg-game-volt" },
  ];

  return (
    <div className="bg-game-dark text-white min-h-screen font-game cyber-grid select-none pb-12 pt-24">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 py-16">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-game-cyan/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            
            {/* Left Content */}
            <div>
              <div className="relative inline-flex items-center gap-2 mb-6 bg-slate-900 border border-game-cyan/30 px-4 py-1.5 rounded-lg clip-slanted shadow-[0_0_15px_rgba(0,240,255,0.1)]">
                <span className="w-1.5 h-1.5 rounded-full bg-game-cyan animate-pulse" />
                <span className="text-[9px] font-black tracking-widest text-game-cyan uppercase">
                  PLATFORM OVERVIEW // DATABASE DESK
                </span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-black italic tracking-tighter uppercase leading-none mt-2">
                EMPOWERING DIGITAL
                <span className="block text-transparent bg-gradient-to-r from-game-cyan via-white to-game-volt bg-clip-text drop-shadow-[0_0_30px_rgba(0,240,255,0.2)] mt-2">
                  SPORTS HUD CORES
                </span>
              </h1>

              <p className="text-slate-400 text-sm md:text-base leading-relaxed mt-6 max-w-xl uppercase font-semibold">
                Our Sports Club Hub streamlines operations for athletes, coaches, and administrators. 
                Manage registrations, league matchups, fees, and digital certificates in a unified gaming-HUD workspace.
              </p>

              <div className="flex flex-wrap gap-4 mt-10">
                <a
                  href="#features"
                  className="
                    px-8 py-3.5 rounded-xl font-black text-xs uppercase tracking-widest italic
                    bg-gradient-to-r from-game-volt to-game-cyan text-black shadow-[0_0_20px_rgba(204,255,0,0.3)]
                    hover:scale-105 active:scale-95 transition-all duration-300 shimmer-glint
                  "
                  style={{ clipPath: "polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)" }}
                >
                  SYSTEM CORE MODULES
                </a>

                <Link
                  to="/register"
                  className="
                    px-8 py-3.5 rounded-xl font-black text-xs uppercase tracking-widest italic border border-game-cyan/40
                    bg-game-dark/50 text-game-cyan hover:bg-game-cyan hover:text-black hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]
                    hover:scale-105 active:scale-95 transition-all duration-300
                  "
                  style={{ clipPath: "polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)" }}
                >
                  KICKOFF PROFILE
                </Link>
              </div>
            </div>

            {/* Right Card - Systems Overview Monitor */}
            <div className="bg-game-card/90 border border-slate-800 backdrop-blur-xl rounded-3xl p-8 shadow-2xl relative scanlines">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-cyan to-transparent" />
              
              <div className="grid grid-cols-2 gap-4">
                {stats.map((item, index) => (
                  <div
                    key={index}
                    className="bg-slate-950/80 rounded-2xl p-5 border border-slate-900 glow-cyan-hover transition-all duration-300 relative overflow-hidden group"
                  >
                    <span className="text-2xl font-black italic tracking-tight text-white block">
                      {item.number}
                    </span>
                    <span className="text-[9px] font-black tracking-wider text-slate-500 block mt-1 uppercase">
                      {item.label}
                    </span>
                    {/* Glowing active bar index meter */}
                    <div className="h-1 w-full bg-slate-900 rounded-full mt-3 overflow-hidden border border-slate-950">
                      <div className={`h-full ${item.color} ${item.meter} rounded-full group-hover:scale-x-105 transition-transform origin-left`} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Ecosystem Highlight */}
              <div className="mt-6 bg-gradient-to-r from-game-cyan/10 to-game-volt/5 border border-game-cyan/20 rounded-2xl p-5 relative overflow-hidden">
                <div className="flex items-start gap-4">
                  <div className="bg-game-cyan/10 p-2.5 rounded-xl border border-game-cyan/20 text-game-cyan animate-pulse">
                    <Target className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black tracking-wide uppercase text-white">
                      SMART SPORTS TELEMETRY
                    </h3>
                    <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider mt-1">
                      Integrates registration desks, matches, verified player attributes, and secure Razorpay payment logs.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* About Section - Platform Gameplay Core Modules */}
      <section id="features" className="py-20 bg-game-card/50 relative border-t border-b border-slate-900/60 scroll-mt-24">
        <div className="absolute inset-0 cyber-grid-dense opacity-20" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="relative inline-block mb-3">
              <span className="absolute -inset-1 bg-game-volt blur-md opacity-30 animate-pulse" />
              <span className="relative text-xs font-black tracking-[0.3em] text-game-volt uppercase bg-slate-900 px-4 py-1 rounded border border-game-volt/30">
                SYSTEM ENGINE ARCHITECTURE
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black italic tracking-tighter uppercase">
              PLATFORM SPECIFICATIONS
            </h2>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mt-3">
              DASHBOARD GAMEWAY INCORPORATING SEAMLESS USER MANAGEMENT TOOLS AND FICTURE WIDGETS.
            </p>
          </div>

          {/* Core Modules Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-game-card border border-slate-800/80 rounded-3xl p-6 glow-cyan-hover hover:-translate-y-1 transition-all duration-300 shadow-lg relative overflow-hidden scanlines group"
              >
                <div className="absolute -right-10 -bottom-10 w-24 h-24 rounded-full bg-game-cyan/5 blur-2xl group-hover:bg-game-volt/5" />
                <div className="bg-slate-950/80 w-12 h-12 rounded-xl flex items-center justify-center border border-slate-900">
                  {feature.icon}
                </div>

                <h3 className="text-lg font-black italic uppercase tracking-tight text-white mt-5">
                  {feature.title}
                </h3>

                <p className="text-slate-400 text-xs font-medium leading-relaxed mt-3 uppercase tracking-wider">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          
          {/* Mission Core Slate Panel */}
          <div className="bg-gradient-to-r from-game-cyan/10 to-game-volt/5 border border-game-cyan/20 rounded-3xl p-10 relative overflow-hidden scanlines shadow-2xl">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-game-cyan to-transparent" />
            <Medal className="w-12 h-12 text-game-volt animate-pulse mb-6" />

            <h2 className="text-3xl font-black italic tracking-tighter uppercase text-white leading-none">
              ADMINISTRATIVE ROADMAP
            </h2>

            <p className="mt-6 text-slate-300 font-semibold leading-relaxed text-sm uppercase tracking-wider">
              OUR MISSION IS TO MODERNISE SPORTS CLUB INFRASTRUCTURE THROUGH IMMERSIVE, STYLISH DESIGN INTERFACES, 
              IMPROVING THE COOPERATIVE EXPERIENCE BETWEEN ATHLETES, REGISTERED COACHES, AND ADMINISTRATION WORKERS.
            </p>
          </div>

          <div>
            <div className="border-l-4 border-game-volt pl-4 py-1 mb-8">
              <span className="text-xs font-black tracking-widest text-game-volt uppercase block">
                ADMIN ADVANTAGE
              </span>
              <h2 className="text-3xl font-black italic tracking-tighter uppercase text-white">
                WHY CONNECT WITH BLUE EAGLE HUD?
              </h2>
            </div>

            <div className="space-y-4">
              {[
                { title: "HIGH FIDELITY VISUAL UX", desc: "Slanted console components, FUT cards, and glowing telemetry widgets." },
                { title: "CENTRAL LOBBY MONITORING", desc: "Automated registration desks, coach profile cards, and active brackets." },
                { title: "VERIFIED STATS ARRAYS", desc: "Digital verification desks allowing strict check parameters on certificates." },
                { title: "SECURE PAYMENT DESKS", desc: "Automated checkouts via Razorpay, complete with download metrics for verified receipts." }
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 bg-game-card/65 border border-slate-900 rounded-2xl p-4 glow-cyan-hover transition-all duration-300"
                >
                  <div className="bg-game-cyan/10 p-2 rounded-lg border border-game-cyan/20 text-game-cyan shrink-0 mt-0.5 animate-pulse">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black italic uppercase tracking-wider text-white">
                      {item.title}
                    </h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-6 max-w-5xl md:mx-auto mt-12">
        <div className="bg-gradient-to-r from-game-volt to-game-cyan rounded-3xl p-10 text-center relative overflow-hidden shimmer-glint shadow-[0_0_30px_rgba(204,255,0,0.3)]">
          {/* Parallelogram decorations inside background */}
          <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />
          
          <h2 className="text-4xl font-black italic tracking-tighter uppercase text-black leading-none mb-4">
            READY TO JOIN THE ACTIVE SQUAD?
          </h2>

          <p className="text-black text-xs md:text-sm font-black max-w-xl mx-auto uppercase tracking-wider mb-8">
            SYNCHRONISE PROFILE TODAY. UNLOCK TOURNAMENT MATCH LEAGUES, CERTIFIED COACHING CARD DECKS, AND DIGITAL MEMEBRSHIP TROPHIES.
          </p>

          <Link
            to="/register"
            className="
              inline-flex items-center gap-2 bg-black text-white hover:bg-slate-900 transition-all px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest italic
              shadow-[0_4px_10px_rgba(0,0,0,0.3)] hover:scale-105 active:scale-95 duration-300
            "
            style={{ clipPath: "polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)" }}
          >
            <span>INITIALIZE ATHLETE CAREER</span>
            <ArrowRight className="w-3.5 h-3.5 text-game-volt" />
          </Link>
        </div>
      </section>

    </div>
  );
}
