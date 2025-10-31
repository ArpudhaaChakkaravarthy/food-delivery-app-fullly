import React, { useEffect, useState } from 'react';
import API from '../api/api';

export default function Profile() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    API.get('/orders')
      .then(r => setOrders(r.data))
      .catch(console.error);
  }, []);

  const username = localStorage.getItem('username') || 'Guest';

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto">
        {/* Profile Header */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Profile</h1>
          <p className="text-gray-600 text-lg">
            Logged in as: <span className="font-semibold text-blue-600">{username}</span>
          </p>
        </div>

        {/* Order History */}
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Order History</h2>
          <div className="space-y-4">
            {orders.length === 0 ? (
              <p className="text-gray-500 text-center">No orders yet.</p>
            ) : (
              orders.map(order => (
                <div
                  key={order.id}
                  className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition duration-300"
                >
                  <div className="text-sm text-gray-500 mb-1">
                    {new Date(order.createdAt).toLocaleString()}
                  </div>
                  <div className="font-semibold text-gray-800 mb-1">Total: ₹{order.total}</div>
                  <div className="text-gray-600 text-sm">Items: {order.items.join(', ')}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
