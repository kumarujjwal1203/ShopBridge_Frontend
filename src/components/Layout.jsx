import { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

function Layout({ role, title, user, children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="lg:grid lg:grid-cols-[240px_1fr]">
        <Sidebar role={role} isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        <main className="p-4 md:p-6 lg:p-8">
          <Navbar title={title} user={user} onMenuClick={() => setIsSidebarOpen(true)} />
          <div className="mt-6 space-y-6">{children}</div>
        </main>
      </div>
    </div>
  );
}

export default Layout;
