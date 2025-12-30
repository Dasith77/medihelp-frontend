import { Link, useLocation } from 'react-router-dom';
import { Stethoscope, Search, ClipboardList } from 'lucide-react';

function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <nav className={`${isHome ? 'bg-transparent absolute top-0 left-0 right-0 z-10' : 'bg-white shadow-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className={`p-2 rounded-lg ${isHome ? 'bg-white/20' : 'bg-primary-100'}`}>
              <Stethoscope className={`w-6 h-6 ${isHome ? 'text-white' : 'text-primary-600'}`} />
            </div>
            <span className={`text-xl font-bold ${isHome ? 'text-white' : 'text-gray-900'}`}>
              MediCare
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-6">
            <Link
              to="/"
              className={`flex items-center space-x-1.5 font-medium transition-colors ${
                isHome ? 'text-white hover:text-white/80' : 'text-gray-600 hover:text-primary-600'
              }`}
            >
              <Search className="w-4 h-4" />
              <span>Channel Doctor</span>
            </Link>
            <Link
              to="/track"
              className={`flex items-center space-x-1.5 font-medium transition-colors ${
                isHome ? 'text-white hover:text-white/80' : 'text-gray-600 hover:text-primary-600'
              }`}
            >
              <ClipboardList className="w-4 h-4" />
              <span>Track Booking</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
