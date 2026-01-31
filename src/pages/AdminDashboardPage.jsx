import React, { useState, useEffect } from 'react';
import { getActiveShares, getAuditLogs } from '../services/adminService';

const AdminDashboardPage = () => {
  const [activeShares, setActiveShares] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [shares, logs] = await Promise.all([
          getActiveShares(),
          getAuditLogs(),
        ]);
        setActiveShares(shares);
        setAuditLogs(logs);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch admin data.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading admin dashboard...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Active Emergency Shares */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4">Active Emergency Shares</h2>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {activeShares.length > 0 ? (
              activeShares.map((share) => (
                <div key={share._id} className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p><strong>User:</strong> {share.user.name}</p>
                  <p className="text-sm text-gray-600">Expires: {new Date(share.expiresAt).toLocaleString()}</p>
                  <a
                    href={`https://www.google.com/maps?q=${share.location.coordinates[1]},${share.location.coordinates[0]}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline text-sm font-medium"
                  >
                    View on Map
                  </a>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No active emergency shares.</p>
            )}
          </div>
        </div>

        {/* Audit Logs */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4">Audit Logs</h2>
          <ul className="space-y-3 max-h-96 overflow-y-auto">
            {auditLogs.length > 0 ? (
              auditLogs.map((log) => (
                <li key={log._id} className="p-3 bg-gray-50 border border-gray-200 rounded-md text-sm">
                  <p><strong>User:</strong> {log.user?.name || 'N/A'}</p>
                  <p><strong>Action:</strong> <span className="font-mono bg-gray-200 px-2 py-0.5 rounded">{log.action}</span></p>
                  {log.targetUser && <p><strong>Target User:</strong> {log.targetUser?.name || 'N/A'}</p>}
                  <p className="text-xs text-gray-500 mt-1">{new Date(log.createdAt).toLocaleString()}</p>
                </li>
              ))
            ) : (
              <p className="text-gray-500">No audit logs found.</p>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;