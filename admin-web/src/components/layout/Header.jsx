import { useLocation } from 'react-router-dom';
import { Bell, User } from 'lucide-react';

const pageTitles = {
  '/': 'Dashboard',
  '/doctors': 'Doctors',
  '/sessions': 'Sessions',
};

function Header() {
  const location = useLocation();

  const getPageTitle = () => {
    if (location.pathname.includes('/queue')) {
      return 'Live Queue';
    }
    return pageTitles[location.pathname] || 'Dashboard';
  };

  return (
    <header className="bg-white border-b border-gray-200 px-8 py-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">{getPageTitle()}</h1>

        <div className="flex items-center space-x-4">
          <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary-100 rounded-full">
              <User className="w-5 h-5 text-primary-600" />
            </div>
            <span className="text-sm font-medium text-gray-700">Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
