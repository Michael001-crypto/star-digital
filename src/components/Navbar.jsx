// src/components/Navbar.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { Sun, Moon } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md fixed w-full z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <div className="flex-shrink-0 text-2xl font-bold dark:text-white">
            <Link to="/">Star Digital</Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-blue-500">Home</Link>
            <Link to="/about" className="text-gray-700 dark:text-gray-300 hover:text-blue-500">About</Link>
            <Link to="/services" className="text-gray-700 dark:text-gray-300 hover:text-blue-500">Services</Link>
            <Link to="/portfolio" className="text-gray-700 dark:text-gray-300 hover:text-blue-500">Portfolio</Link>
            <Link to="/blog" className="text-gray-700 dark:text-gray-300 hover:text-blue-500">Blog</Link>
            <Link to="/pricing" className="text-gray-700 dark:text-gray-300 hover:text-blue-500">Pricing</Link>
            <Link to="/contact" className="text-gray-700 dark:text-gray-300 hover:text-blue-500">Contact</Link>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300"
              aria-label="Toggle Dark Mode"
            >
              {theme === "dark" ? (
                <Sun className="text-yellow-400" size={20} />
              ) : (
                <Moon className="text-gray-800" size={20} />
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            {/* Mobile Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 mr-2 transition-colors duration-300"
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 dark:text-gray-300 focus:outline-none"
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 px-4 py-3 space-y-2">
          <Link to="/" className="block text-gray-700 dark:text-gray-300 hover:text-blue-500">Home</Link>
          <Link to="/about" className="block text-gray-700 dark:text-gray-300 hover:text-blue-500">About</Link>
          <Link to="/services" className="block text-gray-700 dark:text-gray-300 hover:text-blue-500">Services</Link>
          <Link to="/portfolio" className="block text-gray-700 dark:text-gray-300 hover:text-blue-500">Portfolio</Link>
          <Link to="/blog" className="block text-gray-700 dark:text-gray-300 hover:text-blue-500">Blog</Link>
          <Link to="/pricing" className="block text-gray-700 dark:text-gray-300 hover:text-blue-500">Pricing</Link>
          <Link to="/contact" className="block text-gray-700 dark:text-gray-300 hover:text-blue-500">Contact</Link>
        </div>
      )}
    </nav>
  );
}
