
import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <span className="text-xl font-bold text-green-700">BlackStats</span>
            </Link>
          </div>

          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/statistics" className="nav-link">Statistics</Link>
            <Link to="/sources" className="nav-link">Data Sources</Link>
            <Link to="/methodology" className="nav-link">Methodology</Link>
            <Link to="/reports" className="nav-link">Reports</Link>
            <Link to="/investments" className="nav-link">Investments</Link>
            <Link to="/newsletter" className="nav-link">Newsletter</Link>
            <Link to="/about" className="nav-link">About</Link>
          </nav>
          
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-gray-600 hover:text-gray-800 focus:outline-none">
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="bg-gray-50 border-b border-gray-200 md:hidden">
          <nav className="px-4 py-3 flex flex-col space-y-3">
            <Link to="/" className="nav-link block" onClick={toggleMenu}>Home</Link>
            <Link to="/statistics" className="nav-link block" onClick={toggleMenu}>Statistics</Link>
            <Link to="/sources" className="nav-link block" onClick={toggleMenu}>Data Sources</Link>
            <Link to="/methodology" className="nav-link block" onClick={toggleMenu}>Methodology</Link>
            <Link to="/reports" className="nav-link block" onClick={toggleMenu}>Reports</Link>
            <Link to="/investments" className="nav-link block" onClick={toggleMenu}>Investments</Link>
            <Link to="/newsletter" className="nav-link block" onClick={toggleMenu}>Newsletter</Link>
            <Link to="/about" className="nav-link block" onClick={toggleMenu}>About</Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
