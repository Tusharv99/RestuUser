// src/components/Footer.tsx
import React from "react";
import { FaLinkedin, FaInstagram, FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = ({ darkMode, toggleDarkMode }) => {
  return (
    <div className={`${darkMode && "dark" }`}>
    <footer className="bg-neutral-900 text-white py-8 px-4 sm:px-10 dark:border-t dark:border-t-orange-300">
      <div className="max-w-7xl mx-auto grid gap-8 sm:grid-cols-2 md:grid-cols-4">

        {/* Logo */}
        <div>
          <h2 className="text-3xl font-bold font-serif text-[var(--accent-color)]">RESTU</h2>
          <p className="text-sm mt-2 text-gray-300">
            Eat the Best 
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-lg mb-3 text-white">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li><Link to="/" className="hover:text-[var(--accent-color)]">Home</Link></li>
            <li><Link to="/about" className="hover:text-[var(--accent-color)]">About</Link></li>
            <li><Link to="/contact" className="hover:text-[var(--accent-color)]">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-lg mb-3 text-white">Contact</h3>
          <p className="text-gray-300">Email: support@example.com</p>
          <p className="text-gray-300">Phone: +91 9876543210</p>
        </div>

        {/* Socials */}
        <div>
          <h3 className="font-semibold text-lg mb-3 text-white">Follow Us</h3>
          <div className="flex gap-4 text-2xl text-gray-400">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-blue-500">
              <FaLinkedin />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-pink-500">
              <FaInstagram />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-red-500">
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center text-sm text-gray-500 mt-8">
        &copy; {new Date().getFullYear()} RESTU
      </div>
    </footer>
    </div>
  );
};

export default Footer;
