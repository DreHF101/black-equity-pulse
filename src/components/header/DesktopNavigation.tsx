
import { Link, useLocation } from "react-router-dom";
import { 
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { navigationItems } from "./navigationItems";
import {
  BookOpen,
  Briefcase,
  Building,
  Home,
  BarChart3,
  UserCircle,
  Calendar,
  Users,
  GraduationCap,
  Heart,
  DollarSign,
  Lightbulb,
  ChevronDown,
  Database,
  TrendingUp,
  Coins,
  Target,
  PiggyBank,
  Mail
} from "lucide-react";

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

const DesktopNavigation = () => {
  const location = useLocation();

  return (
    <NavigationMenu className="mx-auto">
      <NavigationMenuList className="flex">
        {navigationItems.map((item) => (
          <NavigationMenuItem key={item.label} className="relative">
            {item.subItems && item.subItems.length > 0 ? (
              <>
                <NavigationMenuTrigger className={cn(
                  "h-14 px-4 text-base",
                  location.pathname.startsWith(item.href) && "text-green-700"
                )}>
                  {item.label}
                </NavigationMenuTrigger>
                <NavigationMenuContent className="absolute left-0 top-full w-auto">
                  <ul className="grid w-[240px] gap-1 p-3 bg-white rounded-md shadow-lg">
                    {item.subItems.map((subItem) => {
                      const Icon = getIcon(subItem.label);
                      return (
                        <li key={subItem.label}>
                          <NavigationMenuLink asChild>
                            <Link
                              to={subItem.href}
                              className="flex items-center gap-2 rounded-md p-3 text-sm leading-none hover:bg-accent hover:text-accent-foreground"
                            >
                              <Icon className="h-4 w-4 text-gray-500" />
                              <span>{subItem.label}</span>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      );
                    })}
                  </ul>
                </NavigationMenuContent>
              </>
            ) : (
              <Link 
                to={item.href} 
                className={cn(
                  "flex items-center h-14 px-4 text-base focus:outline-none transition-colors",
                  location.pathname === item.href ? "text-green-700" : "hover:text-green-700"
                )}
              >
                {item.label}
              </Link>
            )}
          </NavigationMenuItem>
        ))}
        
      </NavigationMenuList>
    </NavigationMenu>
  );
};

export default DesktopNavigation;
