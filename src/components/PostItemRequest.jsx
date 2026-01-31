import React, { useState } from 'react';
import { postItemRequest } from '../services/itemRequestService';
import { authService } from '../services/authService';

const PostItemRequest = ({ onNewRequest }) => {
  const [itemDescription, setItemDescription] = useState('');
  const [requestType, setRequestType] = useState('borrow');
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!itemDescription) {
      setError('Please provide an item description.');
      return;
    }

    const user = authService.getCurrentUser();
    if (!user) {
      setError('You must be logged in to post a request.');
      return;
    }
    const requesterId = user._id;

    try {
      const newRequestData = {
        requesterId,
        itemDescription,
        requestType,
        location: requestType === 'borrow' ? '' : location,
      };
      const newRequest = await postItemRequest(newRequestData);
      setSuccess('Request posted successfully!');
      onNewRequest(newRequest);

      // Clear form
      setItemDescription('');
      setRequestType('borrow');
      setLocation('');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Request an Item or Errand</h2>
      {error && <p className="text-red-500 text-center mb-4">{error}</p>}
      {success && <p className="text-green-500 text-center mb-4">{success}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          value={itemDescription}
          onChange={(e) => setItemDescription(e.target.value)}
          className="w-full px-3 py-2 border rounded-md"
          placeholder="What do you need? (e.g., a USB-C cable, someone to pick up groceries from downtown)"
          rows="3"
        />
        <select
          value={requestType}
          onChange={(e) => setRequestType(e.target.value)}
          className="w-full px-3 py-2 border rounded-md"
        >
          <option value="borrow">Borrow Item</option>
          <option value="purchase">Purchase Item</option>
          <option value="errand">Run an Errand</option>
        </select>
        {(requestType === 'purchase' || requestType === 'errand') && (
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
            placeholder="Location (e.g., Campus Store, Downtown)"
          />
        )}
        <button type="submit" className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700">
          Post Request
        </button>
      </form>
    </div>
  );
};

export default PostItemRequest;