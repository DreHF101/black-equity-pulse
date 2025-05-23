
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { navigationItems } from "./navigationItems";
import {
  GraduationCap,
  Briefcase,
  Home,
  Building,
  BarChart3,
  UserCircle,
  BookOpen,
  Calendar,
  Users,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { useState } from "react";

interface MobileNavigationProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
}

// Map of icons for each subcategory
const getIcon = (title: string) => {
  const iconMap: Record<string, React.ComponentType<any>> = {
    // Statistics subcategories
    "Education": GraduationCap,
    "Employment": Briefcase,
    "Housing": Home,
    "Criminal Justice": Building,
    "Income & Wealth": BarChart3,
    "Health": UserCircle,
    
    // Investments subcategories
    "Opportunities": Briefcase,
    "Wealth Gap": BarChart3,
    "Financial Education": BookOpen,
    "Community Funding": Users,
    
    // Community subcategories
    "Forum": Users,
    "Events": Calendar,
    "Resources": BookOpen,
    
    // Learn subcategories
    "Methodology": BookOpen,
    "Data Sources": BarChart3,
    "Newsletter": BookOpen,
  };
  
  return iconMap[title] || BookOpen;
};

const MobileNavigation = ({ isMenuOpen, setIsMenuOpen }: MobileNavigationProps) => {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  if (!isMenuOpen) return null;

  const toggleSection = (title: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
  };

  return (
    <div className="md:hidden bg-white border-b border-gray-200 shadow-lg absolute w-full z-50">
      <div className="px-4 pt-2 pb-6 space-y-2">
        {navigationItems.map((item) => (
          <div key={item.title} className="py-2 border-b border-gray-100">
            <div className="flex justify-between items-center">
              <Link 
                to={item.href}
                className="font-medium text-lg block py-2"
                onClick={() => item.subItems.length === 0 && setIsMenuOpen(false)}
              >
                {item.title}
              </Link>
              
              {item.subItems.length > 0 && (
                <button 
                  onClick={() => toggleSection(item.title)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  {expandedSections[item.title] ? (
                    <ChevronUp className="h-5 w-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-500" />
                  )}
                </button>
              )}
            </div>
            
            {item.subItems.length > 0 && expandedSections[item.title] && (
              <ul className="pl-2 mt-2 space-y-2 border-l border-gray-200">
                {item.subItems.map((subItem) => {
                  const Icon = getIcon(subItem.title);
                  return (
                    <li key={subItem.title}>
                      <Link 
                        to={subItem.href} 
                        className="flex items-center gap-3 py-2 text-gray-600 hover:text-green-600"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{subItem.title}</span>
                      </Link>
                    </li>
                  );
                })}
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
