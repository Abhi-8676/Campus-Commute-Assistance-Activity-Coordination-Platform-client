import axios from 'axios';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const getNotifications = async () => {
  const response = await axios.get('/api/notifications', getAuthHeaders());
  return response.data;
};

export const markNotificationAsRead = async (id) => {
  const response = await axios.put(`/api/notifications/${id}/read`, {}, getAuthHeaders());
  return response.data;
};