
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { navigationItems } from "./navigationItems";

interface MobileNavigationProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
}

const MobileNavigation = ({ isMenuOpen, setIsMenuOpen }: MobileNavigationProps) => {
  if (!isMenuOpen) return null;

  return (
    <div className="md:hidden bg-white border-b border-gray-200 shadow-lg">
      <div className="px-4 pt-2 pb-6 space-y-4">
        {navigationItems.map((item) => (
          <div key={item.title} className="py-2">
            <Link 
              to={item.href}
              className="font-medium text-lg block py-1"
              onClick={() => item.subItems.length === 0 && setIsMenuOpen(false)}
            >
              {item.title}
            </Link>
            
            {item.subItems.length > 0 && (
              <ul className="pl-4 mt-1 space-y-1 border-l border-gray-200">
                {item.subItems.map((subItem) => (
                  <li key={subItem.title}>
                    <Link 
                      to={subItem.href} 
                      className="block py-1 text-gray-600 hover:text-green-600"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {subItem.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
        
        <Link 
          to="/about" 
          className="block py-2 font-medium text-lg"
          onClick={() => setIsMenuOpen(false)}
        >
          About
        </Link>
        
        <Link 
          to="/contribute" 
          className="block py-2 font-medium text-lg"
          onClick={() => setIsMenuOpen(false)}
        >
          Contribute
        </Link>
        
        <div className="pt-4 flex flex-col space-y-2">
          <Button variant="outline" className="w-full justify-center">
            Log in
          </Button>
          
          <Button className="w-full justify-center bg-green-600 hover:bg-green-700">
            Sign up
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MobileNavigation;
