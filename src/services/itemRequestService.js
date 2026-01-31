const API_BASE_URL = '/api';

// Get all open item requests
export const getItemRequests = async () => {
  const response = await fetch(`${API_BASE_URL}/item-requests`);
  if (!response.ok) {
    throw new Error('Failed to fetch item requests.');
  }
  return response.json();
};

// Post a new item request
export const postItemRequest = async (requestData) => {
  const response = await fetch(`${API_BASE_URL}/item-requests`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(requestData),
  });
  if (!response.ok) {
    throw new Error('Failed to post item request.');
  }
  return response.json();
};

// Accept an item request
export const acceptItemRequest = async (requestId, fulfillerId) => {
  const response = await fetch(`${API_BASE_URL}/item-requests/${requestId}/accept`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fulfillerId }),
  });
  if (!response.ok) {
    throw new Error('Failed to accept item request.');
  }
  return response.json();
};