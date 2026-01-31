import React from 'react';

const TravelFeed = ({ announcements, loading, error }) => {
  if (loading) {
    return <p className="text-center mt-10">Loading travel feed...</p>;
  }

  if (error) {
    return <p className="text-center mt-10 text-red-500">{error}</p>;
  }

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">Travel Feed</h2>
      <div className="space-y-4">
        {announcements.length === 0 ? (
          <p className="text-center text-gray-500">No travel announcements yet.</p>
        ) : (
          announcements.map((ann) => (
            <div key={ann._id} className="p-4 bg-white rounded-lg shadow-md">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                <div>
                  <p className="font-semibold">{ann.userId?.name || 'A user'}</p>
                  <p className="text-sm text-gray-600">
                    is traveling from <span className="font-medium">{ann.origin}</span> to <span className="font-medium">{ann.destination}</span>
                  </p>
                </div>
                <span className="text-xs text-gray-500 capitalize bg-gray-200 px-2 py-1 rounded-full self-start sm:self-center">{ann.travelMode}</span>
              </div>
              <div className="mt-2 text-sm text-gray-800">
                <p>On: {new Date(ann.travelDateTime).toLocaleDateString()} at {new Date(ann.travelDateTime).toLocaleTimeString()}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TravelFeed;