
import { Link } from "react-router-dom";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { 
  Home, 
  BookOpen, 
  LineChart, 
  Database, 
  Info, 
  Briefcase, 
  Mail, 
  Users, 
  Calendar,
  MessageSquare
} from "lucide-react";

const MainNavigation = () => {
  return (
    <NavigationMenu className="hidden md:flex">
      <NavigationMenuList>
        <NavigationMenuItem>
          <Link to="/">
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              <Home className="mr-2 h-4 w-4" />
              Home
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link to="/statistics">
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              <LineChart className="mr-2 h-4 w-4" />
              Statistics
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link to="/sources">
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              <Database className="mr-2 h-4 w-4" />
              Data Sources
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link to="/methodology">
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              <BookOpen className="mr-2 h-4 w-4" />
              Methodology
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link to="/reports">
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              <BookOpen className="mr-2 h-4 w-4" />
              Reports
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link to="/investments">
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              <Briefcase className="mr-2 h-4 w-4" />
              Investments
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link to="/community">
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              <Users className="mr-2 h-4 w-4" />
              Community
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link to="/forum">
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              <MessageSquare className="mr-2 h-4 w-4" />
              Forum
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link to="/events">
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              <Calendar className="mr-2 h-4 w-4" />
              Events
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link to="/newsletter">
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              <Mail className="mr-2 h-4 w-4" />
              Newsletter
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link to="/about">
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              <Info className="mr-2 h-4 w-4" />
              About
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
};

export default MainNavigation;
