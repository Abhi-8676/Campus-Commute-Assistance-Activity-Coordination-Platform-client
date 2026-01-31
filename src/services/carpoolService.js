const API_BASE_URL = '/api';

export const getCarpoolOffers = async () => {
  const response = await fetch(`${API_BASE_URL}/carpools`);
  if (!response.ok) throw new Error('Failed to fetch carpool offers.');
  return response.json();
};

export const postCarpoolOffer = async (offerData) => {
  const response = await fetch(`${API_BASE_URL}/carpools`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(offerData),
  });
  if (!response.ok) throw new Error('Failed to post carpool offer.');
  return response.json();
};

export const requestToJoin = async (carpoolId, userId) => {
    const response = await fetch(`${API_BASE_URL}/carpools/${carpoolId}/request`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId }),
    });
    if (!response.ok) throw new Error('Failed to request join.');
    return response.json();
};

export const manageRequest = async (carpoolId, passengerId, status) => {
    const response = await fetch(`${API_BASE_URL}/carpools/${carpoolId}/passengers/${passengerId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
    });
    if (!response.ok) throw new Error('Failed to manage request.');
    return response.json();
};