import { Link } from "react-router-dom";
import {CiMenuBurger  } from "react-icons/ci";
import { TbLetterX } from "react-icons/tb";
import { FaSun, FaMoon } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { useCart } from '../context/CartContext';
import React, { useState } from "react";

interface Props {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const Navbar: React.FC<Props> = ({ darkMode, toggleDarkMode }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { totalItems, toggleCart, isCartLoading } = useCart();
  
  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={`${darkMode && "dark"}`}>
      {/* Dark Mode Toggle Button - Fixed Position */}
      <button 
        className="bottom-5 right-5 fixed flex items-center justify-center cursor-pointer text-2xl dark:text-[var(--text-dark)] bg-neutral-100 border border-orange-800 dark:border-orange-300 dark:bg-neutral-800 p-3 xs:p-4 rounded-full mx-2 z-40"
        onClick={toggleDarkMode}
      >
        {darkMode ? <FaSun /> : <FaMoon />}
      </button>
  
      <div className="flex items-center justify-center">
        <nav className="w-[90%] xs:w-[88%] z-50 backdrop-filter backdrop-blur-3xl rounded-3xl xs:rounded-4xl fixed top-3 xs:top-4 border border-orange-700 dark:border-orange-400">
          <div className="max-w-7xl mx-auto px-4 xs:px-5 sm:px-6">
            <div className="flex justify-between h-14 xs:h-16">
              {/* Mobile menu button - Always visible on mobile */}
              <div className="flex items-center md:hidden">
                <button
                  onClick={toggleNavbar}
                  className="inline-flex items-center justify-center p-2 rounded-md text-[var(--text-light)] dark:text-[var(--text-dark)] hover:text-gray-800 focus:outline-none"
                  aria-label="Toggle menu"
                >
                  {isOpen ? (
                    <TbLetterX className="h-5 xs:h-6 w-5 xs:w-6" />
                  ) : (
                    <CiMenuBurger className="h-5 xs:h-6 w-5 xs:w-6" />
                  )}
                </button>
              </div>

              {/* Logo - Centered on mobile */}
              <div className="flex items-center md:flex-1 md:justify-start justify-center">
                <Link to="/" className="flex-shrink-0">
                  <div className="h-7 xs:h-8 w-auto font-bold text-[var(--text-light)] dark:text-[var(--text-dark)] text-shadow-sm text-shadow-orange-300 text-2xl xs:text-3xl font-serif">
                    RESTU
                  </div>
                </Link>
              </div>

              {/* Desktop Navigation Items */}
              <div className="hidden md:flex items-center space-x-4 lg:space-x-6 xl:space-x-8">
                <Link 
                  to="/" 
                  className="text-[var(--text-light)] dark:text-[var(--text-dark)] hover:text-gray-800 dark:hover:text-gray-300 px-2 lg:px-3 py-2 rounded-md text-lg xl:text-xl font-medium hover:scale-95 transition-all"
                >
                  Home
                </Link>
                <Link 
                  to="/about" 
                  className="text-[var(--text-light)] dark:text-[var(--text-dark)] hover:text-gray-800 dark:hover:text-gray-300 px-2 lg:px-3 py-2 rounded-md text-lg xl:text-xl font-medium hover:scale-95 transition-all"
                >
                  About
                </Link>
                <Link 
                  to="/contact" 
                  className="text-[var(--text-light)] dark:text-[var(--text-dark)] hover:text-gray-800 dark:hover:text-gray-300 px-2 lg:px-3 py-2 rounded-md text-lg xl:text-xl font-medium hover:scale-95 transition-all"
                >
                  Contact
                </Link>
                <Link 
                  to="/menu" 
                  className="text-[var(--text-light)] dark:text-[var(--text-dark)] hover:text-gray-800 dark:hover:text-gray-300 px-2 lg:px-3 py-2 rounded-md text-lg xl:text-xl font-medium hover:scale-95 transition-all"
                >
                  Menu
                </Link>
                <Link 
                  to="/login" 
                  className="text-[var(--text-light)] dark:text-[var(--text-dark)] hover:text-gray-800 dark:hover:text-gray-300 px-2 lg:px-3 py-2 rounded-md text-lg xl:text-xl font-medium hover:scale-95 transition-all"
                >
                  Login 
                </Link>
              
                <div className="relative cursor-pointer ml-2 lg:ml-4">
                  {isCartLoading ? (
                    <div className="h-6 w-6 flex items-center justify-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-orange-500"></div>
                    </div>
                  ) : (
                    <>
                      <FiShoppingCart 
                        className="h-5 xs:h-6 w-5 xs:w-6 font-bold text-[var(--text-light)] dark:text-[var(--text-dark)] hover:text-gray-800 dark:hover:text-gray-300 cursor-pointer" 
                        onClick={toggleCart}
                        aria-label="Shopping cart"
                      />
                      {totalItems > 0 && (
                        <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                          {totalItems}
                        </span>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Menu - Full height sidebar */}
          <div className={`${isOpen ? 'block' : 'hidden'} md:hidden`}>
            <div className="px-4 pt-3 pb-4 space-y-3 flex flex-col h-full">
              <Link 
                to="/" 
                className="text-[var(--text-light)] dark:text-[var(--text-dark)] hover:text-gray-800 dark:hover:text-gray-300 px-3 py-3 rounded-md text-lg font-medium flex items-center"
                onClick={() => setIsOpen(false)} 
              >
                Home
              </Link>
              <Link 
                to="/about" 
                className="text-[var(--text-light)] dark:text-[var(--text-dark)] hover:text-gray-800 dark:hover:text-gray-300 px-3 py-3 rounded-md text-lg font-medium flex items-center"
                onClick={() => setIsOpen(false)} 
              >
                About
              </Link>
              <Link 
                to="/contact" 
                className="text-[var(--text-light)] dark:text-[var(--text-dark)] hover:text-gray-800 dark:hover:text-gray-300 px-3 py-3 rounded-md text-lg font-medium flex items-center"
                onClick={() => setIsOpen(false)} 
              >
                Contact
              </Link>
              <Link 
                  to="/menu" 
                  className="text-[var(--text-light)] dark:text-[var(--text-dark)] hover:text-gray-800 dark:hover:text-gray-300 px-2 lg:px-3 py-2 rounded-md text-lg xl:text-xl font-medium hover:scale-95 transition-all"
                >
                  Menu
                </Link>
              <Link 
                to="/login" 
                className="text-[var(--text-light)] dark:text-[var(--text-dark)] hover:text-gray-800 dark:hover:text-gray-300 px-3 py-3 rounded-md text-lg font-medium flex items-center"
                onClick={() => setIsOpen(false)} 
              >
                Login
              </Link>
              
              <div className="flex items-center px-3 py-3 relative">
                <FiShoppingCart 
                  className="h-6 w-6 text-[var(--text-light)] dark:text-[var(--text-dark)] cursor-pointer" 
                  onClick={() => {
                    toggleCart();
                    setIsOpen(false);
                  }}
                  aria-label="Shopping cart"
                />
                {totalItems > 0 && (
                  <span className="absolute top-2 left-8 bg-orange-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </div>
              
              {/* <div className="mt-auto px-3 py-4">
                <button 
                  className="flex items-center justify-center gap-2 cursor-pointer bg-gray-200 dark:bg-gray-700 p-3 rounded-full w-full"
                  onClick={() => {
                    toggleDarkMode();
                    setIsOpen(false);
                  }}
                >
                  {darkMode ? (
                    <>
                      <FaSun />
                      <span>Light Mode</span>
                    </>
                  ) : (
                    <>
                      <FaMoon />
                      <span>Dark Mode</span>
                    </>
                  )}
                </button>
              </div> */}
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;