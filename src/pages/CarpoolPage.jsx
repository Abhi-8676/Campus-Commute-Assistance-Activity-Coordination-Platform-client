import React, { useState, useEffect } from 'react';
import PostCarpoolOffer from '../components/PostCarpoolOffer';
import CarpoolFeed from '../components/CarpoolFeed';
import { getCarpoolOffers } from '../services/carpoolService';

const CarpoolPage = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchOffers = async () => {
    try {
      setLoading(true);
      const data = await getCarpoolOffers();
      setOffers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOffers();
  }, []);

  const handleNewOffer = (newOffer) => {
    setOffers([newOffer, ...offers]);
  };

  const handleUpdateOffer = (updatedOffer) => {
    setOffers(offers.map(o => o._id === updatedOffer._id ? updatedOffer : o));
  };

  return (
    <div className="max-w-2xl mx-auto">
      <PostCarpoolOffer onNewOffer={handleNewOffer} />
      <CarpoolFeed offers={offers} loading={loading} error={error} onUpdate={handleUpdateOffer} />
    </div>
  );
};

export default CarpoolPage;