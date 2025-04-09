import React, { useState } from 'react';
import {CiMenuBurger } from "react-icons/ci";
import { TbLetterX } from "react-icons/tb";
import { FiShoppingCart } from "react-icons/fi";




const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className=" bg-transparent shadow-md">
      <div className="max-w-7xl mx-auto px-15 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="h-8 w-auto font-bold text-black text-2xl font-serif">RESTU</div>
            </div>
          </div>

          {/* Desktop Navigation Items */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-black hover:text-gray-800 px-3 py-2 rounded-md text-xl font-medium">Home</a>
            <a href="#" className="text-black hover:text-gray-800 px-3 py-2 rounded-md text-xl font-medium">About</a>
            <a href="#" className="text-black hover:text-gray-800 px-3 py-2 rounded-md text-xl font-medium">Menu</a>
            <a href="#" className="text-black hover:text-gray-800 px-3 py-2 rounded-md text-xl font-medium">Contact</a>
            <div className="relative">
              <FiShoppingCart className="h-6 w-6 font-bold text-xl text-black hover:text-gray-800 cursor-pointer" />
        
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleNavbar}
              className="inline-flex items-center justify-center p-2 rounded-md text-black hover:text-gray-800 focus:outline-none"
            >
              {isOpen ? <TbLetterX className="h-6 w-6" /> : <CiMenuBurger className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`${isOpen ? 'block' : 'hidden'} md:hidden`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <a href="#" className="text-black hover:text-gray-800 block px-3 py-2 rounded-md text-base font-medium">Home</a>
          <a href="#" className="text-black hover:text-gray-800 block px-3 py-2 rounded-md text-base font-medium">About</a>
          <a href="#" className="text-black hover:text-gray-800 block px-3 py-2 rounded-md text-base font-medium">Menu</a>
          <a href="#" className="text-black hover:text-gray-800 block px-3 py-2 rounded-md text-base font-medium">Contact</a>
          <div className="flex items-center px-3 py-2">
            <FiShoppingCart className="h-6 w-6 text-black" />
\          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;