import React, { useState } from 'react';
import { postTravelAnnouncement } from '../services/travelService';
import { authService } from '../services/authService';

const PostTravel = ({ onNewAnnouncement }) => {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [travelMode, setTravelMode] = useState('other');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!origin || !destination || !date || !time) {
      setError('Please fill in all required fields.');
      return;
    }

    const travelDateTime = new Date(`${date}T${time}`);

    const user = authService.getCurrentUser();
    if (!user) {
      setError('You must be logged in to post a travel plan.');
      return;
    }
    const userId = user._id;

    try {
      const newAnnouncementData = {
        userId,
        origin,
        destination,
        travelDateTime: travelDateTime.toISOString(),
        travelMode,
      };

      const newAnnouncement = await postTravelAnnouncement(newAnnouncementData);

      setSuccess('Travel announcement posted successfully!');
      onNewAnnouncement(newAnnouncement); // Notify parent component

      // Clear form
      setOrigin('');
      setDestination('');
      setDate('');
      setTime('');
      setTravelMode('other');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Post a Travel Announcement</h2>
      {error && <p className="text-red-500 text-center mb-4">{error}</p>}
      {success && <p className="text-green-500 text-center mb-4">{success}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" value={origin} onChange={(e) => setOrigin(e.target.value)} className="w-full px-3 py-2 border rounded-md" placeholder="Origin"/>
        <input type="text" value={destination} onChange={(e) => setDestination(e.target.value)} className="w-full px-3 py-2 border rounded-md" placeholder="Destination"/>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-3 py-2 border rounded-md"/>
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="w-full px-3 py-2 border rounded-md"/>
        </div>
        <select value={travelMode} onChange={(e) => setTravelMode(e.target.value)} className="w-full px-3 py-2 border rounded-md">
          <option value="other">Other</option>
          <option value="car">Car</option>
          <option value="bus">Bus</option>
          <option value="train">Train</option>
          <option value="walk">Walk</option>
        </select>
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">
          Post Announcement
        </button>
      </form>
    </div>
  );
};

export default PostTravel;