// src/routes/index.tsx
import { Routes, Route } from "react-router-dom";
import Layout from "../component/Layout";
import CheckoutPage from "../component/CheckOutpage";
import Home from "../component/Home";
import About from "../component/About";
import ContactUs from "../component/ContactUs";


const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About/>} />
        <Route path="contact" element={<ContactUs />} />
      </Route>
      <Route path="/checkout" element={<CheckoutPage />} />
    </Routes>
  );
};

export default AppRoutes;