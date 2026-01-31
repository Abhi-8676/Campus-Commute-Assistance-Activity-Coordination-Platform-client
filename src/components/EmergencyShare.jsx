import React, { useState, useEffect, useRef } from 'react';
import { startLocationShare, updateLocation, stopLocationShare } from '../services/emergencyService';

const EmergencyShare = () => {
  const [isSharing, setIsSharing] = useState(false);
  const [error, setError] = useState('');
  
  // Using refs to hold values that don't need to trigger re-renders
  const shareIdRef = useRef(null);
  const locationWatcherIdRef = useRef(null);

  const handleLocationError = (err) => {
    setError(`ERROR(${err.code}): ${err.message}`);
    setIsSharing(false);
  };

  const stopWatcher = () => {
    if (locationWatcherIdRef.current) {
      navigator.geolocation.clearWatch(locationWatcherIdRef.current);
      locationWatcherIdRef.current = null;
    }
  };

  const handleStartShare = () => {
    setError('');
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    // 1. Get initial position to start the share session
    navigator.geolocation.getCurrentPosition(async (position) => {
      try {
        const { latitude, longitude } = position.coords;
        // TODO: Implement UI to select users to share with.
        // For now, it's an empty array (backend can decide default visibility).
        const sharedWithUserIds = []; 
        
        const newShare = await startLocationShare({ latitude, longitude }, sharedWithUserIds, 60);
        shareIdRef.current = newShare._id;
        setIsSharing(true);

        // 2. Start watching for position changes to send updates
        locationWatcherIdRef.current = navigator.geolocation.watchPosition(
          async (updatedPosition) => {
            const { latitude, longitude } = updatedPosition.coords;
            try {
              await updateLocation(shareIdRef.current, { latitude, longitude });
            } catch (updateError) {
              console.error("Failed to update location:", updateError);
            }
          },
          handleLocationError,
          { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
        );
      } catch (startError) {
        console.error("Failed to start sharing:", startError);
        setError('Could not start location sharing session.');
      }
    }, handleLocationError);
  };

  const handleStopShare = async () => {
    stopWatcher();
    if (shareIdRef.current) {
      try {
        await stopLocationShare(shareIdRef.current);
      } catch (stopError) {
        console.error("Failed to stop sharing session on backend:", stopError);
      }
    }
    setIsSharing(false);
    shareIdRef.current = null;
    setError('');
  };

  // Cleanup on component unmount
  useEffect(() => {
    return () => {
      if (isSharing) {
        handleStopShare();
      }
    };
  }, [isSharing]);

  return (
    <div className="p-4 bg-red-100 border border-red-400 rounded-lg shadow-md my-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-bold text-red-800">Emergency Location</h3>
          <p className="text-sm text-red-700">
            {isSharing ? "Your location is being shared live." : "Share your live location in an emergency."}
          </p>
        </div>
        <button
          onClick={isSharing ? handleStopShare : handleStartShare}
          className={`font-bold py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-opacity-50 ${isSharing ? 'bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500' : 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500'}`}
        >
          {isSharing ? 'Stop Sharing' : 'Share Location'}
        </button>
      </div>
      {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
    </div>
  );
};

export default EmergencyShare;