const API_BASE_URL = '/api';

/**
 * Fetches all travel announcements.
 * @returns {Promise<any>} A promise that resolves to the list of announcements.
 */
export const getTravelAnnouncements = async () => {
  const response = await fetch(`${API_BASE_URL}/travel-announcements`);
  if (!response.ok) {
    throw new Error('Failed to fetch announcements.');
  }
  return response.json();
};

/**
 * Posts a new travel announcement.
 * @param {object} announcementData - The data for the new announcement.
 * @returns {Promise<any>} A promise that resolves to the newly created announcement.
 */
export const postTravelAnnouncement = async (announcementData) => {
  const response = await fetch(`${API_BASE_URL}/travel-announcements`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(announcementData),
  });

  if (!response.ok) {
    throw new Error('Failed to post announcement.');
  }
  return response.json();
};