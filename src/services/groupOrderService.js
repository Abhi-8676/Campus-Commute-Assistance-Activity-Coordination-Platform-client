const API_BASE_URL = '/api';

export const getGroupOrders = async () => {
  const response = await fetch(`${API_BASE_URL}/group-orders`);
  if (!response.ok) throw new Error('Failed to fetch group orders.');
  return response.json();
};

export const postGroupOrder = async (orderData) => {
  const response = await fetch(`${API_BASE_URL}/group-orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderData),
  });
  if (!response.ok) throw new Error('Failed to post group order.');
  return response.json();
};

export const requestItem = async (orderId, requestData) => {
    const response = await fetch(`${API_BASE_URL}/group-orders/${orderId}/request`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestData),
    });
    if (!response.ok) throw new Error('Failed to request item.');
    return response.json();
};

export const manageRequest = async (orderId, subRequestId, status) => {
    const response = await fetch(`${API_BASE_URL}/group-orders/${orderId}/sub-requests/${subRequestId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
    });
    if (!response.ok) throw new Error('Failed to manage request.');
    return response.json();
};