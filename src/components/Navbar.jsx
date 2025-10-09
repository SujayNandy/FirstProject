
import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="bg-blue-600 text-white fixed top-0 left-0 w-full shadow-md z-50">
      <div className="container mx-auto flex justify-between items-center px-4 py-3">
        {/* Logo */}
        <h2 className="text-2xl font-bold underline text-green-4">Nandi Group</h2>
    
        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="block md:hidden bg-white text-blue-600 px-3 py-1 rounded focus:outline-none"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* Nav Links */}
        <ul
          className={`absolute md:static left-0 top-full w-full md:w-auto bg-blue-600 md:bg-transparent flex flex-col md:flex-row items-center md:items-center gap-4 p-4 md:p-0 transition-all duration-300 ease-in-out ${
            menuOpen ? "opacity-100 visible" : "opacity-0 invisible md:opacity-100 md:visible"
          }`}
        >
          <li>
            <Link
              to="/"
              className="hover:bg-blue-700 px-3 py-2 rounded w-full block text-center md:inline-block"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className="hover:bg-blue-700 px-3 py-2 rounded w-full block text-center md:inline-block"
              onClick={() => setMenuOpen(false)}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/products"
              className="hover:bg-blue-700 px-3 py-2 rounded w-full block text-center md:inline-block"
              onClick={() => setMenuOpen(false)}
            >
              Products
            </Link>
          </li>
          <li>
            <Link
              to="/services"
              className="hover:bg-blue-700 px-3 py-2 rounded w-full block text-center md:inline-block"
              onClick={() => setMenuOpen(false)}
            >
              Services
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className="hover:bg-blue-700 px-3 py-2 rounded w-full block text-center md:inline-block"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
export default Navbar;
