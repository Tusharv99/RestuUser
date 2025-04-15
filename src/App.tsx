import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './component/Navbar';
import Home from './component/Home';
import About from './component/About';
import CheckoutPage from './component/CheckOutpage';
import ContactUs from './component/ContactUs';
import CartPage from './component/CartPage';
import { useState } from 'react';

function App() {

  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };
  return (
    <>
        <div className={darkMode ? 'dark' : ''}>
      <Router>
    <CartProvider>
        <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <CartPage darkMode={darkMode} toggleDarkMode={toggleDarkMode} /> {/* ⬅️ Put this outside Routes so it's always mounted */}

        <Routes>
          <Route path="/" element={<Home darkMode={darkMode} toggleDarkMode={toggleDarkMode}  />} />
          <Route path="/about" element={<About darkMode={darkMode} toggleDarkMode={toggleDarkMode} />} />
          <Route path="/contact" element={<ContactUs darkMode={darkMode} toggleDarkMode={toggleDarkMode} />} />
          <Route path="/checkout" element={<CheckoutPage darkMode={darkMode} toggleDarkMode={toggleDarkMode} />} />
        </Routes>
    </CartProvider>
      </Router>
      </div>
      </>
  );
}

export default App;
