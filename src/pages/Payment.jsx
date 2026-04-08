import { useMemo, useState } from 'react';
import { toast } from 'react-hot-toast';
import Layout from '../components/Layout';
import { getStoredCart, getStoredUser } from '../services/api';

function Payment() {
  const user = getStoredUser() || {};
  const cartItems = getStoredCart();
  const [message, setMessage] = useState('');

  const total = useMemo(
    () => cartItems.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0),
    [cartItems],
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    try {
      if (!cartItems.length) {
        setMessage('');
        toast.error('Payment failed');
        return;
      }

      setMessage('Payment confirmed successfully.');
      localStorage.removeItem('cart');
      window.dispatchEvent(new Event('storage'));
      toast.success('Payment successful');
    } catch (_error) {
      toast.error('Payment failed');
    }
  };

  return (
    <Layout role="user" title="Payment" user={user}>
      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-800">Payment Details</h2>
          <p className="mt-1 text-sm text-gray-500">Complete your payment securely below.</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <FormField label="Card Number">
              <input placeholder="1234 5678 9012 3456" required className={inputClass} />
            </FormField>
            <FormField label="Name on Card">
              <input placeholder="Cardholder name" required className={inputClass} />
            </FormField>
            <FormField label="Expiry">
              <input placeholder="MM/YY" required className={inputClass} />
            </FormField>

            {message ? (
              <div className="rounded-md bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                {message}
              </div>
            ) : null}

            <button className="w-full rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 sm:w-auto">
              Confirm Payment
            </button>
          </form>
        </section>

        <aside className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-gray-800">Order Summary</h3>
          <div className="mt-4 space-y-3">
            {cartItems.map((item) => (
              <div key={item._id} className="flex items-center justify-between text-sm text-gray-600">
                <span>
                  {item.productName} x {item.quantity}
                </span>
                <span>Rs. {Number(item.price) * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-gray-200 pt-4">
            <div className="flex items-center justify-between">
              <span className="font-medium text-gray-700">Total</span>
              <span className="text-xl font-semibold text-gray-800">Rs. {total}</span>
            </div>
          </div>
        </aside>
      </div>
    </Layout>
  );
}

function FormField({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-gray-700">{label}</span>
      {children}
    </label>
  );
}

const inputClass =
  'w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500';

export default Payment;
