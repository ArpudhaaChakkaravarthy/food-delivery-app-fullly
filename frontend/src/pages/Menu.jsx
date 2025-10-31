import React, { useEffect, useState } from 'react';
import API from '../api/api';

const getCart = () => JSON.parse(localStorage.getItem('cart') || '[]');
const setCart = (c) => localStorage.setItem('cart', JSON.stringify(c));

const fallbackMenu = [
  { menuItemId: 1, menuItemName: 'Burger', description: 'Juicy grilled burger', price: 120, imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349' },
  { menuItemId: 2, menuItemName: 'Pizza', description: 'Delicious cheese pizza', price: 250, imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38' },
  { menuItemId: 3, menuItemName: 'Pasta', description: 'Creamy Italian pasta', price: 180, imageUrl: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9' },
  { menuItemId: 4, menuItemName: 'Sandwich', description: 'Fresh veggie sandwich', price: 100, imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092' },
  { menuItemId: 5, menuItemName: 'Fries', description: 'Crispy golden fries', price: 80, imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1' },
  { menuItemId: 6, menuItemName: 'Salad', description: 'Healthy green salad', price: 90, imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd' },
  { menuItemId: 7, menuItemName: 'Sushi', description: 'Fresh sushi platter', price: 300, imageUrl: 'https://plus.unsplash.com/premium_photo-1668146927669-f2edf6e86f6f' },
  { menuItemId: 8, menuItemName: 'Ice Cream', description: 'Creamy ice cream scoop', price: 70, imageUrl: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f' },
  { menuItemId: 9, menuItemName: 'Chocolate Cake', description: 'Rich chocolate cake', price: 150, imageUrl: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62' },
  { menuItemId: 10, menuItemName: 'Coffee', description: 'Hot brewed coffee', price: 60, imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348' }
];

export default function Menu() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantities, setQuantities] = useState({});

  useEffect(() => {
    API.get('/menu')
      .then((response) => {
        if (response.data && response.data.length > 0) {
          const mappedMenu = response.data.map(item => ({
            menuItemId: item.id,
            menuItemName: item.name,
            description: item.description,
            price: item.price,
            imageUrl: item.image
          }));
          setMenu(mappedMenu);
        } else {
          setMenu(fallbackMenu);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching menu:', error);
        setMenu(fallbackMenu);
        setLoading(false);
      });
  }, []);

  const addToCart = (item) => {
    const cart = getCart();
    const quantity = quantities[item.menuItemId] || 1;

    const existingIndex = cart.findIndex(x => x.menuItemId === item.menuItemId);
    if (existingIndex >= 0) {
      cart[existingIndex].qty += quantity;
    } else {
      cart.push({ ...item, qty: quantity });
    }

    setCart(cart);
    alert(`${item.menuItemName} (x${quantity}) added to cart!`);
  };

  const handleQuantityChange = (itemId, value) => {
    setQuantities(prev => ({ ...prev, [itemId]: value > 0 ? value : 1 }));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-lg font-semibold text-gray-700">Loading menu...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800 text-center">
        Explore Our Menu
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {menu.map(item => (
          <div
            key={item.menuItemId}
            className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300"
          >
            <img
              src={item.imageUrl || 'https://picsum.photos/300/200'}
              alt={item.menuItemName}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-1 text-gray-800">{item.menuItemName}</h3>
              <p className="text-sm text-gray-600 mb-3">{item.description}</p>
              <div className="flex justify-between items-center mb-3">
                <span className="font-bold text-blue-600 text-lg">₹{item.price}</span>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <label htmlFor={`quantity-${item.menuItemId}`} className="text-sm text-gray-700">
                  Quantity:
                </label>
                <input
                  id={`quantity-${item.menuItemId}`}
                  type="number"
                  min="1"
                  value={quantities[item.menuItemId] || 1}
                  onChange={(e) => handleQuantityChange(item.menuItemId, parseInt(e.target.value || '1', 10))}
                  className="w-16 px-2 py-1 border rounded text-center"
                />
              </div>

              <button
                onClick={() => addToCart(item)}
                className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-lg shadow hover:scale-105 transform transition duration-300"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
