import React, { useState, useEffect } from 'react';
import API from '../api/api';
import { useNavigate } from 'react-router-dom';

const getCart = () => JSON.parse(localStorage.getItem('cart') || '[]');
const setCart = (c) => localStorage.setItem('cart', JSON.stringify(c));

export default function Cart() {
  const [items, setItems] = useState(getCart());
  const [loadingOrder, setLoadingOrder] = useState(false);
  const navigate = useNavigate();

  useEffect(() => setItems(getCart()), []);

  const updateQty = (menuItemId, delta) => {
    const c = getCart();
    const it = c.find(x => x.menuItemId === menuItemId);
    if (!it) return;
    it.qty = Math.max(1, it.qty + delta);
    setCart(c);
    setItems([...c]);
  };

  const removeItem = (menuItemId) => {
    const c = getCart().filter(x => x.menuItemId !== menuItemId);
    setCart(c);
    setItems(c);
  };

  const placeOrder = async () => {
    if (items.length === 0) return alert('Your cart is empty!');

    setLoadingOrder(true);

    const orderPayload = {
      customerName: localStorage.getItem('username') || 'Guest',
      address: 'Unknown',
      total: items.reduce((s, i) => s + i.price * i.qty, 0),
      items: items.map(i => ({
        menuItemId: i.menuItemId,
        menuItemName: i.menuItemName,
        price: i.price,
        quantity: i.qty,
        imageUrl: i.imageUrl || ''
      }))
    };

    try {
      const response = await API.post('/orders', orderPayload, {
        headers: { 'Content-Type': 'application/json' }
      });

      console.log('Order placed:', response.data);
      alert('Order placed successfully!');
      localStorage.removeItem('cart');
      setItems([]);
      navigate('/');
    } catch (err) {
      console.error('Order error:', err);
      if (err.response) {
        alert('Failed to place order: ' + JSON.stringify(err.response.data));
      } else {
        alert('Failed to place order: Network Error. Make sure backend is running.');
      }
    } finally {
      setLoadingOrder(false);
    }
  };

  const totalAmount = items.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">Cart</h1>

        {items.length === 0 ? (
          <p className="text-center text-gray-500">Your cart is empty.</p>
        ) : (
          <div className="space-y-4">
            {items.map(it => (
              <div key={it.menuItemId} className="bg-white p-4 rounded-2xl shadow flex justify-between items-center hover:shadow-lg transition duration-300">
                <div className="flex items-center gap-4">
                  <img src={it.imageUrl || 'https://via.placeholder.com/80'} alt={it.menuItemName} className="w-20 h-20 object-cover rounded" />
                  <div>
                    <div className="font-semibold text-lg text-gray-800">{it.menuItemName}</div>
                    <div className="text-sm text-gray-600">₹{it.price} each</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button onClick={() => updateQty(it.menuItemId, -1)} className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition">-</button>
                  <input type="number" min="1" value={it.qty} onChange={(e) => {
                    const val = parseInt(e.target.value, 10);
                    if (!isNaN(val) && val > 0) updateQty(it.menuItemId, val - it.qty);
                  }} className="w-16 px-2 py-1 border rounded text-center" />
                  <button onClick={() => updateQty(it.menuItemId, +1)} className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition">+</button>
                  <button onClick={() => removeItem(it.menuItemId)} className="ml-2 px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition">Remove</button>
                </div>

                <div className="font-semibold text-gray-700">₹{it.price * it.qty}</div>
              </div>
            ))}

            <div className="flex flex-col sm:flex-row justify-between items-center mt-6 space-y-4 sm:space-y-0">
              <span className="text-xl font-bold text-gray-800">Total: ₹{totalAmount}</span>
              <button
                onClick={placeOrder}
                disabled={loadingOrder}
                className={`px-6 py-3 bg-green-600 text-white rounded-xl font-semibold shadow hover:bg-green-700 hover:scale-105 transform transition ${loadingOrder ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {loadingOrder ? 'Placing Order...' : 'Place Order'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
