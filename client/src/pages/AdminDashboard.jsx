import { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Trophy, Clock, CheckCircle } from 'lucide-react';

export default function AdminDashboard() {
  const [athletes, setAthletes] = useState([]);
  // const [competitions, setCompetitions] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [athRes, compRes] = await Promise.all([
        axios.get('/api/registration/all', {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        }),
        axios.get('/api/competitions/admin', {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        })
      ]);

      setAthletes(athRes.data);

      setStats({
        totalAthletes: athRes.data.length,
        totalCompetitions: compRes.data.length,
        pendingDocuments: athRes.data.filter(a => a.documents?.some(d => d.status === 'pending')).length,
        upcomingEvents: compRes.data.filter(c => new Date(c.date) > new Date()).length
      });
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateDocumentStatus = async (profileId, documentType, status, remark = '') => {
    try {
      await axios.put('/api/registration/document-status', {
        profileId, documentType, status, remark
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      alert(`Document ${status} successfully!`);
      fetchData();
    } catch (err) {
      console.error(err);
      alert('Failed to update');
    }
  };

  if (loading) return <div className="text-center py-20 text-xl">Loading Dashboard...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-gray-600 mb-8">Manage Athletes, Competitions & Verifications</p>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl shadow">
            <Users className="w-10 h-10 text-blue-600 mb-4" />
            <h3 className="text-4xl font-bold">{stats.totalAthletes}</h3>
            <p className="text-gray-600">Total Athletes</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow">
            <Trophy className="w-10 h-10 text-amber-600 mb-4" />
            <h3 className="text-4xl font-bold">{stats.totalCompetitions}</h3>
            <p className="text-gray-600">Competitions</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow">
            <Clock className="w-10 h-10 text-orange-600 mb-4" />
            <h3 className="text-4xl font-bold text-orange-600">{stats.pendingDocuments}</h3>
            <p className="text-gray-600">Pending Documents</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow">
            <CheckCircle className="w-10 h-10 text-green-600 mb-4" />
            <h3 className="text-4xl font-bold">{stats.upcomingEvents}</h3>
            <p className="text-gray-600">Upcoming Events</p>
          </div>
        </div>

        {/* Recent Athletes Table */}
        <div className="bg-white rounded-2xl shadow mb-10">
          <div className="p-6 border-b flex justify-between items-center">
            <h2 className="text-2xl font-semibold">Recent Athlete Registrations</h2>
            <button onClick={fetchData} className="text-blue-600 hover:underline">Refresh</button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-4 text-left">Athlete Name</th>
                  <th className="p-4 text-left">Age Group</th>
                  <th className="p-4 text-left">Status</th>
                  <th className="p-4 text-left">Documents</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {athletes.slice(0, 10).map((ath) => (
                  <tr key={ath._id} className="border-t hover:bg-gray-50">
                    <td className="p-4 font-medium">{ath.fullName}</td>
                    <td className="p-4">{ath.ageGroup || 'N/A'}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        ath.registrationStatus === 'approved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {ath.registrationStatus}
                      </span>
                    </td>
                    <td className="p-4">{ath.documents?.length || 0} files</td>
                    <td className="p-4 text-center space-x-2">
                      <button
                        onClick={() => updateDocumentStatus(ath._id, 'aadhaar', 'approved')}
                        className="bg-green-600 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-green-700"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => updateDocumentStatus(ath._id, 'aadhaar', 'rejected', 'Invalid document')}
                        className="bg-red-600 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-red-700"
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
