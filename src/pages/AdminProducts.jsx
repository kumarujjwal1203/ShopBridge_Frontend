import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { getStoredUser, productsApi } from '../services/api';

function AdminProducts() {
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

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (product) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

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

  return (
    <Layout role="admin" title="Manage Products" user={user}>
      <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Manage Products</h2>
            <p className="mt-1 text-sm text-gray-500">
              View all products and remove items from the catalog when needed.
            </p>
          </div>
          <div className="text-sm text-gray-500">
            <span className="font-medium text-gray-800">{products.length}</span> products found
          </div>
        </div>

        {loading ? <p className="text-gray-500">Loading products...</p> : null}
        {error ? <p className="mb-4 text-sm font-medium text-rose-600">{error}</p> : null}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onDelete={handleDelete}
              canDelete
              deleting={deletingId === product._id}
            />
          ))}
        </div>
      </section>
    </Layout>
  );
}

export default AdminProducts;
