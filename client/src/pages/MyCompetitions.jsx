import { useState, useEffect } from 'react';
import axios from 'axios';
import { Trophy, Download, Medal } from 'lucide-react';

export default function MyCompetitions() {
  const [competitions, setCompetitions] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyData = async () => {
    try {
      // You can combine both in one API later
      const res = await axios.get('/api/competitions/my', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setCompetitions(res.data);
      // Mock achievements for now (you can create a real endpoint)
      setAchievements([
        { id: 1, name: "Inter School Championship", result: "Gold", date: "2025-12-15" },
        { id: 2, name: "District Level Meet", result: "Silver", date: "2026-01-20" }
      ]);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchMyData();
  }, []);

  const downloadCertificate = (comp) => {
    alert(`Downloading certificate for ${comp.name}...`);
    // Connect to your certificate API here
  };

  if (loading) return <div className="text-center py-20 text-xl">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">My Competitions & Achievements</h1>

        {/* Upcoming & Participated Competitions */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
            <Trophy className="text-amber-600" /> My Competitions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {competitions.map(comp => (
              <div key={comp._id} className="bg-white rounded-2xl shadow p-6">
                <h3 className="text-xl font-semibold">{comp.name}</h3>
                <p className="text-gray-600 mt-2">{new Date(comp.date).toLocaleDateString()}</p>
                <p className="text-green-600 font-medium mt-1">₹{comp.fees?.amount}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements & Certificates */}
        <div>
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
            <Medal className="text-amber-600" /> Achievements & Certificates
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map(ach => (
              <div key={ach.id} className="bg-white rounded-2xl shadow p-6 border border-amber-200">
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{ach.name}</h3>
                    <p className="text-amber-600 font-medium">{ach.result} Medal</p>
                  </div>
                  <Trophy className="w-10 h-10 text-amber-500" />
                </div>

                <button
                  onClick={() => downloadCertificate(ach)}
                  className="mt-6 w-full bg-linear-to-r from-amber-500 to-yellow-600 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 hover:from-amber-600 hover:to-yellow-700"
                >
                  <Download /> Download Certificate
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
