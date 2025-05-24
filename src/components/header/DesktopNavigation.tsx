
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

const DesktopNavigation = () => {
  const location = useLocation();

  return (
    <NavigationMenu className="mx-auto">
      <NavigationMenuList className="flex">
        {navigationItems.map((item) => (
          <NavigationMenuItem key={item.label} className="relative">
            <Link 
              to={item.href} 
              className={cn(
                "flex items-center h-14 px-4 text-base focus:outline-none transition-colors",
                location.pathname === item.href ? "text-green-700" : "hover:text-green-700"
              )}
            >
              {item.label}
            </Link>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
};

export default DesktopNavigation;
