import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, UserCog, Trophy, CreditCard, LogOut, Menu, X, Shield, Activity } from 'lucide-react';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Athletes', path: '/admin/athletes', icon: Users },
    { name: 'Coaches', path: '/admin/coaches', icon: UserCog },
    { name: 'Competitions', path: '/admin/competitions', icon: Trophy },
    { name: 'Payments', path: '/admin/payments', icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-game-dark flex font-game text-white relative overflow-hidden select-none">
      
      {/* Background grids */}
      <div className="absolute inset-0 cyber-grid opacity-15 pointer-events-none z-0" />
      <div className="absolute w-96 h-96 bg-game-cyan/5 blur-[100px] rounded-full -top-48 -left-48 pointer-events-none z-0" />
      <div className="absolute w-96 h-96 bg-game-volt/5 blur-[100px] rounded-full -bottom-48 right-0 pointer-events-none z-0" />

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/80 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Esports Tactical Deck */}
      <aside className={`
        fixed inset-y-0 left-0 bg-game-card/95 border-r border-slate-900 w-64 z-50 transform 
        transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 flex flex-col 
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} scanlines shadow-2xl
      `}>
        {/* Sidebar Header */}
        <div className="p-6 border-b border-slate-900 flex items-center justify-between bg-slate-950/40">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-game-cyan animate-pulse" />
            <div>
              <h2 className="text-md font-black tracking-[0.2em] text-white italic leading-none">ADMIN HUB</h2>
              <span className="text-[7px] text-slate-500 font-bold uppercase tracking-widest block mt-1">MANAGER STAGE</span>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white transition cursor-pointer">
            <X size={20} />
          </button>
        </div>

        {/* Navigation Deck */}
        <nav className="flex-1 px-4 space-y-2.5 mt-8 relative z-10">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === '/admin'}
              className={({ isActive }) => 
                `flex items-center gap-3.5 px-4 py-3.5 rounded-xl transition-all duration-300 uppercase tracking-widest text-[9px] font-black border ${
                  isActive 
                    ? 'bg-gradient-to-r from-game-cyan to-game-volt text-black border-transparent shadow-lg shadow-game-cyan/20 scale-[1.02]' 
                    : 'text-slate-500 border-transparent hover:bg-slate-900/60 hover:text-white hover:border-slate-800'
                }`
              }
              onClick={() => setSidebarOpen(false)}
            >
              <item.icon size={16} />
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer Logout Trigger */}
        <div className="p-4 border-t border-slate-900 bg-slate-950/20 relative z-10">
          <button 
            onClick={handleLogout}
            className="
              flex items-center justify-center gap-3.5 px-4 py-3.5 w-full rounded-xl border border-game-crimson/20 
              text-game-crimson hover:bg-game-crimson hover:text-white transition-all duration-300 font-black 
              uppercase tracking-widest text-[9px] italic cursor-pointer hover:shadow-[0_0_15px_rgba(255,0,85,0.3)]
            "
          >
            <LogOut size={16} />
            <span>TERMINATE LOBBY</span>
          </button>
        </div>
      </aside>

      {/* Main Content viewport */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden relative z-10">
        
        {/* Mobile top HUD header */}
        <header className="bg-game-card/90 border-b border-slate-900 px-6 py-4 flex items-center lg:hidden scanlines z-30 justify-between">
          <button onClick={() => setSidebarOpen(true)} className="text-slate-400 hover:text-white transition cursor-pointer">
            <Menu size={22} />
          </button>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-game-cyan" />
            <h1 className="text-xs font-black uppercase tracking-[0.2em] italic text-white">ADMIN PORTAL</h1>
          </div>
          <div className="w-6" /> {/* spacer */}
        </header>

        {/* Dashboard Child Viewport wrapper */}
        <div className="flex-1 overflow-auto p-6 md:p-8">
          <Outlet />
        </div>
      </main>

    </div>
  );
}
