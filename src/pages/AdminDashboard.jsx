import { useEffect, useMemo, useState } from 'react';
import Layout from '../components/Layout';
import { getStoredUser, productsApi, usersApi } from '../services/api';

function AdminDashboard() {
  const user = getStoredUser() || {};
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [usersResponse, productsResponse] = await Promise.all([
        usersApi.getAll(),
        productsApi.getAll(),
      ]);
      setUsers(usersResponse.data);
      setProducts(productsResponse.data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const stats = useMemo(
    () => [
      { label: 'Total Users', value: users.length },
      { label: 'Active Users', value: users.filter((item) => item.status === 'active').length },
      { label: 'Products Listed', value: products.length },
    ],
    [products.length, users],
  );

  const recentUsers = users.slice(0, 5);
  const latestProducts = products.slice(0, 4);

  return (
    <Layout role="admin" title="Admin Dashboard" user={user}>
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {stats.map((item) => (
          <div key={item.label} className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-gray-500">{item.label}</p>
            <h3 className="mt-2 text-xl font-semibold text-gray-800">{item.value}</h3>
          </div>
        ))}
      </section>

      {loading ? <p className="text-gray-500">Loading dashboard...</p> : null}
      {error ? <p className="text-sm font-medium text-rose-600">{error}</p> : null}

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Recent Users</h2>
            <p className="mt-1 text-sm text-gray-500">
              Quick look at the latest registered users in the system.
            </p>
          </div>

          <div className="space-y-4">
            {recentUsers.map((item) => (
              <div
                key={item._id}
                className="flex flex-col gap-2 rounded-lg border border-gray-200 p-4 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="font-medium text-gray-800">{item.name}</p>
                  <p className="text-sm text-gray-500">{item.email}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-500">{item.contactNumber}</span>
                  <span
                    className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                      item.status === 'active'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
            {!recentUsers.length ? <p className="text-sm text-gray-500">No users found.</p> : null}
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Product Snapshot</h2>
            <p className="mt-1 text-sm text-gray-500">
              Recently listed products across the platform.
            </p>
          </div>

          <div className="space-y-4">
            {latestProducts.map((item) => (
              <div key={item._id} className="rounded-lg border border-gray-200 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-gray-800">{item.productName}</p>
                    <p className="mt-1 line-clamp-2 text-sm text-gray-500">{item.description}</p>
                  </div>
                  <span className="rounded-md bg-gray-50 px-2 py-1 text-sm font-medium text-blue-600">
                    Rs. {item.price}
                  </span>
                </div>
              </div>
            ))}
            {!latestProducts.length ? <p className="text-sm text-gray-500">No products found.</p> : null}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default AdminDashboard;
