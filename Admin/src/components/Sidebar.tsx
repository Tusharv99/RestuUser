import { Link, useLocation } from 'react-router-dom';
import { IoSettingsOutline } from "react-icons/io5";
import { RiAdminLine } from "react-icons/ri";
import { BiFoodMenu } from "react-icons/bi";
import { MdOutlineFastfood } from "react-icons/md";
import { RxDashboard } from "react-icons/rx";




export const Sidebar = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  // Function to determine if a link is active
  const isActive = (path) => {
    if (path === '/' && currentPath === '/') {
      return true;
    }
    if (path !== '/' && currentPath.startsWith(path)) {
      return true;
    }
    return false;
  };
  
  // Navigation items
  const navItems = [
    { path: '/', label: 'Dashboard', icon: <RxDashboard/> },
    { path: '/menu-items', label: 'Menu Items', icon: <BiFoodMenu/> },
    { path: '/orders', label: 'Orders', icon: <MdOutlineFastfood/> },
//     { path: '/settings', label: 'Settings', icon: <IoSettingsOutline /> }
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-gray-900 text-white p-6 shadow-lg">
      <div className="flex items-center mb-10">
      <div className="h-8 w-auto font-bold text-white text-shadow-sm text-shadow-orange-300 text-3xl font-serif">RESTU</div>
      </div>
      <nav>
        <ul className="space-y-4">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center p-3 rounded-lg transition-colors ${
                  isActive(item.path)
                    ? 'bg-gray-700 border-l-4 border-blue-500'
                    : 'hover:bg-gray-800'
                }`}
              >
                <span className="mr-3">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="absolute bottom-6 left-6 right-6">
        <div className="p-3 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors cursor-pointer">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center mr-3">
              <span><RiAdminLine/></span>
            </div>
            <span>Admin</span>
          </div>
        </div>
      </div>
    </div>
  );
};