import React, { useState, useEffect } from 'react';
import PostItemRequest from '../components/PostItemRequest';
import ItemRequestFeed from '../components/ItemRequestFeed';
import { getItemRequests } from '../services/itemRequestService';

const RequestsPage = () => {
  const [itemRequests, setItemRequests] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(true);
  const [errorRequests, setErrorRequests] = useState('');

  const fetchItemRequests = async () => {
    try {
      setLoadingRequests(true);
      const data = await getItemRequests();
      setItemRequests(data);
    } catch (err) {
      setErrorRequests(err.message);
    } finally {
      setLoadingRequests(false);
    }
  };

  useEffect(() => {
    fetchItemRequests();
  }, []);

  const handleNewItemRequest = (newRequest) => {
    setItemRequests([newRequest, ...itemRequests]);
  };

  const handleUpdateRequest = (acceptedRequestId) => {
    setItemRequests(itemRequests.filter((req) => req._id !== acceptedRequestId));
  };

  return (
    <div className="max-w-2xl mx-auto">
      <PostItemRequest onNewRequest={handleNewItemRequest} />
      <hr className="my-8" />
      <ItemRequestFeed requests={itemRequests} loading={loadingRequests} error={errorRequests} onUpdateRequest={handleUpdateRequest} />
    </div>
  );
};

export default RequestsPage;