import { Routes, Route, Outlet } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { MenuItems } from './components/MenuItem';
import Order from './components/Order';

const Layout = () => {
  return (
    <div className=" min-h-screen">
      <Sidebar />
     
        <Outlet />
      
    </div>
  );
};

export const App = () => {
  return (
    <Routes>
     <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="menu-items" element={<MenuItems />} />
        <Route path="orders" element={<Order/>} />
        {/* <Route path="settings" element={<div className="p-8">Settings Page</div>} /> */}
      </Route>
    </Routes>
  );
};
export default App
