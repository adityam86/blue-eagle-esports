import { Link, useLocation } from "react-router-dom";
import { Gamepad2, Award, Calendar, Users, Info, ShieldAlert, Phone, Trophy, User } from "lucide-react";

export default function Navbar() {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { name: "Lobby", path: "/", icon: Gamepad2 },
    { name: "About", path: "/about", icon: Info },
    { name: "Tournaments", path: "/competitions", icon: Trophy },
    { name: "Athletes", path: "/athletes", icon: Users },
    { name: "Coaches", path: "/coaches", icon: User },
    { name: "Achievements", path: "/achievements", icon: Award },
    { name: "Contact", path: "/contact", icon: Phone },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4">
      {/* Floating HUD Container */}
      <div className="mx-auto max-w-7xl bg-game-dark/85 backdrop-blur-xl border border-game-cyan/20 rounded-2xl shadow-[0_0_30px_rgba(0,240,255,0.15)] transition-all duration-300">
        <div className="flex items-center justify-between px-6 py-3">
          
          {/* Logo Left - Slanted Esports Header */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative bg-gradient-to-r from-game-cyan to-game-volt p-1.5 rounded-lg clip-fut-badge shadow-[0_0_15px_rgba(0,240,255,0.4)]">
              <Gamepad2 className="w-5 h-5 text-black" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl font-black tracking-wider text-white uppercase italic leading-none group-hover:text-game-cyan transition-colors">
                BLUE EAGLE<span className="text-game-volt">FC</span>
              </h1>
              <span className="text-[9px] font-bold tracking-[0.2em] text-game-cyan uppercase leading-none mt-0.5">
                ATHLETE SYSTEM HUD
              </span>
            </div>
          </Link>

          {/* Center Navigation - Horizontal Slate Tabs */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`
                    relative px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider 
                    flex items-center gap-1.5 transition-all duration-300 border-b-2
                    ${active 
                      ? "text-game-cyan border-game-cyan bg-game-cyan/5 shadow-[inset_0_0_15px_rgba(0,240,255,0.05)]" 
                      : "text-slate-400 border-transparent hover:text-white hover:bg-slate-800/40 hover:border-slate-700"
                    }
                  `}
                >
                  <Icon className={`w-3.5 h-3.5 ${active ? "text-game-cyan animate-pulse" : "text-slate-400 group-hover:text-white"}`} />
                  <span>{link.name}</span>
                  
                  {active && (
                    <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-game-volt rounded-full shadow-[0_0_8px_#ccff00]" />
                  )}
                </Link>
              );
            })}

            {token && (
              <Link
                to="/my-competitions"
                className={`
                  px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider 
                  flex items-center gap-1.5 transition-all duration-300 border-b-2
                  ${isActive("/my-competitions") 
                    ? "text-game-cyan border-game-cyan bg-game-cyan/5 shadow-[inset_0_0_15px_rgba(0,240,255,0.05)]" 
                    : "text-slate-400 border-transparent hover:text-white hover:bg-slate-800/40 hover:border-slate-700"
                  }
                `}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>My Career</span>
              </Link>
            )}
          </nav>

          {/* Right Side Buttons - Slanted Console Triggers */}
          <div className="flex items-center gap-4">
            {/* Login - Slanted Border Trigger */}
            <Link
              to="/login"
              className="
                relative overflow-hidden group px-5 py-2 rounded-lg border border-game-cyan/40
                text-game-cyan text-xs font-black uppercase tracking-wider italic
                transition-all duration-300 hover:border-game-cyan hover:shadow-[0_0_15px_rgba(0,240,255,0.4)]
                hover:scale-105 active:scale-95 bg-game-dark/40
              "
              style={{ clipPath: "polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)" }}
            >
              <span className="relative z-10 flex items-center gap-1">
                LOBBY
              </span>
              <div className="absolute inset-0 bg-game-cyan/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>

            {/* Register - Glowing Neon Volt Trigger */}
            <Link
              to="/register"
              className="
                relative overflow-hidden group px-6 py-2 rounded-lg bg-gradient-to-r from-game-volt to-game-cyan
                text-black text-xs font-black uppercase tracking-wider italic shimmer-glint
                transition-all duration-300 hover:scale-105 active:scale-95
                shadow-[0_0_20px_rgba(204,255,0,0.35)] hover:shadow-[0_0_30px_rgba(204,255,0,0.6)]
              "
              style={{ clipPath: "polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)" }}
            >
              <span className="relative z-10">
                START CAREER
              </span>
            </Link>
          </div>

        </div>
      </div>
    </header>
  );
}
