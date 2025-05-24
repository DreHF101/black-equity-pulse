
import { Book, Video, Users, Calculator } from "lucide-react";
import { ReactNode } from "react";

export interface Course {
  id: number;
  title: string;
  description: string;
  level: string;
  duration: string;
  format: string;
  icon: ReactNode;
}

export interface Article {
  title: string;
  url: string;
}

export interface VideoResource {
  title: string;
  duration: string;
  url: string;
}

export interface Tool {
  title: string;
  description: string;
  url: string;
}

export interface Resources {
  articles: Article[];
  videos: VideoResource[];
  tools: Tool[];
}

export const courses: Course[] = [
  {
    id: 1,
    title: "Fundamentals of Investing",
    description: "Learn the basics of investing, asset classes, and building a diversified portfolio.",
    level: "Beginner",
    duration: "4 weeks",
    format: "Online, self-paced",
    icon: <Book className="h-6 w-6" />,
  },
  {
    id: 2,
    title: "Real Estate Investment Strategies",
    description: "Discover approaches to building wealth through residential and commercial real estate.",
    level: "Intermediate",
    duration: "6 weeks",
    format: "Online, weekly workshops",
    icon: <Video className="h-6 w-6" />,
  },
  {
    id: 3,
    title: "Entrepreneurship & Business Financing",
    description: "Learn how to access capital, build business credit, and scale your business.",
    level: "Intermediate",
    duration: "8 weeks",
    format: "Hybrid - online and in-person",
    icon: <Users className="h-6 w-6" />,
  },
  {
    id: 4,
    title: "Retirement Planning for Wealth Creation",
    description: "Strategies for building generational wealth through retirement accounts and estate planning.",
    level: "Advanced",
    duration: "5 weeks",
    format: "Online, monthly coaching",
    icon: <Calculator className="h-6 w-6" />,
  },
];

export const resources: Resources = {
  articles: [
    { title: "Building Wealth from Zero: A Guide for Black Millennials", url: "#" },
    { title: "Understanding Stock Market Basics: A Black Investor's Guide", url: "#" },
    { title: "Real Estate Investment in Black Communities: Opportunities & Challenges", url: "#" },
    { title: "How to Start and Scale a Black-Owned Business in Today's Economy", url: "#" },
    { title: "Saving Strategies: From Debt Management to Financial Freedom", url: "#" },
  ],
  videos: [
    { title: "Investment 101: Getting Started with Limited Resources", duration: "23 min", url: "#" },
    { title: "Black Wealth Creation: Historical Context & Modern Strategies", duration: "45 min", url: "#" },
    { title: "Understanding Credit: Building and Repairing Your Credit Score", duration: "37 min", url: "#" },
    { title: "Real Estate Investing for Beginners: First Steps to Property Ownership", duration: "52 min", url: "#" },
  ],
  tools: [
    { title: "Investment Return Calculator", description: "Calculate potential returns on various investments", url: "/investment-calculator" },
    { title: "Budget Planner", description: "Create a personalized budget plan to reach your financial goals", url: "/investment-calculator" },
    { title: "Debt Reduction Planner", description: "Develop a strategy to eliminate debt and build wealth", url: "/investment-calculator" },
    { title: "Retirement Savings Calculator", description: "Plan your path to a secure retirement", url: "/investment-calculator" },
  ],
};
