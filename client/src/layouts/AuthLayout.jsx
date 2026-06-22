
import { Trophy } from "lucide-react";

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen flex bg-slate-950 text-white">
      {/* Left Branding Section */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-linear-to-br from-blue-900 via-slate-900 to-black items-center justify-center p-12">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1517649763962-0c623066013b')] bg-cover bg-center"></div>

        <div className="relative z-10 max-w-xl text-center">
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center shadow-2xl">
              <Trophy size={50} />
            </div>
          </div>

          <h1 className="text-5xl font-extrabold mb-4 tracking-wide">
            BLUE EAGLE
          </h1>

          <p className="text-blue-200 text-xl leading-relaxed">
            Professional Sports Club Management Platform for athletes,
            coaches and administrators.
          </p>
        </div>
      </div>

      {/* Right Form Section */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-slate-950">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-2">{title}</h2>
            <p className="text-slate-400">{subtitle}</p>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
