import Hero from "./Hero";
import QuickPickFood from "./Pick";
import CartPage from "./CartPage";
import Steps from "./Steps";

interface HomeProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const Home: React.FC<HomeProps> = ({ darkMode, toggleDarkMode }) => {
  return (
    <>
      <Hero darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <Steps darkMode={darkMode} />
      <QuickPickFood darkMode={darkMode}  />
      <CartPage darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      </>
  );
};

export default Home;
