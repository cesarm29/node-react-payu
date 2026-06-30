import { Outlet, Link } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-payu-orange rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">P</span>
              </div>
              <span className="font-bold text-xl text-gray-800">PayU Store</span>
            </Link>
            <div className="flex gap-6">
              <Link to="/products" className="text-gray-600 hover:text-payu-orange font-medium transition-colors">
                Products
              </Link>
              <Link to="/dashboard" className="text-gray-600 hover:text-payu-orange font-medium transition-colors">
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </nav>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="bg-gray-800 text-white text-center py-4 text-sm">
        &copy; 2026 PayU Store - Powered by PayU LATAM
      </footer>
    </div>
  );
}
