
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Globe, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

// Main navigation categories with their subcategories
const navigationItems = [
  {
    title: "Statistics",
    href: "/statistics",
    subItems: [
      { title: "Education", href: "/statistics?category=education" },
      { title: "Employment", href: "/statistics?category=employment" },
      { title: "Housing", href: "/statistics?category=housing" },
      { title: "Criminal Justice", href: "/statistics?category=crime" },
      { title: "Income & Wealth", href: "/statistics?category=income" },
      { title: "Health", href: "/statistics?category=health" },
    ]
  },
  {
    title: "Reports",
    href: "/reports",
    subItems: []
  },
  {
    title: "Investments",
    href: "/investments",
    subItems: [
      { title: "Opportunities", href: "/investments" },
      { title: "Wealth Gap", href: "/investments?tab=wealth-gap" },
      { title: "Financial Education", href: "/investments?tab=education" },
      { title: "Community Funding", href: "/investments?tab=funding" },
      { title: "Submit a Project", href: "/submit-project" },
    ]
  },
  {
    title: "Community",
    href: "/community",
    subItems: [
      { title: "Forum", href: "/forum" },
      { title: "Events", href: "/events" },
      { title: "Resources", href: "/community?tab=resources" },
    ]
  },
  {
    title: "Learn",
    href: "/methodology",
    subItems: [
      { title: "Methodology", href: "/methodology" },
      { title: "Data Sources", href: "/sources" },
      { title: "Newsletter", href: "/newsletter" },
    ]
  },
];

const MainHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="w-full">
      {/* Primary header with logo and action buttons */}
      <div className="bg-black text-white py-4 px-6">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <h1 className="text-2xl font-bold">Black Equity Pulse</h1>
            </Link>
          </div>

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

          <div className="md:hidden">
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
      
      {/* Secondary navigation header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto">
          <div className="hidden md:block">
            <NavigationMenu className="mx-auto">
              <NavigationMenuList className="flex">
                {navigationItems.map((item) => (
                  <NavigationMenuItem key={item.title}>
                    {item.subItems.length > 0 ? (
                      <>
                        <NavigationMenuTrigger className={cn(
                          "h-14 px-4 text-base",
                          location.pathname.startsWith(item.href) && "text-green-700"
                        )}>
                          {item.title}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <ul className="grid w-[200px] gap-1 p-2">
                            {item.subItems.map((subItem) => (
                              <li key={subItem.title}>
                                <NavigationMenuLink asChild>
                                  <Link
                                    to={subItem.href}
                                    className="block select-none space-y-1 rounded-md p-3 text-sm leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                  >
                                    {subItem.title}
                                  </Link>
                                </NavigationMenuLink>
                              </li>
                            ))}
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
                        {item.title}
                      </Link>
                    )}
                  </NavigationMenuItem>
                ))}
                
                <NavigationMenuItem>
                  <Link 
                    to="/contribute" 
                    className={cn(
                      "flex items-center h-14 px-4 text-base focus:outline-none transition-colors font-medium",
                      location.pathname === "/contribute" ? "text-green-700" : "hover:text-green-700"
                    )}
                  >
                    Contribute
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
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
      )}
    </header>
  );
};

export default MainHeader;
