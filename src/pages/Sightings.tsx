import React, { useEffect, useState } from 'react';
import { api } from '../api';

const Sightings = ({ token }: { token: string }) => {
  const [sightings, setSightings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    animal_id: '', location_name: '', description: '', latitude: '', longitude: ''
  });

  useEffect(() => {
    fetchSightings();
  }, []);

  const fetchSightings = async () => {
    setLoading(true);
    const res = await api.getSightings(token);
    if (res.success) setSightings(res.data);
    setLoading(false);
  };

  const handleSubmit = async () => {
    const res = await fetch('http://localhost:3001/sightings', {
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
      setForm({ animal_id: '', location_name: '', description: '', latitude: '', longitude: '' });
      fetchSightings();
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-blue-800">👁️ Sightings</h1>
          <p className="text-gray-500 mt-1">Track animal sightings across Lewa</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition"
        >
          ➕ Report Sighting
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <h2 className="text-xl font-bold text-blue-800 mb-4">Report New Sighting</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              placeholder="Animal ID"
              value={form.animal_id}
              onChange={(e) => setForm({ ...form, animal_id: e.target.value })}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              placeholder="Location Name (e.g. North Zone)"
              value={form.location_name}
              onChange={(e) => setForm({ ...form, location_name: e.target.value })}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              placeholder="Latitude (e.g. 0.2345)"
              value={form.latitude}
              onChange={(e) => setForm({ ...form, latitude: e.target.value })}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              placeholder="Longitude (e.g. 37.4567)"
              value={form.longitude}
              onChange={(e) => setForm({ ...form, longitude: e.target.value })}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 md:col-span-2"
            />
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={handleSubmit}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition"
            >
              Save Sighting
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

      {loading ? (
        <div className="text-center text-blue-700 py-12">👁️ Loading sightings...</div>
      ) : sightings.length === 0 ? (
        <div className="text-center text-gray-500 py-12">
          <div className="text-6xl mb-4">👁️</div>
          <p>No sightings recorded yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sightings.map((sighting: any) => (
            <div key={sighting.id} className="bg-white rounded-2xl shadow p-6 hover:shadow-lg transition">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">👁️</span>
                <div>
                  <h3 className="font-bold text-gray-800">Sighting #{sighting.id}</h3>
                  <p className="text-gray-500 text-sm">{sighting.location_name}</p>
                </div>
              </div>
              {sighting.description && (
                <p className="text-gray-600 text-sm mt-2">{sighting.description}</p>
              )}
              <p className="text-gray-400 text-xs mt-3">
                📅 {new Date(sighting.sighted_at || sighting.created_at).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Sightings;