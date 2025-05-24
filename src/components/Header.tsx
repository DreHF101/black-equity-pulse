
import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import MainNavigation from "./MainNavigation";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      {/* Main header - inspired by Black Equity Pulse design */}
      <header className="bg-black text-white py-4 px-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <h1 className="text-2xl font-bold mr-2">Black Equity Pulse</h1>
            </Link>
          </div>

          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-white hover:text-green-400 font-medium">Home</Link>
            <Link to="/about" className="text-white hover:text-green-400 font-medium">About</Link>
            <Button asChild className="bg-green-600 hover:bg-green-700">
              <Link to="/contribute">Contribute</Link>
            </Button>
          </nav>
          
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-white hover:text-green-400 focus:outline-none">
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Secondary navigation bar */}
      <div className="bg-white border-b border-gray-200 py-2 px-4 shadow-sm">
        <div className="container mx-auto flex justify-between items-center">
          <Link to="/" className="text-xl font-bold text-green-700 md:hidden">BlackStats</Link>
          <MainNavigation />
          
          {/* Mobile search button could go here */}
          <div className="md:hidden">
            {/* Mobile menu button already handled above */}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="bg-white border-b border-gray-200 md:hidden">
          <nav className="container mx-auto px-4 py-3 flex flex-col space-y-3">
            <Link to="/" className="block py-2 text-gray-800 hover:text-green-700" onClick={toggleMenu}>Home</Link>
            <Link to="/statistics" className="block py-2 text-gray-800 hover:text-green-700" onClick={toggleMenu}>Statistics</Link>
            <Link to="/sources" className="block py-2 text-gray-800 hover:text-green-700" onClick={toggleMenu}>Data Sources</Link>
            <Link to="/methodology" className="block py-2 text-gray-800 hover:text-green-700" onClick={toggleMenu}>Methodology</Link>
            <Link to="/reports" className="block py-2 text-gray-800 hover:text-green-700" onClick={toggleMenu}>Reports</Link>
            <Link to="/investments" className="block py-2 text-gray-800 hover:text-green-700" onClick={toggleMenu}>Investments</Link>
            <Link to="/community" className="block py-2 text-gray-800 hover:text-green-700" onClick={toggleMenu}>Community</Link>
            <Link to="/forum" className="block py-2 text-gray-800 hover:text-green-700" onClick={toggleMenu}>Forum</Link>
            <Link to="/events" className="block py-2 text-gray-800 hover:text-green-700" onClick={toggleMenu}>Events</Link>
            <Link to="/newsletter" className="block py-2 text-gray-800 hover:text-green-700" onClick={toggleMenu}>Newsletter</Link>
            <Link to="/about" className="block py-2 text-gray-800 hover:text-green-700" onClick={toggleMenu}>About</Link>
            <div className="pt-2">
              <Button asChild className="w-full bg-green-600 hover:bg-green-700">
                <Link to="/contribute" onClick={toggleMenu}>Contribute</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};

export default Header;
