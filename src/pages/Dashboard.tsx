import React, { useEffect, useState } from 'react';
import { api } from '../api';

const Dashboard = ({ token, user }: { token: string, user: any }) => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.getDashboard(token);
        if (res.success) setStats(res.data);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchStats();
  }, [token]);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="text-green-700 text-xl">🦏 Loading dashboard...</div>
    </div>
  );

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-green-800">Welcome, {user?.name}! 👋</h1>
        <p className="text-gray-500 mt-1">Lewa Wildlife Conservation Dashboard</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow p-6 border-l-4 border-green-500">
          <div className="text-4xl mb-2">🦏</div>
          <div className="text-3xl font-bold text-green-800">{stats?.total_animals || 0}</div>
          <div className="text-gray-500 mt-1">Total Animals</div>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 border-l-4 border-blue-500">
          <div className="text-4xl mb-2">👁️</div>
          <div className="text-3xl font-bold text-blue-800">{stats?.total_sightings || 0}</div>
          <div className="text-gray-500 mt-1">Total Sightings</div>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 border-l-4 border-red-500">
          <div className="text-4xl mb-2">🚨</div>
          <div className="text-3xl font-bold text-red-800">{stats?.active_alerts || 0}</div>
          <div className="text-gray-500 mt-1">Active Alerts</div>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 border-l-4 border-yellow-500">
          <div className="text-4xl mb-2">💚</div>
          <div className="text-3xl font-bold text-yellow-800">KSH {stats?.total_donations_ksh || 0}</div>
          <div className="text-gray-500 mt-1">Total Donations</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-bold text-green-800 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="bg-green-50 hover:bg-green-100 text-green-700 font-medium py-4 px-4 rounded-xl transition">
            ➕ Add Animal
          </button>
          <button className="bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium py-4 px-4 rounded-xl transition">
            👁️ Report Sighting
          </button>
          <button className="bg-red-50 hover:bg-red-100 text-red-700 font-medium py-4 px-4 rounded-xl transition">
            🚨 Create Alert
          </button>
          <button className="bg-yellow-50 hover:bg-yellow-100 text-yellow-700 font-medium py-4 px-4 rounded-xl transition">
            📊 View Analytics
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;