import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Clock, Send, ShieldAlert, ArrowRight, Terminal, Activity } from "lucide-react";

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Intact logic for mailing submissions
  };

  return (
    <div className="min-h-screen bg-game-dark text-white px-6 py-24 relative overflow-hidden cyber-grid select-none">
      
      {/* Background Neon Elements */}
      <div className="absolute w-120 h-120 bg-game-cyan/5 blur-[120px] rounded-full -top-40 -left-40 pointer-events-none" />
      <div className="absolute w-120 h-120 bg-game-volt/5 blur-[120px] rounded-full bottom-0 right-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 pt-10">
        
        {/* Header Lobby Help Desk */}
        <div className="text-center mb-16">
          <div className="relative inline-flex items-center gap-2 mb-4 bg-slate-900 border border-game-cyan/35 px-5 py-2 rounded-xl clip-slanted shadow-[0_0_20px_rgba(0,240,255,0.15)]">
            <Activity className="w-4 h-4 text-game-volt animate-pulse" />
            <span className="text-[10px] font-black tracking-[0.3em] text-game-volt uppercase">
              LOBBY HELP DESK // SUPPORT DESK
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none mb-4">
            CONNECT WITH
            <span className="block text-transparent bg-gradient-to-r from-game-cyan via-white to-game-volt bg-clip-text drop-shadow-[0_0_30px_rgba(0,240,255,0.3)] mt-2">
              THE CONTROLLER
            </span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-xs font-semibold uppercase tracking-wider leading-relaxed">
            TRANSMIT AN AGENT INQUIRY TICKET FOR REGISTRATIONS, BRACKET MATCHING, COACH CARD DECKS, AND ADMINISTRATIVE DISPUTES.
          </p>
        </div>

        {/* Form and Info Split Console */}
        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto items-stretch">
          
          {/* Left Side - Support Telemetry Console */}
          <div className="bg-game-card/90 border border-slate-800 rounded-3xl p-8 backdrop-blur-xl relative overflow-hidden scanlines flex flex-col justify-between shadow-[0_10px_35px_rgba(0,0,0,0.5)]">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-cyan to-transparent" />
            
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Terminal className="w-4 h-4 text-game-cyan animate-pulse" />
                <span className="text-[10px] font-black text-game-cyan tracking-[0.2em] uppercase">
                  SUPPORT COORDINATES
                </span>
              </div>
              <h2 className="text-3xl font-black italic tracking-tighter uppercase text-white mb-8">
                CLUB INFORMATION
              </h2>

              <div className="space-y-6">
                {[
                  { title: "ARENA BASE ADRESS", value: "Blue Eagle Sports Complex, Salt Lake, Kolkata, West Bengal, India", icon: MapPin },
                  { title: "TELEPHONE COORDINATE", value: "+91 98765 43210", icon: Phone },
                  { title: "ELECTRONIC TELEGRAM", value: "support@blueeaglesports.com", icon: Mail },
                  { title: "DESK TELEMETRY HOURS", value: "MONDAY - SATURDAY // 9:00 AM - 7:00 PM IST", icon: Clock },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex items-start gap-4 p-4 bg-slate-950/80 border border-slate-900 rounded-2xl glow-cyan-hover transition-all duration-300">
                      <div className="bg-game-cyan/10 p-2.5 rounded-xl border border-game-cyan/20 text-game-cyan shrink-0 animate-pulse">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[9px] font-black tracking-widest text-slate-500 block uppercase">
                          {item.title}
                        </span>
                        <span className="text-xs font-black tracking-wide text-white block mt-1 uppercase">
                          {item.value}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom active tag */}
            <div className="mt-8 pt-4 border-t border-slate-900 flex justify-between items-center text-[8px] font-black tracking-[0.2em] text-slate-500 uppercase">
              <span>DESK ONLINE PING: 12ms</span>
              <span className="text-game-volt">CONNECTED SECURE</span>
            </div>

          </div>

          {/* Right Side - Glassmorphic Ticket Form */}
          <div className="bg-game-card/90 border border-slate-800 rounded-3xl p-8 backdrop-blur-xl relative overflow-hidden scanlines shadow-[0_10px_35px_rgba(0,0,0,0.5)]">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-game-volt to-transparent" />
            
            <div className="text-center mb-6">
              <h2 className="text-2xl font-black italic tracking-tighter uppercase text-white">
                TRANSMIT TICKET
              </h2>
              <p className="text-[9px] font-black text-game-cyan tracking-[0.2em] uppercase mt-0.5">
                QUEUE IN LOBBY DATABASE DIRECT
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Name */}
              <div className="space-y-1">
                <label className="text-[9px] font-black tracking-widest text-slate-400 uppercase block">
                  FULL NAME
                </label>
                <input
                  type="text"
                  placeholder="ENTER CLIENT NAME"
                  className="
                    w-full px-4 py-3.5 bg-slate-950/80 border border-slate-900 rounded-xl
                    text-white placeholder-slate-700 focus:outline-none focus:border-game-cyan
                    focus:shadow-[0_0_20px_rgba(0,240,255,0.12)] transition-all font-semibold uppercase text-xs tracking-wider
                  "
                  required
                />
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="text-[9px] font-black tracking-widest text-slate-400 uppercase block">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  placeholder="ENTER COORDINATE EMAIL"
                  className="
                    w-full px-4 py-3.5 bg-slate-950/80 border border-slate-900 rounded-xl
                    text-white placeholder-slate-700 focus:outline-none focus:border-game-cyan
                    focus:shadow-[0_0_20px_rgba(0,240,255,0.12)] transition-all font-semibold uppercase text-xs tracking-wider
                  "
                  required
                />
              </div>

              {/* Subject */}
              <div className="space-y-1">
                <label className="text-[9px] font-black tracking-widest text-slate-400 uppercase block">
                  TICKET SUBJECT
                </label>
                <input
                  type="text"
                  placeholder="ENTER INQUIRY AREA"
                  className="
                    w-full px-4 py-3.5 bg-slate-950/80 border border-slate-900 rounded-xl
                    text-white placeholder-slate-700 focus:outline-none focus:border-game-cyan
                    focus:shadow-[0_0_20px_rgba(0,240,255,0.12)] transition-all font-semibold uppercase text-xs tracking-wider
                  "
                  required
                />
              </div>

              {/* Message */}
              <div className="space-y-1">
                <label className="text-[9px] font-black tracking-widest text-slate-400 uppercase block">
                  TRANSMISSION DATA
                </label>
                <textarea
                  rows="4"
                  placeholder="WRITE TICKET DETAIL LOG..."
                  className="
                    w-full px-4 py-3.5 bg-slate-950/80 border border-slate-900 rounded-xl
                    text-white placeholder-slate-700 focus:outline-none focus:border-game-cyan
                    focus:shadow-[0_0_20px_rgba(0,240,255,0.12)] transition-all font-semibold uppercase text-xs tracking-wider resize-none
                  "
                  required
                ></textarea>
              </div>

              {/* Submit trigger button */}
              <button
                type="submit"
                className="
                  w-full py-4 mt-2 bg-gradient-to-r from-game-volt to-game-cyan text-black font-black
                  uppercase tracking-widest italic rounded-xl shimmer-glint transition-all duration-300
                  shadow-[0_0_20px_rgba(204,255,0,0.2)] hover:shadow-[0_0_30px_rgba(204,255,0,0.5)]
                  hover:scale-[1.02] active:scale-95 text-xs flex items-center justify-center gap-1.5
                "
                style={{ clipPath: "polygon(5% 0%, 100% 0%, 95% 100%, 0% 100%)" }}
              >
                <Send className="w-3.5 h-3.5 fill-black text-black shrink-0" />
                <span>TRANSMIT TICKET</span>
              </button>

            </form>
          </div>

        </div>

        {/* Footer CTA slate card */}
        <div className="max-w-6xl mx-auto mt-20 px-1">
          <div className="bg-gradient-to-r from-game-volt to-game-cyan rounded-3xl p-10 text-center relative overflow-hidden shimmer-glint shadow-[0_0_30px_rgba(204,255,0,0.25)]">
            <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />
            
            <h2 className="text-4xl font-black italic tracking-tighter uppercase text-black leading-none mb-4">
              LAUNCH ACTIVE ATHLETE PROFILE
            </h2>

            <p className="text-black text-xs md:text-sm font-black max-w-xl mx-auto uppercase tracking-wider mb-8">
              JOIN THE SQUAD TODAY. COMPLETE THE REGISTER PROTOCOL AND INITIALISE MATCH PLAY MODE.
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
        </div>

      </div>
    </div>
  );
}
