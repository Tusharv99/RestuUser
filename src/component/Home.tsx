// src/components/Home.tsx
import Hero from "./Hero";
import QuickPickFood from "./Pick";
import CartPage from "./CartPage";
import Steps from "./Steps";
import Footer from "./Footer";

const Home = () => {
  return (
    <>
      <Hero />
      <Steps/>
      <QuickPickFood />
      <CartPage />
      <Footer/>
    </>
  );
};

export default Home;