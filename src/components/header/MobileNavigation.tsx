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
  ChevronUp,
  Heart,
  DollarSign,
  Lightbulb,
  Database,
  TrendingUp,
  Coins,
  Target,
  PiggyBank,
  Mail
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
    "Investment Opportunities": TrendingUp,
    "All Investments": BarChart3,
    "Direct Investment": DollarSign,
    "Community Fund": PiggyBank,
    "Equity Crowdfunding": Coins,
    "Explore Funds": Target,
    "View Startups": Briefcase,
    "Wealth Gap Statistics": BarChart3,
    "Financial Education": BookOpen,
    "Community Funding": Users,
    
    // Community subcategories
    "Forum": Users,
    "Events": Calendar,
    "Resources": BookOpen,
    
    // Learn subcategories
    "Methodology": BookOpen,
    "Data Sources": Database,
    "Newsletter": Mail,
    
    // Contribute subcategories
    "Ways to Support": Heart,
    "Donate": Heart,
    "Sponsor Education": GraduationCap,
    "Submit Project": Lightbulb,
    "Submit Ideas": Lightbulb,
    "Volunteer": Users,
    "Schedule Consultation": Calendar,
  };
  
  return iconMap[title] || BookOpen;
};

const MobileNavigation = ({ isMenuOpen, setIsMenuOpen }: MobileNavigationProps) => {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  if (!isMenuOpen) return null;

  const toggleSection = (label: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [label]: !prev[label]
    }));
  };

  return (
    <div className="md:hidden bg-white border-b border-gray-200 shadow-lg absolute w-full z-50">
      <div className="px-4 pt-2 pb-6 space-y-2">
        {navigationItems.map((item) => (
          <div key={item.label} className="py-2 border-b border-gray-100">
            <div className="flex justify-between items-center">
              <Link 
                to={item.href}
                className="font-medium text-lg block py-2 text-gray-900 hover:text-green-600"
                onClick={() => !item.subItems?.length && setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
              
              {item.subItems && item.subItems.length > 0 && (
                <button 
                  onClick={() => toggleSection(item.label)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  {expandedSections[item.label] ? (
                    <ChevronUp className="h-5 w-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-500" />
                  )}
                </button>
              )}
            </div>
            
            {item.subItems && item.subItems.length > 0 && expandedSections[item.label] && (
              <ul className="pl-2 mt-2 space-y-2 border-l border-gray-200">
                {item.subItems.map((subItem) => {
                  const Icon = getIcon(subItem.label);
                  return (
                    <li key={subItem.label}>
                      <Link 
                        to={subItem.href} 
                        className="flex items-center gap-3 py-2 text-gray-600 hover:text-green-600"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{subItem.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        ))}
        
        <div className="pt-4 flex flex-col space-y-2">
          <Button asChild variant="outline" className="w-full justify-center border-gray-300 text-gray-700 hover:bg-gray-50">
            <Link to="/auth" onClick={() => setIsMenuOpen(false)}>
              <span className="text-gray-700 font-medium">Log in</span>
            </Link>
          </Button>
          
          <Button asChild className="w-full justify-center bg-green-600 hover:bg-green-700 text-white font-bold">
            <Link to="/auth" onClick={() => setIsMenuOpen(false)}>
              <span className="text-white font-bold">Sign up</span>
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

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
    "Investment Opportunities": TrendingUp,
    "All Investments": BarChart3,
    "Direct Investment": DollarSign,
    "Community Fund": PiggyBank,
    "Equity Crowdfunding": Coins,
    "Explore Funds": Target,
    "View Startups": Briefcase,
    "Wealth Gap Statistics": BarChart3,
    "Financial Education": BookOpen,
    "Community Funding": Users,
    
    // Community subcategories
    "Forum": Users,
    "Events": Calendar,
    "Resources": BookOpen,
    
    // Learn subcategories
    "Methodology": BookOpen,
    "Data Sources": Database,
    "Newsletter": Mail,
    
    // Contribute subcategories
    "Ways to Support": Heart,
    "Donate": Heart,
    "Sponsor Education": GraduationCap,
    "Submit Project": Lightbulb,
    "Submit Ideas": Lightbulb,
    "Volunteer": Users,
    "Schedule Consultation": Calendar,
  };
  
  return iconMap[title] || BookOpen;
};

export default MobileNavigation;
