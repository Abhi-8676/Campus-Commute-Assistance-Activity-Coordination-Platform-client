import React, { useState, useEffect } from 'react';
import PostGroupOrder from '../components/PostGroupOrder';
import GroupOrderFeed from '../components/GroupOrderFeed';
import { getGroupOrders } from '../services/groupOrderService';

const GroupOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await getGroupOrders();
      setOrders(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleNewOrder = (newOrder) => {
    setOrders([newOrder, ...orders]);
  };

  const handleUpdateOrder = (updatedOrder) => {
    setOrders(orders.map(o => o._id === updatedOrder._id ? updatedOrder : o));
  };

  return (
    <div className="max-w-2xl mx-auto">
      <PostGroupOrder onNewOrder={handleNewOrder} />
      <GroupOrderFeed orders={orders} loading={loading} error={error} onUpdate={handleUpdateOrder} />
    </div>
  );
};

export default GroupOrdersPage;