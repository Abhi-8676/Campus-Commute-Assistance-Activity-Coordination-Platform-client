import React from 'react';
import { requestToJoin, manageRequest } from '../services/carpoolService';
import { authService } from '../services/authService';

const CarpoolCard = ({ offer, onUpdate, currentUserId }) => {
  const isDriver = offer.driverId?._id === currentUserId;
  const hasRequested = offer.passengers.some(p => p.userId?._id === currentUserId);

  const handleJoin = async () => {
    try {
      const updatedOffer = await requestToJoin(offer._id, currentUserId);
      onUpdate(updatedOffer);
    } catch (error) {
      alert(error.message);
    }
  };

  const handleManage = async (passengerId, status) => {
    try {
        const updatedOffer = await manageRequest(offer._id, passengerId, status);
        onUpdate(updatedOffer);
    } catch (error) {
        alert(error.message);
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <p><span className="font-semibold">{offer.driverId?.name || 'A user'}</span> is driving from <span className="font-medium">{offer.origin}</span> to <span className="font-medium">{offer.destination}</span>.</p>
      <p className="text-sm text-gray-600">On: {new Date(offer.departureTime).toLocaleString()}</p>
      <p className="text-sm text-gray-600">Seats Available: <span className="font-bold">{offer.seatsAvailable}</span></p>
      
      {!isDriver && !hasRequested && offer.seatsAvailable > 0 && (
        <button onClick={handleJoin} className="mt-2 bg-green-500 text-white text-sm py-1 px-3 rounded-md hover:bg-green-600">Request to Join</button>
      )}
      {hasRequested && <p className="mt-2 text-sm text-blue-600">Your request is pending.</p>}

      {isDriver && offer.passengers.length > 0 && (
        <div className="mt-4">
          <h4 className="font-semibold">Passenger Requests:</h4>
          <ul className="list-disc list-inside">
            {offer.passengers.map(p => (
              <li key={p._id} className="text-sm flex justify-between items-center">
                <span>{p.userId?.name || 'A user'} - <span className="capitalize">{p.status}</span></span>
                {p.status === 'pending' && (
                  <div className="space-x-2">
                    <button onClick={() => handleManage(p._id, 'accepted')} className="text-green-600 hover:text-green-800">Accept</button>
                    <button onClick={() => handleManage(p._id, 'declined')} className="text-red-600 hover:text-red-800">Decline</button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

const CarpoolFeed = ({ offers, loading, error, onUpdate }) => {
  const user = authService.getCurrentUser();
  const currentUserId = user?._id;

  if (loading) return <p className="text-center mt-10">Loading carpool offers...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="mt-10">
      <h3 className="text-xl font-bold mb-4 text-center">Available Rides</h3>
      <div className="space-y-4">
        {offers.length === 0 ? (
          <p className="text-center text-gray-500">No carpool offers right now.</p>
        ) : (
          offers.map((offer) => (
            <CarpoolCard key={offer._id} offer={offer} onUpdate={onUpdate} currentUserId={currentUserId} />
          ))
        )}
      </div>
    </div>
  );
};

export default CarpoolFeed;