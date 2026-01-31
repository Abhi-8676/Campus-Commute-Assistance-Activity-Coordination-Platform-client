import React from 'react';
import { acceptItemRequest } from '../services/itemRequestService';
import { authService } from '../services/authService';

const ItemRequestCard = ({ request, onAccept }) => {
  const user = authService.getCurrentUser();
  const currentUserId = user?._id;

  const handleAccept = async () => {
    try {
      if (window.confirm('Are you sure you want to accept this request?')) {
        await acceptItemRequest(request._id, currentUserId);
        onAccept(request._id);
      }
    } catch (error) {
      console.error("Failed to accept request:", error);
      alert("Failed to accept request. It might have already been taken.");
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
        <div>
          <p className="text-sm text-gray-600">
            <span className="font-semibold">{request.requesterId?.name || 'A user'}</span> needs to:
          </p>
          <p className="text-lg font-medium mt-1">{request.itemDescription}</p>
          {request.location && (
            <p className="text-sm text-gray-500 mt-1">
              Location: <span className="font-medium">{request.location}</span>
            </p>
          )}
        </div>
        <span className="text-xs text-gray-800 capitalize bg-yellow-200 px-2 py-1 rounded-full self-start sm:self-center">
          {request.requestType}
        </span>
      </div>
      <div className="mt-4 flex justify-between items-center">
        <p className="text-xs text-gray-400">
          Posted on: {new Date(request.createdAt).toLocaleDateString()}
        </p>
        {request.requesterId?._id !== currentUserId && (
          <button
            onClick={handleAccept}
            className="bg-indigo-600 text-white text-sm py-1 px-3 rounded-md hover:bg-indigo-700"
          >
            Accept
          </button>
        )}
      </div>
    </div>
  );
};

const ItemRequestFeed = ({ requests, loading, error, onUpdateRequest }) => {
  if (loading) {
    return <p className="text-center mt-10">Loading item requests...</p>;
  }

  if (error) {
    return <p className="text-center mt-10 text-red-500">{error}</p>;
  }

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">Item & Errand Requests</h2>
      <div className="space-y-4">
        {requests.length === 0 ? (
          <p className="text-center text-gray-500">No open requests right now.</p>
        ) : (
          requests.map((req) => (
            <ItemRequestCard key={req._id} request={req} onAccept={onUpdateRequest} />
          ))
        )}
      </div>
    </div>
  );
};

export default ItemRequestFeed;