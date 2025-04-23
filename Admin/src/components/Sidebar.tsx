import { Link, useLocation } from 'react-router-dom';
import { IoSettingsOutline } from "react-icons/io5";
import { RiAdminLine } from "react-icons/ri";
import { BiFoodMenu } from "react-icons/bi";
import { MdOutlineFastfood } from "react-icons/md";
import { RxDashboard, RxHamburgerMenu } from "react-icons/rx";
import { Sheet, SheetContent, SheetTrigger } from '../components/ui/sheet';
import { Button } from '../components/ui/button';

export const Sidebar = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path) => {
    if (path === '/' && currentPath === '/') return true;
    if (path !== '/' && currentPath.startsWith(path)) return true;
    return false;
  };
  
  const navItems = [
    { path: '/', label: 'Dashboard', icon: <RxDashboard/> },
    { path: '/menu-items', label: 'Menu Items', icon: <BiFoodMenu/> },
    { path: '/orders', label: 'Orders', icon: <MdOutlineFastfood/> },
  ];

  return (
    <>
      {/* Mobile Sidebar Trigger */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="shrink-0">
              <RxHamburgerMenu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="flex flex-col">
            <MobileSidebarContent navItems={navItems} isActive={isActive} />
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden md:fixed md:inset-y-0 md:flex md:w-64 md:flex-col text-white">
        <DesktopSidebarContent navItems={navItems} isActive={isActive} />
      </div>
    </>
  );
};

const DesktopSidebarContent = ({ navItems, isActive }) => (
  <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-neutral-900 px-6 pb-4">
    <div className="flex h-16 shrink-0 items-center">
      <div className="h-8 w-auto font-bold text-white text-shadow-sm text-shadow-orange-300 text-3xl font-serif">RESTU</div>
    </div>
    <nav className="flex flex-1 flex-col">
      <ul className="flex flex-1 flex-col gap-y-4">
        {navItems.map((item) => (
          <li key={item.path}>
            <Link
              to={item.path}
              className={`flex items-center p-3 rounded-lg transition-colors ${
                isActive(item.path)
                  ? 'bg-gray-700 border-l-4 text-white border-blue-500'
                  : 'hover:bg-gray-800 text-neutral-300'
              }`}
            >
              <span className="mr-3">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
    <div className="p-3 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors cursor-pointer">
      <div className="flex items-center text-white">
        <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center mr-3">
          <span><RiAdminLine/></span>
        </div>
        <span>Admin</span>
      </div>
    </div>
  </div>
);

const MobileSidebarContent = ({ navItems, isActive }) => (
  <>
  <div className='bg-neutral-900 h-screen px-4'>

    <div className="flex h-16 shrink-0 items-center">
      <div className="h-8 w-auto font-bold text-white text-shadow-sm text-shadow-orange-300 text-3xl font-serif">RESTU</div>
    </div>
    <nav className="flex flex-1 flex-col">
      <ul className="flex flex-1 flex-col gap-y-4">
        {navItems.map((item) => (
          <li key={item.path}>
            <Link
              to={item.path}
              className={`flex items-center p-3 rounded-lg transition-colors ${
                isActive(item.path)
                  ? 'bg-gray-700 border-l-4 text-white border-blue-500'
                  : 'hover:bg-gray-800 text-neutral-300'
              }`}
            >
              <span className="mr-3">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
    <div className="p-3 rounded-lg bg-neutral-700 hover:bg-gray-700 transition-colors cursor-pointer mb-4">
      <div className="flex items-center text-white">
        <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center mr-3">
          <span><RiAdminLine/></span>
        </div>
        <span>Admin</span>
      </div>
    </div>
  </div>
  </>
);