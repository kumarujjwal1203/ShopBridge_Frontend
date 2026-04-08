import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { authApi } from '../services/api';

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (event) => {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { data } = await authApi.login(formData);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      toast.success('Login successful');
      navigate(data.user.role === 'admin' ? '/admin' : '/user');
    } catch (requestError) {
      const message = requestError.response?.data?.message || 'Invalid credentials';
      setError(message);
      toast.error(message === 'Login failed' ? 'Invalid credentials' : message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <div className="relative hidden w-1/2 overflow-hidden lg:block">
        <img
          src="https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1400&q=80"
          alt="shopping"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/50 via-slate-900/20 to-brand-900/30" />
        <div className="absolute inset-x-10 top-10 text-white">
          <span className="text-sm font-semibold uppercase tracking-[0.28em]">ShopBridge</span>
        </div>
        <div className="absolute bottom-12 left-10 max-w-md text-white">
          <h1 className="text-4xl font-bold leading-tight">Sell smarter with a modern commerce workspace.</h1>
          <p className="mt-4 text-sm leading-7 text-white/85">
            Access products, manage users, and continue your e-commerce journey from one
            professional dashboard.
          </p>
        </div>
      </div>

      <div className="flex w-full items-center justify-center bg-gray-100 px-4 py-8 lg:w-1/2">
        <div className="w-full max-w-[400px] rounded-2xl bg-white p-6 shadow-lg sm:p-8">
          <div className="mx-auto mb-6 max-w-[240px] rounded-2xl bg-slate-100 p-1.5">
            <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1">
              <div className="rounded-xl bg-white px-3 py-2 text-center text-sm font-semibold text-slate-900 shadow-sm">
                Login
              </div>
              <Link
                to="/register"
                className="rounded-xl px-3 py-2 text-center text-sm font-medium text-slate-500 transition hover:text-slate-900"
              >
                Register
              </Link>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900">Welcome Back</h2>
          <p className="mt-2 text-sm text-slate-500">Login to continue to your ShopBridge account.</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              required
              className="w-full rounded-lg border border-slate-200 p-3 outline-none transition focus:border-brand-500"
            />

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                required
                className="w-full rounded-lg border border-slate-200 p-3 pr-12 outline-none transition focus:border-brand-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-5 w-5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M10.58 10.58A2 2 0 0012 14a2 2 0 001.42-.58"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9.88 4.24A10.94 10.94 0 0112 4c5 0 9.27 3.11 11 8-1.01 2.33-2.67 4.21-4.74 5.4M6.61 6.61C4.38 8 2.61 9.87 1 12c.69 1.67 1.7 3.17 2.95 4.39"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-5 w-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2 12s3.64-7 10-7 10 7 10 7-3.64 7-10 7-10-7-10-7z"
                    />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>

            {error ? (
              <div className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
                {error}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-indigo-600 p-3 font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-semibold text-indigo-600 hover:text-indigo-700">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
