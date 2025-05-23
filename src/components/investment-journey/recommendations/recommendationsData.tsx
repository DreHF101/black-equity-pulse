
import React from "react";
import { TrendingUp, Building, GraduationCap, Heart } from "lucide-react";

export interface RecommendationItem {
  id: number;
  title: string;
  description: string;
  category: string;
  riskLevel: string;
  expectedReturn: string;
  minInvestment: string;
  impact: string;
  matchScore: number;
  icon: React.ReactNode;
  reasons: string[];
}

export const recommendations: RecommendationItem[] = [
  {
    id: 1,
    title: "Black Tech Accelerator Fund",
    description: "Support emerging Black-owned technology companies with high growth potential",
    category: "Technology",
    riskLevel: "Moderate",
    expectedReturn: "8-12%",
    minInvestment: "$500",
    impact: "High",
    matchScore: 92,
    icon: <TrendingUp className="h-6 w-6 text-blue-600" />,
    reasons: [
      "Matches your technology sector interest",
      "Aligns with moderate risk tolerance",
      "Strong historical performance"
    ]
  },
  {
    id: 2,
    title: "Community Real Estate Development",
    description: "Invest in affordable housing and commercial real estate in Black communities",
    category: "Real Estate",
    riskLevel: "Conservative",
    expectedReturn: "6-9%",
    minInvestment: "$1,000",
    impact: "Very High",
    matchScore: 88,
    icon: <Building className="h-6 w-6 text-green-600" />,
    reasons: [
      "Conservative risk profile fits your preference",
      "Strong community impact alignment",
      "Stable asset class for long-term growth"
    ]
  },
  {
    id: 3,
    title: "Educational Excellence Fund",
    description: "Support Black educational institutions and scholarship programs",
    category: "Education",
    riskLevel: "Low",
    expectedReturn: "5-8%",
    minInvestment: "$250",
    impact: "Very High",
    matchScore: 85,
    icon: <GraduationCap className="h-6 w-6 text-purple-600" />,
    reasons: [
      "Low risk matches conservative approach",
      "High social impact on education",
      "Accessible minimum investment"
    ]
  },
  {
    id: 4,
    title: "Healthcare Innovation Portfolio",
    description: "Invest in Black-owned healthcare and wellness companies",
    category: "Healthcare",
    riskLevel: "Moderate",
    expectedReturn: "7-11%",
    minInvestment: "$750",
    impact: "High",
    matchScore: 82,
    icon: <Heart className="h-6 w-6 text-red-600" />,
    reasons: [
      "Growing healthcare sector",
      "Addresses health disparities",
      "Moderate risk-return profile"
    ]
  }
];

export const portfolioSuggestion = {
  conservative: 40,
  moderate: 45,
  aggressive: 15
};
