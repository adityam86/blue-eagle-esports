
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">

      <h1 className="text-5xl font-extrabold mb-10 text-center">
        Admin Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        <Link
          to="/admin/athletes"
          className="bg-slate-900 p-10 rounded-3xl border border-slate-800 hover:border-blue-500 transition-all duration-300"
        >
          <h2 className="text-3xl font-bold mb-3">
            Athletes
          </h2>

          <p className="text-slate-400">
            Manage athlete profiles and details.
          </p>
        </Link>

        <Link
          to="/admin/coaches"
          className="bg-slate-900 p-10 rounded-3xl border border-slate-800 hover:border-blue-500 transition-all duration-300"
        >
          <h2 className="text-3xl font-bold mb-3">
            Coaches
          </h2>

          <p className="text-slate-400">
            Manage coach information.
          </p>
        </Link>

        <Link
          to="/admin/competitions"
          className="bg-slate-900 p-10 rounded-3xl border border-slate-800 hover:border-blue-500 transition-all duration-300"
        >
          <h2 className="text-3xl font-bold mb-3">
            Competitions
          </h2>

          <p className="text-slate-400">
            Manage tournaments and events.
          </p>
        </Link>

      </div>

    </div>
  );
}
