import React, { useEffect, useState } from 'react';
import { api } from '../api';

const Alerts = ({ token }: { token: string }) => {
  const [alerts, setAlerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: '', description: '', alert_type: 'Poaching', severity: 'High', latitude: '', longitude: ''
  });

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    setLoading(true);
    const res = await api.getAlerts(token);
    if (res.success) setAlerts(res.data);
    setLoading(false);
  };

  const handleSubmit = async () => {
    const res = await fetch('http://localhost:3001/alerts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (data.success) {
      setShowForm(false);
      setForm({ title: '', description: '', alert_type: 'Poaching', severity: 'High', latitude: '', longitude: '' });
      fetchAlerts();
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'bg-red-100 text-red-700 border-red-300';
      case 'High': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'Medium': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'Low': return 'bg-blue-100 text-blue-700 border-blue-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-red-800">🚨 Alerts</h1>
          <p className="text-gray-500 mt-1">Monitor and manage wildlife alerts</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-medium transition"
        >
          ➕ Create Alert
        </button>
      </div>

      {/* Create Alert Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <h2 className="text-xl font-bold text-red-800 mb-4">Create New Alert</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              placeholder="Alert Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <select
              value={form.alert_type}
              onChange={(e) => setForm({ ...form, alert_type: e.target.value })}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="Poaching">Poaching</option>
              <option value="Injured Animal">Injured Animal</option>
              <option value="Intrusion">Intrusion</option>
              <option value="Disease">Disease</option>
              <option value="Other">Other</option>
            </select>
            <select
              value={form.severity}
              onChange={(e) => setForm({ ...form, severity: e.target.value })}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
            <input
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={handleSubmit}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-medium transition"
            >
              Create Alert
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-xl font-medium transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Alerts List */}
      {loading ? (
        <div className="text-center text-red-700 py-12">🚨 Loading alerts...</div>
      ) : alerts.length === 0 ? (
        <div className="text-center text-gray-500 py-12">
          <div className="text-6xl mb-4">✅</div>
          <p>No alerts! Everything is calm at Lewa.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {alerts.map((alert: any) => (
            <div key={alert.id} className={`bg-white rounded-2xl shadow p-6 border-l-4 ${getSeverityColor(alert.severity)}`}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{alert.title}</h3>
                  <p className="text-gray-500 mt-1">{alert.description}</p>
                  <div className="flex gap-3 mt-2">
                    <span className="text-sm text-gray-500">🏷️ {alert.alert_type}</span>
                    <span className={`text-sm px-2 py-1 rounded-full ${getSeverityColor(alert.severity)}`}>
                      {alert.severity}
                    </span>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${alert.status === 'Active' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                  {alert.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Alerts;