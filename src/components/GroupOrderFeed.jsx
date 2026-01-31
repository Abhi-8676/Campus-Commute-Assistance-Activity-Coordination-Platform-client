import React, { useState } from 'react';
import { requestItem, manageRequest } from '../services/groupOrderService';
import { authService } from '../services/authService';

const GroupOrderCard = ({ order, onUpdate, currentUserId }) => {
  const [items, setItems] = useState('');
  const isOrderer = order.ordererId?._id === currentUserId;

  const handleRequest = async (e) => {
    e.preventDefault();
    if (!items) return;
    try {
      const updatedOrder = await requestItem(order._id, { requesterId: currentUserId, items: items.split(',') });
      onUpdate(updatedOrder);
      setItems('');
    } catch (error) {
      alert(error.message);
    }
  };

  const handleManage = async (subRequestId, status) => {
    try {
        const updatedOrder = await manageRequest(order._id, subRequestId, status);
        onUpdate(updatedOrder);
    } catch (error) {
        alert(error.message);
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <p><span className="font-semibold">{order.ordererId?.name || 'A user'}</span> is ordering from <span className="font-medium">{order.platform}</span> {order.storeName && `(${order.storeName})`}.</p>
      <p className="text-sm text-gray-600">Status: <span className="capitalize font-medium">{order.status}</span></p>
      
      {!isOrderer && (
        <form onSubmit={handleRequest} className="mt-2 space-y-2">
          <input type="text" value={items} onChange={e => setItems(e.target.value)} className="w-full px-2 py-1 border rounded-md text-sm" placeholder="Add items (comma-separated)" />
          <button type="submit" className="bg-blue-500 text-white text-sm py-1 px-3 rounded-md hover:bg-blue-600">Request to Add</button>
        </form>
      )}

      {order.subRequests && order.subRequests.length > 0 && (
        <div className="mt-4">
          <h4 className="font-semibold">Item Requests:</h4>
          <ul className="list-disc list-inside">
            {order.subRequests.map(req => (
              <li key={req._id} className="text-sm flex justify-between items-center">
                <div>
                  <span className="font-semibold">{req.requesterId?.name || 'A user'}</span> wants: {req.items.join(', ')} (<span className="capitalize">{req.status}</span>)
                </div>
                {isOrderer && req.status === 'pending' && (
                  <div className="space-x-2">
                    <button onClick={() => handleManage(req._id, 'accepted')} className="text-green-600 hover:text-green-800">Accept</button>
                    <button onClick={() => handleManage(req._id, 'declined')} className="text-red-600 hover:text-red-800">Decline</button>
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

const GroupOrderFeed = ({ orders, loading, error, onUpdate }) => {
  const user = authService.getCurrentUser();
  const currentUserId = user?._id;

  if (loading) return <p className="text-center mt-10">Loading group orders...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="mt-10">
      <h3 className="text-xl font-bold mb-4 text-center">Open Group Orders</h3>
      <div className="space-y-4">
        {orders.length === 0 ? (
          <p className="text-center text-gray-500">No group orders right now.</p>
        ) : (
          orders.map((order) => (
            <GroupOrderCard key={order._id} order={order} onUpdate={onUpdate} currentUserId={currentUserId} />
          ))
        )}
      </div>
    </div>
  );
};

export default GroupOrderFeed;