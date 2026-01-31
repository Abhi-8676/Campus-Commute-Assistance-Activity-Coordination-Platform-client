import React, { useState } from 'react';
import { postGroupOrder } from '../services/groupOrderService';
import { authService } from '../services/authService';

const PostGroupOrder = ({ onNewOrder }) => {
  const [platform, setPlatform] = useState('Zomato');
  const [storeName, setStoreName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const user = authService.getCurrentUser();
    if (!user) {
      setError('You must be logged in to start a group order.');
      return;
    }
    const ordererId = user._id;

    try {
      const newOrderData = { ordererId, platform, storeName };
      const newOrder = await postGroupOrder(newOrderData);
      setSuccess('Group order posted successfully!');
      onNewOrder(newOrder);
      setStoreName('');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4 text-center">Start a Group Order</h3>
      {error && <p className="text-red-500 text-center mb-4">{error}</p>}
      {success && <p className="text-green-500 text-center mb-4">{success}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <select value={platform} onChange={e => setPlatform(e.target.value)} className="w-full px-3 py-2 border rounded-md">
          <option>Zomato</option>
          <option>Swiggy</option>
          <option>Blinkit</option>
          <option>Other</option>
        </select>
        <input type="text" value={storeName} onChange={e => setStoreName(e.target.value)} className="w-full px-3 py-2 border rounded-md" placeholder="Restaurant/Store Name (Optional)" />
        <button type="submit" className="w-full bg-orange-500 text-white py-2 rounded-md hover:bg-orange-600">Post Order</button>
      </form>
    </div>
  );
};

export default PostGroupOrder;