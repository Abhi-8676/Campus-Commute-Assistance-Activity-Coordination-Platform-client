import axios from 'axios';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const createUrgentRequest = async (requestData) => {
  const response = await axios.post('/api/urgent-requests', requestData, getAuthHeaders());
  return response.data;
};

export const getUrgentRequests = async () => {
  const response = await axios.get('/api/urgent-requests', getAuthHeaders());
  return response.data;
};

export const updateUrgentRequestStatus = async (id, status) => {
  const response = await axios.put(`/api/urgent-requests/${id}/status`, { status }, getAuthHeaders());
  return response.data;
};