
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
  );
};

export default DesktopNavigation;
