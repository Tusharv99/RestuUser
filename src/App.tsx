import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './component/Navbar';
import Home from './component/Home';
import About from './component/About';
import CheckoutPage from './component/CheckOutpage';
import ContactUs from './component/ContactUs';
import CartPage from './component/CartPage';

function App() {
  return (
      <Router>
    <CartProvider>
        <Navbar />
        <CartPage /> {/* ⬅️ Put this outside Routes so it's always mounted */}

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/checkout" element={<CheckoutPage />} />
        </Routes>
    </CartProvider>
      </Router>
  );
}

export default App;
