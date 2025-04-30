import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const Layout = () => {
  // Define state for dark mode
  const [darkMode, setDarkMode] = useState<boolean>(false);

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <main className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
        <Outlet /> {/* This renders the matched child route */}
      </main>
    </>
  );
};

export default Layout;
