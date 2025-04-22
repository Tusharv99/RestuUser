// App.tsx
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { MenuProvider } from './context/MenuContext';
import Navbar from './component/Navbar';
import Home from './component/Home';
import About from './component/About';
import CheckoutPage from './component/CheckOutpage';
import ContactUs from './component/ContactUs';
import CartPage from './component/CartPage';
import { useState } from 'react';
import Login from './component/Login';
import Footer from './component/Footer';
import Item from './component/Item';
import Menu from './component/Menu';
import ScrollToTop from './component/Scroll';
import foodData from '../src/data/foorData'; // Import your food data

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <>
      <div className={darkMode ? 'dark' : ''}>
        <Router>
          <ScrollToTop>
            <CartProvider>
              <MenuProvider>
                <AppContent 
                  darkMode={darkMode} 
                  toggleDarkMode={toggleDarkMode}
                  foodData={foodData} // Pass foodData as prop
                />
              </MenuProvider>
            </CartProvider>
          </ScrollToTop>
        </Router>
      </div>
    </>
  );
}

// Update AppContent props interface
interface AppContentProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  foodData: any[]; // Or use your specific FoodItem type
}

function AppContent({ darkMode, toggleDarkMode, foodData }: AppContentProps) {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  return (
    <>
      {!isLoginPage && (
        <>
          <CartPage darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
          <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        </>
      )}
      
      <Routes>
        <Route path="/" element={<Home darkMode={darkMode} toggleDarkMode={toggleDarkMode} />} />
        <Route path="/about" element={<About darkMode={darkMode} toggleDarkMode={toggleDarkMode} />} />
        <Route path="/contact" element={<ContactUs darkMode={darkMode} toggleDarkMode={toggleDarkMode} />} />
        <Route path="/menu" element={<Menu darkMode={darkMode} foodData={foodData} />} />
        <Route path="/checkout" element={<CheckoutPage darkMode={darkMode} toggleDarkMode={toggleDarkMode} />} />
        <Route path="/login" element={<Login darkMode={darkMode} toggleDarkMode={toggleDarkMode} />} />
        <Route path="/item/:id" element={<Item darkMode={darkMode} toggleDarkMode={toggleDarkMode} />} />
      </Routes>
      
      {!isLoginPage && <Footer darkMode={darkMode} toggleDarkMode={toggleDarkMode} />}
    </>
  );
}

export default App;