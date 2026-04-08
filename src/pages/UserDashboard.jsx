import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { getStoredCart, getStoredUser, productsApi } from '../services/api';

function UserDashboard() {
  const user = getStoredUser() || {};
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data } = await productsApi.getAll();
      setProducts(data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (product) => {
    const existingCart = getStoredCart();
    const existingItem = existingCart.find((item) => item._id === product._id);

    const updatedCart = existingItem
      ? existingCart.map((item) =>
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      : [...existingCart, { ...product, quantity: 1 }];

    localStorage.setItem('cart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('storage'));
    toast.success('Item added to cart');
  };

  const handleDelete = async (product) => {
    const confirmed = window.confirm('Are you sure you want to delete this product?');
    if (!confirmed) return;

    try {
      setDeletingId(product._id);
      await productsApi.delete(product._id);
      setProducts((prev) => prev.filter((item) => item._id !== product._id));
      toast.success('Product deleted successfully');
    } catch (_requestError) {
      toast.error('Failed to delete product');
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const cartItems = getStoredCart();
  const totalValue = products.reduce((sum, item) => sum + Number(item.price || 0), 0);

  return (
    <Layout role="user" title="User Dashboard" user={user}>
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Products" value={products.length} />
        <StatCard label="Cart Items" value={cartItems.length} />
        <StatCard label="Catalog Value" value={`Rs. ${totalValue}`} />
      </section>

      <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Explore Products</h2>
            <p className="mt-1 text-sm text-gray-500">
              Browse the product catalog and add items to your cart.
            </p>
          </div>
          <div className="text-sm text-gray-500">
            <span className="font-medium text-gray-800">{products.length}</span> products available
          </div>
        </div>

        {loading ? <p className="text-gray-500">Loading products...</p> : null}
        {error ? <p className="mb-4 text-sm font-medium text-rose-600">{error}</p> : null}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onAddToCart={addToCart}
              onDelete={handleDelete}
              canDelete={user.role === 'admin' || product.createdBy === user._id}
              deleting={deletingId === product._id}
            />
          ))}
        </div>
      </section>
    </Layout>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <p className="text-sm text-gray-500">{label}</p>
      <h3 className="mt-2 text-xl font-semibold text-gray-800">{value}</h3>
    </div>
  );
}

export default UserDashboard;
