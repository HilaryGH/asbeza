import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ShoppingCart } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed w-full z-30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img src="/asbeza logo.jpg" alt="Asbeza Logo" className="h-10 sm:h-12" />
          <span className="ml-2 text-xl font-bold text-green-600">Asbeza</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-6">
          <Link
            to="/"
            className="text-gray-700 hover:text-green-600 font-medium transition-colors"
          >
            Home
          </Link>
          <Link
            to="/shop"
            className="text-gray-700 hover:text-green-600 font-medium transition-colors"
          >
            Shop
          </Link>
          <Link
            to="/about"
            className="text-gray-700 hover:text-green-600 font-medium transition-colors"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="text-gray-700 hover:text-green-600 font-medium transition-colors"
          >
            Contact
          </Link>
          <Link
            to="/cart"
            className="relative text-gray-700 hover:text-green-600"
          >
            <ShoppingCart size={20} />
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
              3
            </span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-700 focus:outline-none"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="block px-6 py-3 text-gray-700 hover:bg-green-50 font-medium"
          >
            Home
          </Link>
          <Link
            to="/shop"
            onClick={() => setIsOpen(false)}
            className="block px-6 py-3 text-gray-700 hover:bg-green-50 font-medium"
          >
            Shop
          </Link>
          <Link
            to="/about"
            onClick={() => setIsOpen(false)}
            className="block px-6 py-3 text-gray-700 hover:bg-green-50 font-medium"
          >
            About
          </Link>
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="block px-6 py-3 text-gray-700 hover:bg-green-50 font-medium"
          >
            Contact
          </Link>
          <Link
            to="/cart"
            onClick={() => setIsOpen(false)}
            className="block px-6 py-3 text-gray-700 hover:bg-green-50 font-medium flex items-center"
          >
            <ShoppingCart size={20} className="mr-2" /> Cart (3)
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
