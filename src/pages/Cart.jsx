import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import Layout from '../components/Layout';
import { API_ORIGIN, getStoredCart, getStoredUser } from '../services/api';

function Cart() {
  const navigate = useNavigate();
  const user = getStoredUser() || {};
  const [cartItems, setCartItems] = useState([]);

  const loadCart = () => {
    setCartItems(getStoredCart());
  };

  const updateQuantity = (id, quantity) => {
    const existingItem = cartItems.find((item) => item._id === id);
    const updated = cartItems
      .map((item) => (item._id === id ? { ...item, quantity } : item))
      .filter((item) => item.quantity > 0);

    localStorage.setItem('cart', JSON.stringify(updated));
    setCartItems(updated);
    if (existingItem && quantity <= 0) {
      toast.success('Item removed');
    }
  };

  const total = useMemo(
    () => cartItems.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0),
    [cartItems],
  );

  useEffect(() => {
    loadCart();
    window.addEventListener('storage', loadCart);
    return () => window.removeEventListener('storage', loadCart);
  }, []);

  return (
    <Layout role="user" title="Shopping Cart" user={user}>
      <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <div className="space-y-4">
          {cartItems.length === 0 ? (
            <p className="text-gray-500">Your cart is empty.</p>
          ) : (
            cartItems.map((item) => (
              <div
                key={item._id}
                className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-4 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex items-center gap-4">
                      <img
                        src={
                          item.image
                            ? `${API_ORIGIN}${item.image}`
                            : 'https://placehold.co/300x220/e2e8f0/475569?text=Product'
                        }
                    alt={item.productName}
                    className="h-20 w-24 rounded-md object-cover"
                  />
                  <div>
                    <h3 className="font-medium text-gray-800">{item.productName}</h3>
                    <p className="text-sm text-gray-500">Rs. {item.price}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-start md:self-auto">
                  <button
                    onClick={() => updateQuantity(item._id, item.quantity - 1)}
                    className="rounded-md border border-gray-300 px-3 py-2 font-medium text-gray-700 hover:bg-gray-50"
                  >
                    -
                  </button>
                  <span className="min-w-8 text-center font-medium text-gray-800">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                    className="rounded-md border border-gray-300 px-3 py-2 font-medium text-gray-700 hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-lg border border-gray-200 bg-gray-50 p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-gray-500">Total Price</p>
            <h3 className="mt-1 text-xl font-semibold text-gray-800">Rs. {total}</h3>
          </div>
          <button
            onClick={() => navigate('/payment')}
            disabled={!cartItems.length}
            className="w-full rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-60 md:w-auto"
          >
            Proceed to Payment
          </button>
        </div>
      </section>
    </Layout>
  );
}

export default Cart;
