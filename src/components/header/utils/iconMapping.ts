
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

// Map of icons for each subcategory
export const getIcon = (title: string) => {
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
