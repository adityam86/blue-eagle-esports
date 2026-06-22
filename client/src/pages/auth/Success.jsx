
import { Link } from "react-router-dom";

export default function Success() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6 text-white">

      <div
        className="
          bg-slate-900
          border border-slate-800
          rounded-3xl p-12
          text-center max-w-lg w-full
        "
      >

        <div className="text-7xl mb-6">
          ✅
        </div>

        <h1 className="text-4xl font-extrabold mb-4 text-green-400">
          Payment Successful
        </h1>

        <p className="text-slate-400 mb-8 text-lg">
          Welcome to Blue Eagle Sports Club.
        </p>

        <Link
          to="/"
          className="
            inline-block px-8 py-4
            rounded-2xl
            bg-blue-600 hover:bg-blue-700
            transition-all duration-300
            font-bold
          "
        >
          Go To Homepage
        </Link>

      </div>

    </div>
  );
}
