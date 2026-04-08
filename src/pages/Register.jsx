import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { authApi } from '../services/api';

function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    email: '',
    password: '',
    contactNumber: '',
    dob: '',
    profilePhoto: null,
  });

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
    setError('');

    try {
      const payload = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value) payload.append(key, value);
      });

      await authApi.register(payload);
      toast.success('Registration successful');
      navigate('/login');
    } catch (requestError) {
      const message = requestError.response?.data?.message || 'Registration failed';
      setError(message);
      toast.error(message);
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
          <h1 className="text-4xl font-bold leading-tight">Create a premium account for modern commerce.</h1>
          <p className="mt-4 text-sm leading-7 text-white/85">
            Join ShopBridge to browse products, manage orders, and access your dashboard with ease.
          </p>
        </div>
      </div>

      <div className="flex w-full items-center justify-center bg-gray-100 px-4 py-8 lg:w-1/2">
        <div className="w-full max-w-[430px] rounded-2xl bg-white p-6 shadow-lg sm:p-8">
          <div className="mx-auto mb-6 max-w-[240px] rounded-2xl bg-slate-100 p-1.5">
            <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1">
              <Link
                to="/login"
                className="rounded-xl px-3 py-2 text-center text-sm font-medium text-slate-500 transition hover:text-slate-900"
              >
                Login
              </Link>
              <div className="rounded-xl bg-white px-3 py-2 text-center text-sm font-semibold text-slate-900 shadow-sm">
                Register
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900">Create Account</h2>
          <p className="mt-2 text-sm text-slate-500">Register to continue to your ShopBridge account.</p>

          <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <input name="name" onChange={handleChange} placeholder="Name" required className={inputClass} />
            <input type="email" name="email" onChange={handleChange} placeholder="Email" required className={inputClass} />
            <div className="md:col-span-2">
              <input name="address" onChange={handleChange} placeholder="Address" required className={inputClass} />
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                onChange={handleChange}
                placeholder="Password"
                required
                className={`${inputClass} pr-12`}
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
            <input name="contactNumber" onChange={handleChange} placeholder="Contact Number" required className={inputClass} />
            <input type="date" name="dob" onChange={handleChange} required className={inputClass} />
            <input type="file" name="profilePhoto" accept="image/*" onChange={handleChange} className={inputClass} />

            {error ? (
              <div className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600 md:col-span-2">
                {error}
              </div>
            ) : null}

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-indigo-600 p-3 font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
              >
                {loading ? 'Registering...' : 'Register'}
              </button>
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-indigo-600 hover:text-indigo-700">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

const inputClass =
  'w-full rounded-lg border border-slate-200 p-3 outline-none transition focus:border-brand-500';

export default Register;
