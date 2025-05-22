
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  
  // Check if the current path matches the link
  const isActive = (path: string) => {
    return location.pathname === path || 
           (path !== '/' && location.pathname.startsWith(path));
  };

  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-green-700">
          Black Community Stats
        </Link>
        
        <nav className={`${isOpen ? 'flex absolute top-16 left-0 right-0 flex-col bg-white shadow-md z-50 p-4' : 'hidden'} md:flex md:static md:flex-row md:items-center md:shadow-none md:p-0 gap-4 md:gap-6`}>
          <Link 
            to="/" 
            className={`${isActive('/') ? 'text-green-700 font-medium' : 'text-gray-700'} hover:text-green-700 transition-colors`}
          >
            Home
          </Link>
          <Link 
            to="/statistics" 
            className={`${isActive('/statistics') ? 'text-green-700 font-medium' : 'text-gray-700'} hover:text-green-700 transition-colors`}
          >
            Statistics
          </Link>
          <Link 
            to="/reports" 
            className={`${isActive('/reports') ? 'text-green-700 font-medium' : 'text-gray-700'} hover:text-green-700 transition-colors`}
          >
            Reports
          </Link>
          <Link 
            to="/methodology" 
            className={`${isActive('/methodology') ? 'text-green-700 font-medium' : 'text-gray-700'} hover:text-green-700 transition-colors`}
          >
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
