import React, { useEffect, useState } from 'react';

const Donations = ({ token }: { token: string }) => {
  const [stats, setStats] = useState<any>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    donor_name: '', donor_email: '', amount: '', currency: 'KES', payment_method: 'M-PESA', notes: ''
  });
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const res = await fetch('http://localhost:3001/donations/stats', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    if (data.success) setStats(data.data);
  };

  const handleSubmit = async () => {
    const res = await fetch('http://localhost:3001/donations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, amount: parseFloat(form.amount) })
    });
    const data = await res.json();
    if (data.success) {
      setSuccess(true);
      setShowForm(false);
      setForm({ donor_name: '', donor_email: '', amount: '', currency: 'KES', payment_method: 'M-PESA', notes: '' });
      fetchStats();
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-yellow-800">💚 Donations</h1>
          <p className="text-gray-500 mt-1">Support Lewa Wildlife Conservation</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-3 rounded-xl font-medium transition"
        >
          💝 Donate Now
        </button>
      </div>

      {success && (
        <div className="bg-green-100 text-green-700 p-4 rounded-xl mb-6 text-center font-medium">
          🎉 Thank you for your donation! You are helping protect wildlife!
        </div>
      )}

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow p-6 border-l-4 border-yellow-500">
            <div className="text-4xl mb-2">💰</div>
            <div className="text-3xl font-bold text-yellow-800">KES {stats.total_amount_kes || 0}</div>
            <div className="text-gray-500 mt-1">Total Raised (KES)</div>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 border-l-4 border-green-500">
            <div className="text-4xl mb-2">👥</div>
            <div className="text-3xl font-bold text-green-800">{stats.total_donors || 0}</div>
            <div className="text-gray-500 mt-1">Total Donors</div>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 border-l-4 border-blue-500">
            <div className="text-4xl mb-2">📊</div>
            <div className="text-3xl font-bold text-blue-800">{stats.total_donations || 0}</div>
            <div className="text-gray-500 mt-1">Total Donations</div>
          </div>
        </div>
      )}

      {/* Donation Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <h2 className="text-xl font-bold text-yellow-800 mb-4">Make a Donation</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              placeholder="Your Name"
              value={form.donor_name}
              onChange={(e) => setForm({ ...form, donor_name: e.target.value })}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <input
              placeholder="Your Email"
              value={form.donor_email}
              onChange={(e) => setForm({ ...form, donor_email: e.target.value })}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <input
              placeholder="Amount"
              type="number"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <select
              value={form.payment_method}
              onChange={(e) => setForm({ ...form, payment_method: e.target.value })}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            >
              <option value="M-PESA">M-PESA</option>
              <option value="Credit Card">Credit Card</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="PayPal">PayPal</option>
            </select>
            <input
              placeholder="Notes (optional)"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500 md:col-span-2"
            />
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={handleSubmit}
              className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-3 rounded-xl font-medium transition"
            >
              💝 Complete Donation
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

      {/* Info */}
      <div className="bg-green-50 rounded-2xl p-6 border border-green-200">
        <h2 className="text-xl font-bold text-green-800 mb-3">🦏 Why Donate?</h2>
        <p className="text-gray-600">Your donation helps Lewa Wildlife Conservancy protect endangered species including Black Rhinos, Grevy's Zebras, and African Wild Dogs. Every contribution makes a difference!</p>
      </div>
    </div>
  );
};

export default Donations;