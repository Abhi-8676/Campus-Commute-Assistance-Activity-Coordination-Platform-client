import React, { useState, useEffect } from 'react';
import {
  createUrgentRequest,
  getUrgentRequests,
  updateUrgentRequestStatus,
} from '../services/urgentRequestService';
import { authService } from '../services/authService';

const PostUrgentRequest = ({ onNewRequest }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [urgency, setUrgency] = useState('medium');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const newRequest = await createUrgentRequest({ title, description, urgency });
      onNewRequest(newRequest);
      setSuccess('Your request has been posted.');
      setTitle('');
      setDescription('');
      setUrgency('medium');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post request.');
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md mb-8">
      <h2 className="text-2xl font-bold mb-4">Post an Urgent Request</h2>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      {success && <p className="text-green-500 mb-4">{success}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title (e.g., 'Need first-aid kit')" className="w-full px-3 py-2 border rounded-md" required />
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe the situation..." className="w-full px-3 py-2 border rounded-md" rows="3" required />
        <select value={urgency} onChange={(e) => setUrgency(e.target.value)} className="w-full px-3 py-2 border rounded-md">
          <option value="low">Low Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="high">High Priority</option>
          <option value="critical">Critical</option>
        </select>
        <button type="submit" className="w-full bg-red-600 text-white py-2 rounded-md hover:bg-red-700">Submit Request</button>
      </form>
    </div>
  );
};

const UrgentRequestCard = ({ request, onUpdate }) => {
  const currentUser = authService.getCurrentUser();
  const isRequester = request.requester._id === currentUser._id;
  const isResponder = request.responder?._id === currentUser._id;
  const isAdmin = currentUser.role === 'admin';

  const handleStatusUpdate = async (newStatus) => {
    try {
      const updatedRequest = await updateUrgentRequestStatus(request._id, newStatus);
      onUpdate(updatedRequest);
    } catch (error) {
      alert('Failed to update status.');
    }
  };

  const urgencyColors = {
    low: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-orange-100 text-orange-800',
    critical: 'bg-red-100 text-red-800',
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-md border-l-4 border-red-500">
      <div className="flex justify-between items-start">
        <h3 className="text-xl font-bold">{request.title}</h3>
        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${urgencyColors[request.urgency]}`}>{request.urgency}</span>
      </div>
      <p className="text-gray-600 mt-1">Requested by: {request.requester.name}</p>
      <p className="text-gray-800 my-3">{request.description}</p>
      <p className="text-sm">Status: <span className="font-semibold capitalize">{request.status.replace('_', ' ')}</span></p>
      {request.responder && <p className="text-sm">Responder: <span className="font-semibold">{request.responder.name}</span></p>}

      <div className="mt-4 flex gap-2">
        {!isRequester && request.status === 'pending' && (
          <button onClick={() => handleStatusUpdate('acknowledged')} className="bg-blue-500 text-white text-sm py-1 px-3 rounded-md hover:bg-blue-600">Acknowledge & Help</button>
        )}
        {(isResponder || isAdmin) && request.status === 'acknowledged' && (
          <button onClick={() => handleStatusUpdate('in_progress')} className="bg-yellow-500 text-white text-sm py-1 px-3 rounded-md hover:bg-yellow-600">Mark In Progress</button>
        )}
        {(isRequester || isResponder || isAdmin) && ['acknowledged', 'in_progress'].includes(request.status) && (
          <button onClick={() => handleStatusUpdate('resolved')} className="bg-green-500 text-white text-sm py-1 px-3 rounded-md hover:bg-green-600">Mark as Resolved</button>
        )}
        {isRequester && request.status === 'pending' && (
          <button onClick={() => handleStatusUpdate('cancelled')} className="bg-gray-500 text-white text-sm py-1 px-3 rounded-md hover:bg-gray-600">Cancel Request</button>
        )}
      </div>
    </div>
  );
};

const UrgentHelpPage = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const data = await getUrgentRequests();
      setRequests(data);
    } catch (err) {
      setError('Failed to fetch requests.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleNewRequest = (newRequest) => {
    setRequests([newRequest, ...requests]);
  };

  const handleUpdateRequest = (updatedRequest) => {
    setRequests(
      requests.map((r) => (r._id === updatedRequest._id ? updatedRequest : r))
    );
  };

  return (
    <div className="max-w-4xl mx-auto">
      <PostUrgentRequest onNewRequest={handleNewRequest} />
      <div>
        <h2 className="text-2xl font-bold mb-4 text-center">Active Urgent Requests</h2>
        {loading && <p className="text-center">Loading...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}
        <div className="space-y-4">
          {!loading && requests.length === 0 && (
            <p className="text-center text-gray-500">No active urgent requests.</p>
          )}
          {requests.map((req) => (
            <UrgentRequestCard key={req._id} request={req} onUpdate={handleUpdateRequest} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default UrgentHelpPage;