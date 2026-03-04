const API_URL = 'http://localhost:3001';

export const api = {
  login: async (email: string, password: string) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return res.json();
  },

  register: async (data: any) => {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  getAnimals: async (token: string) => {
    const res = await fetch(`${API_URL}/animals`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  },

  createAnimal: async (data: any, token: string) => {
    const res = await fetch(`${API_URL}/animals`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` 
      },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  getTracking: async (token: string) => {
    const res = await fetch(`${API_URL}/tracking`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  },

  getSightings: async (token: string) => {
    const res = await fetch(`${API_URL}/sightings`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  },

  getAlerts: async (token: string) => {
    const res = await fetch(`${API_URL}/alerts`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  },

  getActiveAlerts: async (token: string) => {
    const res = await fetch(`${API_URL}/alerts/active`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  },

  getDashboard: async (token: string) => {
    const res = await fetch(`${API_URL}/analytics/dashboard`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  },

  createDonation: async (data: any) => {
    const res = await fetch(`${API_URL}/donations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  getDonationStats: async (token: string) => {
    const res = await fetch(`${API_URL}/donations/stats`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  }
};