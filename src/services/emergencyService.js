import axios from 'axios';

// Helper to get the auth token
const getAuthHeaders = () => {
  // In a real app, you'd get this from localStorage, cookies, or state management
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const startLocationShare = async (location, sharedWithUserIds = [], durationMinutes = 60) => {
  const { latitude, longitude } = location;
  const response = await axios.post('/api/emergency/share', {
    latitude,
    longitude,
    sharedWithUserIds,
    durationMinutes,
  }, getAuthHeaders());
  return response.data;
};

export const updateLocation = async (shareId, location) => {
  const { latitude, longitude } = location;
  return axios.put(`/api/emergency/share/${shareId}`, { latitude, longitude }, getAuthHeaders());
};

export const stopLocationShare = async (shareId) => {
  return axios.post(`/api/emergency/stop/${shareId}`, {}, getAuthHeaders());
};

export const getSharedLocation = async (shareId) => {
  const response = await axios.get(`/api/emergency/view/${shareId}`, getAuthHeaders());
  return response.data;
};