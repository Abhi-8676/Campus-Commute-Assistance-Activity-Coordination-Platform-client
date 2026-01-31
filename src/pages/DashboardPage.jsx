import React from 'react';
import EmergencyShare from '../components/EmergencyShare';

const DashboardPage = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      
      {/* Emergency Location Sharing Feature */}
      <EmergencyShare />

      {/* ... Other dashboard content can go here ... */}
    </div>
  );
};

export default DashboardPage;