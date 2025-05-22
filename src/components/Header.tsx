
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu } from 'lucide-react';
import { Button } from "./ui/button";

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
    <header className="bg-black text-white">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-white">
          Black Equity Pulse
        </Link>
        
        <nav className={`${isOpen ? 'flex absolute top-16 left-0 right-0 flex-col bg-black shadow-md z-50 p-4' : 'hidden'} md:flex md:static md:flex-row md:items-center md:shadow-none md:p-0 gap-4 md:gap-6`}>
          <Link 
            to="/" 
            className={`${isActive('/') ? 'text-white font-medium' : 'text-gray-300'} hover:text-white transition-colors`}
          >
            Home
          </Link>
          <Link 
            to="/about" 
            className={`${isActive('/about') ? 'text-white font-medium' : 'text-gray-300'} hover:text-white transition-colors`}
          >
            About
          </Link>
          <Link 
            to="/statistics" 
            className={`${isActive('/statistics') ? 'text-white font-medium' : 'text-gray-300'} hover:text-white transition-colors`}
          >
            Statistics
          </Link>
          <Link 
            to="/investments" 
            className={`${isActive('/investments') ? 'text-white font-medium' : 'text-gray-300'} hover:text-white transition-colors`}
          >
            Investments
          </Link>
          <Link 
            to="/methodology" 
            className={`${isActive('/methodology') ? 'text-white font-medium' : 'text-gray-300'} hover:text-white transition-colors`}
          >
            Methodology
          </Link>
          <Link 
            to="/reports" 
            className={`${isActive('/reports') ? 'text-white font-medium' : 'text-gray-300'} hover:text-white transition-colors`}
          >
            Reports
          </Link>
        </nav>
        
        <div className="flex items-center gap-3">
          <Button className="hidden md:flex bg-green-600 hover:bg-green-700 text-white" asChild>
            <Link to="/contribute">Contribute</Link>
          </Button>
          <button onClick={toggleMenu} className="md:hidden text-white focus:outline-none">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
