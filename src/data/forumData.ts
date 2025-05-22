
import { ForumCategory, ForumTopic, ForumPost } from "@/types/forum";

export const forumCategories: ForumCategory[] = [
  {
    id: 1,
    name: "Financial Education & Literacy",
    description: "Discussions on building financial knowledge and skills",
    iconName: "BookOpen"
  },
  {
    id: 2,
    name: "Investment Opportunities",
    description: "Share and discuss investment strategies and opportunities",
    iconName: "TrendingUp"
  },
  {
    id: 3,
    name: "Housing & Homeownership",
    description: "Information and support for homebuying and housing equity issues",
    iconName: "Home"
  },
  {
    id: 4,
    name: "Entrepreneurship & Business",
    description: "Support for Black entrepreneurs and business owners",
    iconName: "Briefcase"
  },
  {
    id: 5,
    name: "Community Advocacy & Action",
    description: "Organizing for economic justice and addressing systemic disparities",
    iconName: "Users"
  },
  {
    id: 6,
    name: "Statistical Analysis & Research",
    description: "Discussions on data, research, and statistics in our community",
    iconName: "BarChart"
  }
];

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

export const forumPosts: Record<number, ForumPost[]> = {
  9: [
    {
      id: 1,
      topicId: 9,
      content: `<p>As we've been discussing the police reform issue, I wanted to share some key statistics that highlight why reform is so necessary:</p>
      
      <ul>
        <li>Black Americans are 3.23 times more likely than white Americans to be killed by police</li>
        <li>Despite making up just 13% of the US population, Black Americans account for 28% of those killed by police since 2013</li>
        <li>Black Americans are more likely to be unarmed when killed by police compared to white Americans</li>
        <li>Studies show that implementing comprehensive policy reforms can reduce police violence by up to 72%</li>
      </ul>
      
      <p>I believe we need to focus on the following key areas for reform:</p>
      
      <ol>
        <li><strong>Enhanced accountability measures</strong>: Independent oversight boards with civilian participation</li>
        <li><strong>Comprehensive data collection</strong>: Mandatory reporting on stops, searches, use of force</li>
        <li><strong>Training reform</strong>: De-escalation training and implicit bias education</li>
        <li><strong>Policy changes</strong>: Banning chokeholds and requiring body cameras</li>
        <li><strong>Community engagement</strong>: Creating mechanisms for community input in policing priorities</li>
      </ol>
      
      <p>Would be interested to hear what specific reforms others feel would be most impactful in their communities.</p>`,
      createdAt: "2025-05-07T11:30:00Z",
      author: {
        id: 9,
        name: "CommunityOrganizer",
        avatar: "/placeholder.svg",
        role: "Community Organizer",
        postCount: 187,
        joinDate: "2024-02-15"
      },
      likes: 43
    },
    {
      id: 2,
      topicId: 9,
      content: `<p>Thank you for starting this important discussion. From my experience working in policy advocacy, I'd add that we need to consider the economic aspects of police reform as well:</p>
      
      <ul>
        <li>Many cities spend 20-40% of their general fund budgets on policing</li>
        <li>Reallocating even a portion of these funds to preventative services and community programs could address root causes of crime</li>
        <li>Communities with stronger social services and economic opportunities tend to have lower crime rates</li>
      </ul>
      
      <p>One approach that's been effective in some communities is participatory budgeting, where community members have direct input on how a portion of public safety funds are allocated. This can lead to more targeted investments that address specific community needs.</p>
      
      <p>I also want to highlight the importance of data transparency. We can't improve what we don't measure, and many departments still don't make their data readily accessible to researchers and the public.</p>`,
      createdAt: "2025-05-07T13:45:00Z",
      author: {
        id: 15,
        name: "PolicyAdvocate",
        avatar: "/placeholder.svg",
        role: "Policy Researcher",
        postCount: 154,
        joinDate: "2024-03-22"
      },
      likes: 37
    },
    {
      id: 3,
      topicId: 9,
      content: `<p>As someone who's been involved in community organizing for police accountability for the past five years, I've found that sustained community pressure is absolutely essential. Reform efforts often lose momentum after initial media attention fades.</p>
      
      <p>Here are some effective strategies I've seen work:</p>
      
      <ul>
        <li><strong>Coalition building</strong> - Partner with diverse organizations including faith groups, businesses, and educational institutions</li>
        <li><strong>Regular community forums</strong> - Create ongoing dialogue between residents and police leadership</li>
        <li><strong>Clear, actionable demands</strong> - Focus on specific policy changes rather than general calls for reform</li>
        <li><strong>Data-driven approach</strong> - Use statistics to demonstrate disparities and track progress</li>
        <li><strong>Engagement with elected officials</strong> - Regular meetings and accountability sessions with policymakers</li>
      </ul>
      
      <p>It's also important to recognize that many officers want to serve their communities well but may be working within systems that need structural change. Including perspectives from reform-minded officers can sometimes help build broader support.</p>
      
      <p>Has anyone had success with specific organizing strategies in their communities?</p>`,
      createdAt: "2025-05-07T16:20:00Z",
      author: {
        id: 22,
        name: "GrassrootsLeader",
        avatar: "/placeholder.svg",
        role: "Community Member",
        postCount: 89,
        joinDate: "2024-07-10"
      },
      likes: 29
    }
  ],
  11: [
    {
      id: 1,
      topicId: 11,
      content: `<p>I've been analyzing the latest data on the racial wealth gap, and I wanted to share some key findings that can help inform our discussions and advocacy work:</p>
      
      <h4>Key Statistics on the Racial Wealth Gap</h4>
      
      <ul>
        <li>The median white family has approximately <strong>8 times the wealth</strong> of the median Black family</li>
        <li>While white families have a median net worth of approximately $188,200, Black families have a median net worth of only $24,100</li>
        <li>Even when controlling for education, income, and occupation, significant wealth disparities persist</li>
        <li>About 19% of Black households have zero or negative net worth, compared to about 9% of white households</li>
      </ul>
      
      <h4>Historical and Systemic Factors</h4>
      
      <p>These disparities didn't arise by accident. They are the result of historical policies and practices including:</p>
      
      <ul>
        <li>Redlining and housing discrimination</li>
        <li>Employment discrimination</li>
        <li>Unequal access to education</li>
        <li>Disparities in inheritance and intergenerational wealth transfer</li>
        <li>Predatory lending practices that have disproportionately affected Black communities</li>
      </ul>
      
      <p>Understanding these root causes is essential for developing effective strategies to address the wealth gap. I've attached a detailed chart showing the wealth gap trends over the past 50 years.</p>
      
      <p>I believe our community financial education efforts need to explicitly address these systemic issues while providing practical strategies for building wealth despite these barriers. What are your thoughts?</p>`,
      createdAt: "2025-05-06T09:45:00Z",
      author: {
        id: 11,
        name: "DataAnalyst",
        avatar: "/placeholder.svg",
        role: "Economic Researcher",
        postCount: 156,
        joinDate: "2024-01-20"
      },
      likes: 52
    },
    {
      id: 2,
      topicId: 11,
      content: `<p>Thank you for sharing this important data. As someone who researches economic policy, I want to add some context about policy solutions that could help address these disparities:</p>
      
      <h4>Potential Policy Interventions</h4>
      
      <ul>
        <li><strong>Baby bonds or children's savings accounts</strong> - Government-seeded savings accounts for every child that grow until adulthood, with larger contributions for lower-income families</li>
        <li><strong>Reparative housing policies</strong> - Targeted homeownership assistance in historically redlined areas</li>
        <li><strong>Student loan forgiveness</strong> - Black students carry significantly higher student debt burdens</li>
        <li><strong>Strengthened small business support</strong> - Enhanced capital access for Black entrepreneurs</li>
        <li><strong>Reform of tax policies</strong> that currently favor wealth over income</li>
      </ul>
      
      <p>Research indicates that the wealth gap is too large to be closed through individual actions alone. Systemic policy changes are needed alongside community-based financial empowerment initiatives.</p>
      
      <p>Has anyone been involved in advocacy for any of these policy solutions? I'd be interested in hearing about local initiatives that are showing promise.</p>`,
      createdAt: "2025-05-06T11:20:00Z",
      author: {
        id: 18,
        name: "EconomicResearcher",
        avatar: "/placeholder.svg",
        role: "Policy Analyst",
        postCount: 123,
        joinDate: "2024-04-08"
      },
      likes: 48
    }
  ]
};

export const getTopicsByCategory = (categoryId: number): ForumTopic[] => {
  return forumTopics.filter(topic => topic.categoryId === categoryId);
};

export const getRecentTopics = (limit: number = 5): ForumTopic[] => {
  return [...forumTopics]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);
};

export const getMostActiveTopics = (limit: number = 5): ForumTopic[] => {
  return [...forumTopics]
    .sort((a, b) => b.stats.posts - a.stats.posts)
    .slice(0, limit);
};

export const getPinnedTopics = (): ForumTopic[] => {
  return forumTopics.filter(topic => topic.pinned);
};

export const getPostsByTopicId = (topicId: number): ForumPost[] => {
  return forumPosts[topicId] || [];
};

export const searchTopics = (query: string): ForumTopic[] => {
  const lowerCaseQuery = query.toLowerCase();
  return forumTopics.filter(topic => 
    topic.title.toLowerCase().includes(lowerCaseQuery) || 
    topic.description.toLowerCase().includes(lowerCaseQuery) ||
    topic.tags?.some(tag => tag.toLowerCase().includes(lowerCaseQuery))
  );
};
