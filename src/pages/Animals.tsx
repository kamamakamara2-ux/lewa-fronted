import React, { useEffect, useState } from 'react';
import { api } from '../api';

const Animals = ({ token }: { token: string }) => {
  const [animals, setAnimals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: '', species: '', gender: '', health_status: 'Healthy', tag_id: '', notes: ''
  });

  useEffect(() => {
    fetchAnimals();
  }, []);

  const fetchAnimals = async () => {
    setLoading(true);
    const res = await api.getAnimals(token);
    if (res.success) setAnimals(res.data);
    setLoading(false);
  };

  const handleSubmit = async () => {
    const res = await api.createAnimal(form, token);
    if (res.success) {
      setShowForm(false);
      setForm({ name: '', species: '', gender: '', health_status: 'Healthy', tag_id: '', notes: '' });
      fetchAnimals();
    }
  };

  const getHealthColor = (status: string) => {
    switch (status) {
      case 'Healthy': return 'bg-green-100 text-green-700';
      case 'Injured': return 'bg-red-100 text-red-700';
      case 'Sick': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-green-800">🦏 Animals</h1>
          <p className="text-gray-500 mt-1">Manage all tracked wildlife</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-xl font-medium transition"
        >
          ➕ Add Animal
        </button>
      </div>

      {/* Add Animal Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <h2 className="text-xl font-bold text-green-800 mb-4">Add New Animal</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              placeholder="Animal Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              placeholder="Species (e.g. Rhino, Elephant)"
              value={form.species}
              onChange={(e) => setForm({ ...form, species: e.target.value })}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <select
              value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
            <select
              value={form.health_status}
              onChange={(e) => setForm({ ...form, health_status: e.target.value })}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="Healthy">Healthy</option>
              <option value="Injured">Injured</option>
              <option value="Sick">Sick</option>
              <option value="Critical">Critical</option>
            </select>
            <input
              placeholder="Tag ID (e.g. RH001)"
              value={form.tag_id}
              onChange={(e) => setForm({ ...form, tag_id: e.target.value })}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              placeholder="Notes"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={handleSubmit}
              className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-xl font-medium transition"
            >
              Save Animal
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

      {/* Animals List */}
      {loading ? (
        <div className="text-center text-green-700 py-12">🦏 Loading animals...</div>
      ) : animals.length === 0 ? (
        <div className="text-center text-gray-500 py-12">
          <div className="text-6xl mb-4">🦏</div>
          <p>No animals registered yet. Add your first animal!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {animals.map((animal: any) => (
            <div key={animal.id} className="bg-white rounded-2xl shadow p-6 hover:shadow-lg transition">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-xl font-bold text-green-800">{animal.name}</h3>
                  <p className="text-gray-500">{animal.species}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getHealthColor(animal.health_status)}`}>
                  {animal.health_status}
                </span>
              </div>
              <div className="text-sm text-gray-600 space-y-1">
                {animal.tag_id && <p>🏷️ Tag: {animal.tag_id}</p>}
                {animal.gender && <p>⚤ Gender: {animal.gender}</p>}
                {animal.notes && <p>📝 {animal.notes}</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Animals;