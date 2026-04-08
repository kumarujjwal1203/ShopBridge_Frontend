import { useState } from 'react';
import { toast } from 'react-hot-toast';
import Layout from '../components/Layout';
import { getStoredUser, productsApi } from '../services/api';

function AddProduct() {
  const user = getStoredUser() || {};
  const [formData, setFormData] = useState({
    productName: '',
    price: '',
    description: '',
    image: null,
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value, files } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');

    try {
      const payload = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value) payload.append(key, value);
      });

      await productsApi.create(payload);
      setMessage('Product added successfully.');
      toast.success('Product added successfully');
      setFormData({
        productName: '',
        price: '',
        description: '',
        image: null,
      });
    } catch (requestError) {
      const message = requestError.response?.data?.message || 'Failed to add product';
      setError(message);
      toast.error('Failed to add product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout role={user.role} title="Add Product" user={user}>
      <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Add Product</h2>
          <p className="mt-1 text-sm text-gray-500">
            Create a product with pricing, image, and description.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-3xl space-y-5">
          <FormField label="Product Name">
            <input
              name="productName"
              value={formData.productName}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </FormField>

          <FormField label="Price">
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </FormField>

          <FormField label="Description">
            <textarea
              name="description"
              rows="5"
              value={formData.description}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </FormField>

          <FormField label="Image Upload">
            <input type="file" name="image" accept="image/*" onChange={handleChange} className={inputClass} />
          </FormField>

          {message ? (
            <div className="rounded-md bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
              {message}
            </div>
          ) : null}
          {error ? (
            <div className="rounded-md bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-60 sm:w-auto"
          >
            {loading ? 'Uploading...' : 'Add Product'}
          </button>
        </form>
      </section>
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
  'w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500';

export default AddProduct;
