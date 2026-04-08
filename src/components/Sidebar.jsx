import { NavLink } from 'react-router-dom';

function Sidebar({ role, isOpen, onClose }) {
  const items =
    role === 'admin'
      ? [
          { label: 'Dashboard', path: '/admin', end: true },
          { label: 'Users', path: '/admin/users' },
          { label: 'Products', path: '/admin/products' },
          { label: 'Add Product', path: '/add-product' },
          { label: 'Profile', path: '/profile' },
        ]
      : [
          { label: 'Dashboard', path: '/user', end: true },
          { label: 'Add Product', path: '/add-product' },
          { label: 'Cart', path: '/cart' },
          { label: 'Payment', path: '/payment' },
          { label: 'Profile', path: '/profile' },
        ];

  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-gray-950/40 transition-opacity lg:hidden ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-[240px] transform bg-gray-900 px-5 py-6 text-white transition-transform lg:static lg:translate-x-0 lg:min-h-screen ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
      <div className="mb-8 flex items-start justify-between">
        <div>
        <div className="flex h-11 w-11 items-center justify-center rounded-md bg-gray-800 text-base font-semibold">
          SB
        </div>
        <div className="mt-5">
          <h2 className="text-2xl font-semibold">ShopBridge</h2>
          <p className="mt-2 text-sm text-gray-400">
            {role === 'admin' ? 'Admin control center' : 'Customer commerce panel'}
          </p>
        </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md p-2 text-gray-400 hover:bg-gray-800 hover:text-white lg:hidden"
          aria-label="Close menu"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      <nav className="space-y-1">
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            onClick={onClose}
            className={({ isActive }) =>
              `block rounded-r-md border-l-2 px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? 'border-blue-500 bg-gray-800 text-white'
                  : 'border-transparent text-gray-300 hover:bg-gray-800 hover:text-white'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      </aside>
    </>
  );
}

export default Sidebar;
