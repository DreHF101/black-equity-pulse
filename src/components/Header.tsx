
import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-green-700">
          Black Community Stats
        </Link>
        
        <nav className={`${isOpen ? 'flex absolute top-16 left-0 right-0 flex-col bg-white shadow-md z-50 p-4' : 'hidden'} md:flex md:static md:flex-row md:items-center md:shadow-none md:p-0 gap-4 md:gap-6`}>
          <Link to="/" className="text-gray-700 hover:text-green-700 transition-colors">
            Home
          </Link>
          <Link to="/statistics" className="text-gray-700 hover:text-green-700 transition-colors">
            Statistics
          </Link>
          <Link to="/methodology" className="text-gray-700 hover:text-green-700 transition-colors">
            Methodology
          </Link>
        </nav>
        
        <button onClick={toggleMenu} className="md:hidden text-gray-600 hover:text-gray-800 focus:outline-none">
          <Menu className="h-6 w-6" />
        </button>
      </div>
    </header>
  );
};

export default Header;
