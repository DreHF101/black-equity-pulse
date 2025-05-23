
import { Link } from "react-router-dom";
import { Globe, ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";

interface TopBarProps {
  isMenuOpen: boolean;
  toggleMenu: () => void;
}

const TopBar = ({ isMenuOpen, toggleMenu }: TopBarProps) => {
  const isMobile = useIsMobile();

  return (
    <div className="bg-black text-white py-4 px-6">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center">
          <Link to="/" className="flex items-center">
            <h1 className="text-2xl font-bold">Black Equity Pulse</h1>
          </Link>
          {/* Contribute button next to logo */}
          <div className="ml-4 hidden sm:block">
            <Button asChild variant="green" size="sm">
              <Link to="/contribute">Contribute</Link>
            </Button>
          </div>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-4">
          <Link to="/about" className="text-white hover:text-green-400 px-3">
            About
          </Link>
          
          <Link to="/sources" className="text-white hover:text-green-400 px-3">
            Sources
          </Link>
          
          <div className="flex items-center text-white hover:text-green-400 px-3">
            <Globe className="h-4 w-4 mr-1" />
            <span>US</span>
            <ChevronDown className="h-4 w-4 ml-1" />
          </div>
          
          <Button variant="outline" className="border-white text-white hover:bg-white/10">
            Log in
          </Button>
          
          <Button className="bg-[#00FF1A] hover:bg-[#00DD17] text-black">
            Sign up
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          {/* Add Contribute button on mobile */}
          <Button asChild variant="green" size="sm" className="mr-3">
            <Link to="/contribute">Contribute</Link>
          </Button>
          <button onClick={toggleMenu} className="text-white hover:text-green-400">
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
