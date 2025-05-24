
import {
  Home,
  LayoutDashboard,
  Settings,
  Book,
  Mail,
  Users,
  Calendar,
  MessageSquare,
  Lightbulb,
  LucideIcon,
  ListChecks,
  Coins,
  BarChart2,
  GraduationCap,
  Heart,
  DollarSign,
  Database,
  Info,
} from "lucide-react";

type NavigationItem = {
  label: string;
  href: string;
  icon?: LucideIcon;
  subItems?: NavigationItem[];
};

export const navigationItems = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Statistics",
    href: "/statistics",
    subItems: [
      { label: "Education", href: "/statistics?category=education" },
      { label: "Employment", href: "/statistics?category=employment" },
      { label: "Housing", href: "/statistics?category=housing" },
      { label: "Crime & Justice", href: "/statistics?category=crime" },
      { label: "Income", href: "/statistics?category=income" },
      { label: "Health", href: "/statistics?category=health" },
      { label: "Wealth", href: "/statistics?category=wealth" },
      { label: "Demographics", href: "/statistics?category=demographics" },
    ],
  },
  {
    label: "Data Sources",
    href: "/sources",
  },
  {
    label: "Investments",
    href: "/investments",
    subItems: [
      { label: "Investment Opportunities", href: "/investments" },
      { label: "All Investments", href: "/investments/all" },
      { label: "Direct Investment", href: "/direct-investment" },
      { label: "Community Fund", href: "/community-fund" },
      { label: "Equity Crowdfunding", href: "/equity-crowdfunding" },
      { label: "Explore Funds", href: "/explore-funds" },
      { label: "View Startups", href: "/investments/startups" },
      { label: "Wealth Gap Statistics", href: "/investments?tab=wealth-gap" },
      { label: "Financial Education", href: "/investments?tab=education" },
      { label: "Community Funding", href: "/investments?tab=funding" },
    ],
  },
  {
    label: "Newsletter",
    href: "/newsletter",
  },
  {
    label: "Community",
    href: "/community",
    subItems: [
      { label: "Events", href: "/events" },
      { label: "Discussion Forum", href: "/forum" },
      { label: "Resources", href: "/community?tab=resources" },
    ],
  },
  {
    label: "Contribute",
    href: "/contribute",
    subItems: [
      { label: "Ways to Support", href: "/contribute" },
      { label: "Donate", href: "/donate" },
      { label: "Sponsor Education", href: "/education-sponsorship" },
      { label: "Submit Project", href: "/submit-project" },
      { label: "Submit Ideas", href: "/submit-idea" },
      { label: "Volunteer", href: "/volunteer" },
      { label: "Schedule Consultation", href: "/schedule-consultation" },
    ],
  },
];
