import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

function Navbar({ title, user, onMenuClick }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.success('Logged out successfully');
    navigate('/login');
  };

  return (
    <header className="rounded-lg border border-gray-200 bg-white px-4 py-4 shadow-sm md:px-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="mt-1 rounded-md border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 lg:hidden"
            aria-label="Open menu"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>

          <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-600">
            ShopBridge Workspace
          </p>
          <h1 className="mt-1 text-xl font-semibold text-gray-800">{title}</h1>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="text-left sm:text-right">
            <p className="font-medium capitalize text-gray-800">{user?.name}</p>
            <p className="text-sm capitalize text-gray-500">{user?.role}</p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 sm:w-auto"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
