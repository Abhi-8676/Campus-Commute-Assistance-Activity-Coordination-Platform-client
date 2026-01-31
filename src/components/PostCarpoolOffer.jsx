import React, { useState } from 'react';
import { postCarpoolOffer } from '../services/carpoolService';
import { authService } from '../services/authService';

const PostCarpoolOffer = ({ onNewOffer }) => {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [departureTime, setDepartureTime] = useState('');
  const [seatsAvailable, setSeatsAvailable] = useState(1);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!origin || !destination || !departureTime || seatsAvailable < 1) {
      setError('Please fill in all fields correctly.');
      return;
    }

    const user = authService.getCurrentUser();
    if (!user) {
      setError('You must be logged in to offer a ride.');
      return;
    }

    const driverId = user._id;

    try {
      const newOfferData = {
        driverId,
        origin,
        destination,
        departureTime: new Date(departureTime).toISOString(),
        seatsAvailable: Number(seatsAvailable),
      };
      const newOffer = await postCarpoolOffer(newOfferData);
      setSuccess('Carpool offer posted successfully!');
      onNewOffer(newOffer);
      // Clear form
      setOrigin(''); setDestination(''); setDepartureTime(''); setSeatsAvailable(1);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4 text-center">Offer a Ride</h3>
      {error && <p className="text-red-500 text-center mb-4">{error}</p>}
      {success && <p className="text-green-500 text-center mb-4">{success}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" value={origin} onChange={e => setOrigin(e.target.value)} className="w-full px-3 py-2 border rounded-md" placeholder="Origin" />
        <input type="text" value={destination} onChange={e => setDestination(e.target.value)} className="w-full px-3 py-2 border rounded-md" placeholder="Destination" />
        <input type="datetime-local" value={departureTime} onChange={e => setDepartureTime(e.target.value)} className="w-full px-3 py-2 border rounded-md" />
        <div>
          <label htmlFor="seats" className="block text-sm font-medium text-gray-700">Seats Available</label>
          <input id="seats" type="number" min="1" value={seatsAvailable} onChange={e => setSeatsAvailable(e.target.value)} className="w-full px-3 py-2 border rounded-md" />
        </div>
        <button type="submit" className="w-full bg-purple-600 text-white py-2 rounded-md hover:bg-purple-700">Post Offer</button>
      </form>
    </div>
  );
};

export default PostCarpoolOffer;