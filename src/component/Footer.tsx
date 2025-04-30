import { FaLinkedin, FaInstagram, FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";

interface FooterProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const Footer: React.FC<FooterProps> = ({ darkMode }) => {
  return (
    <div className={`${darkMode && "dark" }`}>
      <footer className="bg-neutral-900 text-white py-4 sm:py-6 md:py-8 px-4 sm:px-6 md:px-10 dark:border-t dark:border-t-orange-300">
        <div className="max-w-7xl mx-auto">
          {/* Mobile Layout (Single Column) */}
          <div className="md:hidden space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold font-serif text-[var(--accent-color)]">RESTU</h2>
                <p className="text-xs text-gray-300">Eat the Best</p>
              </div>
              <div className="flex gap-3 text-xl text-gray-400">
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
            
            <div className="flex justify-between text-sm">
              <div>
                <h3 className="font-semibold text-white mb-1">Quick Links</h3>
                <ul className="space-y-1 text-gray-300 text-xs">
                  <li><Link to="/" className="hover:text-[var(--accent-color)]">Home</Link></li>
                  <li><Link to="/about" className="hover:text-[var(--accent-color)]">About</Link></li>
                  <li><Link to="/contact" className="hover:text-[var(--accent-color)]">Contact</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">Contact</h3>
                <div className="text-gray-300 text-xs">
                  <p>support@example.com</p>
                  <p>+91 9876543210</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Tablet and Desktop Layout */}
          <div className="hidden md:grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {/* Logo */}
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold font-serif text-[var(--accent-color)]">RESTU</h2>
              <p className="text-xs lg:text-sm mt-1 text-gray-300">Eat the Best</p>
            </div>
            
            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-base lg:text-lg mb-2 text-white">Quick Links</h3>
              <ul className="space-y-1 text-sm text-gray-300">
                <li><Link to="/" className="hover:text-[var(--accent-color)]">Home</Link></li>
                <li><Link to="/about" className="hover:text-[var(--accent-color)]">About</Link></li>
                <li><Link to="/contact" className="hover:text-[var(--accent-color)]">Contact</Link></li>
              </ul>
            </div>
            
            {/* Contact */}
            <div>
              <h3 className="font-semibold text-base lg:text-lg mb-2 text-white">Contact</h3>
              <p className="text-sm text-gray-300">Email: support@example.com</p>
              <p className="text-sm text-gray-300">Phone: +91 9876543210</p>
            </div>
            
            {/* Socials */}
            <div>
              <h3 className="font-semibold text-base lg:text-lg mb-2 text-white">Follow Us</h3>
              <div className="flex gap-4 text-xl text-gray-400">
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
          
          {/* Bottom Copyright */}
          <div className="text-center text-xs md:text-sm text-gray-500 mt-4 md:mt-6">
            &copy; {new Date().getFullYear()} RESTU
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;