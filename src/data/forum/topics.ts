
import { ForumTopic } from "@/types/forum";

export const forumTopics: ForumTopic[] = [
  {
    id: 1,
    categoryId: 1,
    title: "Resources for teaching children about financial literacy",
    description: "Looking for age-appropriate resources to teach my kids about money management",
    createdAt: "2025-05-10T10:30:00Z",
    author: {
      id: 1,
      name: "MariaJ",
      avatar: "/placeholder.svg"
    },
    stats: {
      posts: 24,
      views: 342,
      participants: 15
    },
    lastPost: {
      author: "FinanceCoach",
      date: "2025-05-21T08:45:00Z"
    },
    tags: ["financial-literacy", "education", "youth"]
  },
  {
    id: 2,
    categoryId: 1,
    title: "Understanding credit scores and rebuilding credit",
    description: "Resources and strategies for understanding and improving credit scores",
    createdAt: "2025-05-08T14:20:00Z",
    author: {
      id: 2,
      name: "CreditBuilder",
      avatar: "/placeholder.svg"
    },
    stats: {
      posts: 47,
      views: 518,
      participants: 23
    },
    lastPost: {
      author: "FinancialPlanner",
      date: "2025-05-22T09:15:00Z"
    },
    pinned: true,
    tags: ["credit", "financial-literacy", "restoration"]
  },
  {
    id: 3,
    categoryId: 2,
    title: "Real Estate Investment Trusts (REITs) for beginners",
    description: "How to get started with REITs with minimal capital",
    createdAt: "2025-05-12T09:15:00Z",
    author: {
      id: 3,
      name: "InvestorMind",
      avatar: "/placeholder.svg"
    },
    stats: {
      posts: 36,
      views: 412,
      participants: 18
    },
    lastPost: {
      author: "RealEstateGuru",
      date: "2025-05-21T16:30:00Z"
    },
    tags: ["REITs", "real-estate", "investing", "beginners"]
  },
  {
    id: 4,
    categoryId: 2,
    title: "Stock market investing strategies for our community",
    description: "Discussion on investment strategies that work well for our community",
    createdAt: "2025-05-05T11:45:00Z",
    author: {
      id: 4,
      name: "WealthBuilder",
      avatar: "/placeholder.svg"
    },
    stats: {
      posts: 83,
      views: 729,
      participants: 41
    },
    lastPost: {
      author: "InvestmentCoach",
      date: "2025-05-22T10:20:00Z"
    },
    pinned: true,
    tags: ["stocks", "investing", "strategy", "wealth-building"]
  },
  {
    id: 5,
    categoryId: 3,
    title: "First-time homebuyer programs in urban areas",
    description: "Information on programs to help with purchasing your first home in city areas",
    createdAt: "2025-05-14T13:25:00Z",
    author: {
      id: 5,
      name: "HomeSeeker",
      avatar: "/placeholder.svg"
    },
    stats: {
      posts: 29,
      views: 387,
      participants: 14
    },
    lastPost: {
      author: "RealEstateAgent",
      date: "2025-05-21T14:10:00Z"
    },
    tags: ["homebuying", "first-time", "urban", "programs"]
  },
  {
    id: 6,
    categoryId: 3,
    title: "Addressing housing discrimination and redlining",
    description: "Discussion on current housing discrimination issues and how to address them",
    createdAt: "2025-05-03T15:40:00Z",
    author: {
      id: 6,
      name: "HousingAdvocate",
      avatar: "/placeholder.svg"
    },
    stats: {
      posts: 67,
      views: 584,
      participants: 32
    },
    lastPost: {
      author: "CivilRightsAttorney",
      date: "2025-05-22T09:05:00Z"
    },
    tags: ["discrimination", "redlining", "housing-equity", "advocacy"]
  },
  {
    id: 7,
    categoryId: 4,
    title: "Funding sources for Black-owned startups",
    description: "Information on grants, loans, and investors focused on Black entrepreneurs",
    createdAt: "2025-05-09T16:15:00Z",
    author: {
      id: 7,
      name: "StartupFounder",
      avatar: "/placeholder.svg"
    },
    stats: {
      posts: 42,
      views: 513,
      participants: 27
    },
    lastPost: {
      author: "VentureCapitalist",
      date: "2025-05-22T08:30:00Z"
    },
    pinned: true,
    tags: ["funding", "startups", "entrepreneurship", "venture-capital"]
  },
  {
    id: 8,
    categoryId: 4,
    title: "Legal considerations for small business owners",
    description: "Discussion on legal issues and protections for small businesses",
    createdAt: "2025-05-11T10:50:00Z",
    author: {
      id: 8,
      name: "BusinessLawyer",
      avatar: "/placeholder.svg"
    },
    stats: {
      posts: 31,
      views: 398,
      participants: 19
    },
    lastPost: {
      author: "LegalConsultant",
      date: "2025-05-21T15:45:00Z"
    },
    tags: ["legal", "business", "compliance", "protection"]
  },
  {
    id: 9,
    categoryId: 5,
    title: "Organizing for police reform and accountability",
    description: "Strategies for advocating for police reform and addressing systemic bias",
    createdAt: "2025-05-07T11:30:00Z",
    author: {
      id: 9,
      name: "CommunityOrganizer",
      avatar: "/placeholder.svg"
    },
    stats: {
      posts: 58,
      views: 642,
      participants: 34
    },
    lastPost: {
      author: "PolicyAdvocate",
      date: "2025-05-22T11:15:00Z"
    },
    tags: ["police-reform", "advocacy", "community-organizing", "accountability"]
  },
  {
    id: 10,
    categoryId: 5,
    title: "Building economic power through community investment",
    description: "Discussion on community investment strategies and collective economic action",
    createdAt: "2025-05-13T14:00:00Z",
    author: {
      id: 10,
      name: "CommunityInvestor",
      avatar: "/placeholder.svg"
    },
    stats: {
      posts: 39,
      views: 475,
      participants: 22
    },
    lastPost: {
      author: "EconomicDeveloper",
      date: "2025-05-21T17:20:00Z"
    },
    tags: ["community-investment", "economic-power", "collective-action"]
  },
  {
    id: 11,
    categoryId: 6,
    title: "Understanding the racial wealth gap statistics",
    description: "Breaking down the data on the racial wealth gap and its implications",
    createdAt: "2025-05-06T09:45:00Z",
    author: {
      id: 11,
      name: "DataAnalyst",
      avatar: "/placeholder.svg"
    },
    stats: {
      posts: 45,
      views: 537,
      participants: 26
    },
    lastPost: {
      author: "EconomicResearcher",
      date: "2025-05-22T10:40:00Z"
    },
    tags: ["wealth-gap", "statistics", "economic-data", "analysis"]
  },
  {
    id: 12,
    categoryId: 6,
    title: "Education achievement gaps and their economic impact",
    description: "Research on education disparities and their long-term economic effects",
    createdAt: "2025-05-15T13:10:00Z",
    author: {
      id: 12,
      name: "EducationResearcher",
      avatar: "/placeholder.svg"
    },
    stats: {
      posts: 27,
      views: 368,
      participants: 16
    },
    lastPost: {
      author: "PolicyAnalyst",
      date: "2025-05-21T12:50:00Z"
    },
    tags: ["education", "achievement-gap", "economic-impact", "research"]
  }
];
