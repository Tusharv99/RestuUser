
import { Link } from "react-router-dom";
import {CiMenuBurger } from "react-icons/ci";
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
  const { totalItems, toggleCart ,isCartLoading } = useCart();
  

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={`${darkMode && "dark" }`}>
     
      <button className=" bottom-5 right-5 fixed flex items-center justify-center cursor-pointer text-2xl dark:text-white bg-neutral-100 border border-orange-800 dark:border-orange-300 dark:bg-neutral-800 p-4 rounded-full mx-2" onClick={toggleDarkMode}>
              {darkMode ? <FaSun /> : <FaMoon />}
     </button>
  
    <div className="flex items-center justify-center ">
    <nav className="w-[88%] z-50 backdrop-filter backdrop-blur-md rounded-4xl fixed top-4 border border-orange-700  dark:border-orange-400">
      <div className="max-w-7xl mx-auto px-15 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0">
              <div className="h-8 w-auto font-bold text-black dark:text-white text-shadow-sm text-shadow-orange-300 text-3xl font-serif">RESTU</div>
            </Link>
          </div>

          {/* Desktop Navigation Items */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-black dark:text-white hover:text-gray-800 px-3 dark:hover:text-gray-300 py-2 rounded-md text-xl font-medium hover:scale-95">
              Home
            </Link>
            <Link to="/about" className="text-black dark:text-white hover:text-gray-800 dark:hover:text-gray-300 px-3 py-2 rounded-md text-xl font-medium hover:scale-95">
              About
            </Link>
            <Link to="/contact" className="text-black dark:text-white hover:text-gray-800 dark:hover:text-gray-300 px-3 py-2 rounded-md text-xl font-medium hover:scale-95 transition-all">
              Contact
            </Link>
        
            <div className="relative cursor-pointer">
        {isCartLoading ? (
          <div className="h-6 w-6 flex items-center justify-center">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-orange-500"></div>
          </div>
        ) : (
          <>
            <FiShoppingCart 
              className="h-6 w-6 font-bold text-xl text-black dark:text-white hover:text-gray-800 dark:hover:text-gray-300 cursor-pointer" 
              onClick={toggleCart}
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

          {/* Mobile menu button */}
          <div className="md:hidden flex justify-center items-center">
            <button
              onClick={toggleNavbar}
              className="inline-flex items-center justify-center p-2 rounded-md text-black dark:text-white hover:text-gray-800 focus:outline-none"
            >
              {isOpen ? <TbLetterX className="h-6 w-6" /> : <CiMenuBurger className="h-6 w-6" />}
            </button>
          </div>
         
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`${isOpen ? 'block' : 'hidden'} md:hidden`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <Link to="/" className="text-black dark:text-white hover:text-gray-800 block px-3 py-2 rounded-md text-base font-medium">
            Home
          </Link>
          <Link to="/about" className="text-black dark:text-white hover:text-gray-800 block px-3 py-2 rounded-md text-base font-medium">
            About
          </Link>
          <Link to="/contact" className="text-black dark:text-white hover:text-gray-800 block px-3 py-2 rounded-md text-base font-medium">
            Contact
          </Link>
          <div className="flex items-center px-3 py-2 relative">
            <FiShoppingCart 
              className="h-6 w-6 text-black dark:text-white cursor-pointer" 
              onClick={toggleCart}
            />
            {totalItems > 0 && (
              <span className="absolute top-1 left-8 bg-orange-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </div>
          <button className="flex mx-auto items-center  cursor-pointer justify-center bg-gray-200 p-2 rounded-full mx-2" onClick={toggleDarkMode}>
                {darkMode ? <FaSun /> : <FaMoon />}
              </button>
        </div>
      </div>
    </nav>
    </div>
    </div>
  );
};

export default Navbar;