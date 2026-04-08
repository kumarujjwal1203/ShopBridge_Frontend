import { useEffect, useMemo, useState } from 'react';
import Layout from '../components/Layout';
import { getStoredUser, usersApi } from '../services/api';

function AdminUsers() {
  const user = getStoredUser() || {};
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data } = await usersApi.getAll();
      setUsers(data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await usersApi.updateStatus(id, {
        status: status === 'active' ? 'inactive' : 'active',
      });
      fetchUsers();
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Status update failed');
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const stats = useMemo(
    () => [
      { label: 'Total Users', value: users.length },
      { label: 'Active Users', value: users.filter((item) => item.status === 'active').length },
      { label: 'Inactive Users', value: users.filter((item) => item.status === 'inactive').length },
    ],
    [users],
  );

  return (
    <Layout role="admin" title="Manage Users" user={user}>
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {stats.map((item) => (
          <div key={item.label} className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-gray-500">{item.label}</p>
            <h3 className="mt-2 text-xl font-semibold text-gray-800">{item.value}</h3>
          </div>
        ))}
      </section>

      <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Users Overview</h2>
          <p className="mt-1 text-sm text-gray-500">
            Review all users and update their account status from one place.
          </p>
        </div>

        {loading ? <p className="text-gray-500">Loading users...</p> : null}
        {error ? <p className="mb-4 text-sm font-medium text-rose-600">{error}</p> : null}

        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead className="bg-gray-50">
              <tr className="border-b border-gray-200 text-sm text-gray-500">
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Email</th>
                <th className="px-4 py-3 font-semibold">Contact</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((item) => (
                <tr key={item._id} className="border-b border-gray-100 text-sm text-gray-700">
                  <td className="px-4 py-4 font-medium text-gray-800">{item.name}</td>
                  <td className="px-4 py-4">{item.email}</td>
                  <td className="px-4 py-4">{item.contactNumber}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                        item.status === 'active'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-rose-50 text-rose-700'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <button
                      onClick={() => updateStatus(item._id, item.status)}
                      className="rounded-md bg-blue-600 px-4 py-2 text-xs font-medium text-white transition hover:bg-blue-700"
                    >
                      Mark {item.status === 'active' ? 'Inactive' : 'Active'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </Layout>
  );
}

export default AdminUsers;
