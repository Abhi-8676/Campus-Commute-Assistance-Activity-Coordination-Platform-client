import axios from 'axios';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const getActiveShares = async () => {
  const response = await axios.get('/api/admin/active-shares', getAuthHeaders());
  return response.data;
};

export const getAuditLogs = async () => {
  const response = await axios.get('/api/admin/audit-logs', getAuthHeaders());
  return response.data;
};