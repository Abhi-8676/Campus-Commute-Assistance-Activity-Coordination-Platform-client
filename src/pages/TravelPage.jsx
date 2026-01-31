import React, { useState, useEffect } from 'react';
import PostTravel from '../components/PostTravel';
import TravelFeed from '../components/TravelFeed';
import { getTravelAnnouncements } from '../services/travelService';

const TravelPage = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loadingAnnouncements, setLoadingAnnouncements] = useState(true);
  const [errorAnnouncements, setErrorAnnouncements] = useState('');

  const fetchAnnouncements = async () => {
    try {
      setLoadingAnnouncements(true);
      const data = await getTravelAnnouncements();
      setAnnouncements(data);
    } catch (err) {
      setErrorAnnouncements(err.message);
    } finally {
      setLoadingAnnouncements(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const handleNewAnnouncement = (newAnnouncement) => {
    setAnnouncements([newAnnouncement, ...announcements]);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <PostTravel onNewAnnouncement={handleNewAnnouncement} />
      <hr className="my-8" />
      <TravelFeed announcements={announcements} loading={loadingAnnouncements} error={errorAnnouncements} />
    </div>
  );
};

export default TravelPage;