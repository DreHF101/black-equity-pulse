
export interface InvestmentOpportunity {
  id: number;
  title: string;
  description: string;
  fullDescription?: string;
  category: string;
  minInvestment: string;
  projectedReturn: string;
  riskLevel: string;
  investmentType: string;
  teamSize: number;
  duration: string;
  impact?: string;
  sectors?: {
    name: string;
    description: string;
  }[];
  documents?: {
    title: string;
    description: string;
    link: string;
  }[];
  featured?: boolean;
  deadline?: string;
  traction?: string;
  marketSize?: string;
  competitiveAdvantage?: string;
  fundingRaised?: number;
  fundingGoal?: number;
  investors?: number;
  daysLeft?: number;
}

export const investmentOpportunities: InvestmentOpportunity[] = [
  {
    id: 1,
    title: "Black-Owned Tech Accelerator",
    description: "Investment opportunity in a tech accelerator focused on Black entrepreneurs in emerging markets.",
    fullDescription: "Our Black-Owned Tech Accelerator provides crucial support for early-stage Black entrepreneurs in the technology sector. We offer a comprehensive 12-month program that includes mentorship from industry leaders, seed funding, workspace, and connections to venture capital networks. The accelerator focuses on supporting innovative solutions in fintech, healthtech, edtech, and other high-growth sectors. By investing in this accelerator, you're not only supporting Black entrepreneurship but also positioning yourself in potentially high-growth tech ventures at an early stage.",
    category: "Tech",
    minInvestment: "$500",
    projectedReturn: "8-12% annually",
    riskLevel: "Medium",
    investmentType: "Equity",
    teamSize: 5,
    duration: "12 months",
    impact: "Supporting 25 Black tech entrepreneurs and creating an estimated 75+ jobs",
    sectors: [
      {
        name: "Technology",
        description: "Focus on software development, AI/ML applications, and tech-enabled services"
      },
      {
        name: "Education",
        description: "Support for educational technology platforms addressing access gaps"
      },
      {
        name: "Finance",
        description: "Investment in fintech solutions focused on financial inclusion"
      }
    ],
    documents: [
      {
        title: "Investment Prospectus",
        description: "Detailed overview of the accelerator program, investment terms, and projected returns",
        link: "/documents/tech-accelerator-prospectus.pdf"
      },
      {
        title: "Portfolio Performance",
        description: "Historic performance data from previous accelerator cohorts",
        link: "/documents/tech-accelerator-performance.pdf"
      },
      {
        title: "Due Diligence Report",
        description: "Independent analysis of the accelerator program and management team",
        link: "/documents/tech-accelerator-due-diligence.pdf"
      }
    ],
    featured: true,
    fundingRaised: 1350000,
    fundingGoal: 2000000,
    investors: 234,
    daysLeft: 45
  },
  {
    id: 2,
    title: "Community Real Estate Fund",
    description: "Investment in affordable housing and commercial real estate in historically Black neighborhoods.",
    fullDescription: "The Community Real Estate Fund focuses on acquiring, developing, and managing affordable housing and commercial properties in historically Black neighborhoods. Our strategic approach combines community-centered development practices with sound financial management to deliver both social impact and competitive returns. The fund prioritizes mixed-use developments that provide affordable housing units while creating space for Black-owned businesses at below-market commercial rents. This approach helps preserve neighborhood character while generating sustainable economic growth and building community wealth.",
    category: "Real Estate",
    minInvestment: "$1,000",
    projectedReturn: "6-9% annually",
    riskLevel: "Low",
    investmentType: "Equity",
    teamSize: 8,
    duration: "36 months",
    impact: "Developing 45 affordable housing units in underserved communities",
    sectors: [
      {
        name: "Residential Real Estate",
        description: "Focus on affordable housing developments in urban communities"
      },
      {
        name: "Commercial Real Estate",
        description: "Small business retail spaces and community service facilities"
      },
      {
        name: "Mixed-use Development",
        description: "Integrated residential and commercial projects"
      }
    ],
    documents: [
      {
        title: "Fund Overview",
        description: "Comprehensive information about the fund's strategy, management, and target properties",
        link: "/documents/real-estate-fund-overview.pdf"
      },
      {
        title: "Market Analysis",
        description: "Analysis of target neighborhoods, housing demand, and growth projections",
        link: "/documents/real-estate-market-analysis.pdf"
      },
      {
        title: "Investment Terms",
        description: "Detailed investment terms, fee structure, and exit strategies",
        link: "/documents/real-estate-investment-terms.pdf"
      }
    ],
    featured: true,
    fundingRaised: 3200000,
    fundingGoal: 5000000,
    investors: 156,
    daysLeft: 60
  },
  {
    id: 3,
    title: "Black Business Expansion Fund",
    description: "Support the growth of established Black-owned businesses with proven revenue models.",
    fullDescription: "The Black Business Expansion Fund provides growth capital to established Black-owned businesses with proven revenue models and clear expansion opportunities. We target businesses that have demonstrated market traction but lack access to traditional growth capital. The fund provides flexible financing options, including equity investments and revenue-based financing, tailored to each business's specific needs. Our portfolio companies receive not only capital but also strategic advisory support, operational guidance, and connections to our network of industry experts and potential customers.",
    category: "Business",
    minInvestment: "$250",
    projectedReturn: "7-11% annually",
    riskLevel: "Medium",
    investmentType: "Equity",
    teamSize: 6,
    duration: "24 months",
    impact: "Supporting expansion of 15+ established Black-owned businesses and creating 100+ jobs",
    sectors: [
      {
        name: "Consumer Products",
        description: "Product-based businesses with established customer bases"
      },
      {
        name: "Professional Services",
        description: "Service providers with scalable business models"
      },
      {
        name: "Manufacturing",
        description: "Production facilities with growth potential"
      }
    ],
    documents: [
      {
        title: "Investment Strategy",
        description: "Detailed overview of investment approach, selection criteria, and support services",
        link: "/documents/business-fund-strategy.pdf"
      },
      {
        title: "Portfolio Highlights",
        description: "Case studies of current portfolio companies and their growth trajectories",
        link: "/documents/business-fund-portfolio.pdf"
      },
      {
        title: "Financial Projections",
        description: "Fund-level financial projections and return expectations",
        link: "/documents/business-fund-projections.pdf"
      }
    ],
    featured: false,
    fundingRaised: 950000,
    fundingGoal: 1500000,
    investors: 342,
    daysLeft: 30
  },
  {
    id: 4,
    title: "Educational Opportunity Fund",
    description: "Invest in educational institutions and scholarship programs serving Black students.",
    fullDescription: "The Educational Opportunity Fund invests in a portfolio of initiatives designed to expand educational access and outcomes for Black students. The fund allocates capital across three main categories: direct scholarships for students pursuing higher education, investments in educational technology companies focused on accessibility, and support for historically Black colleges and universities (HBCUs). This diversified approach creates both immediate impact through scholarships and long-term systemic change through institutional support and innovation.",
    category: "Education",
    minInvestment: "$100",
    projectedReturn: "5-8% annually",
    riskLevel: "Low",
    investmentType: "Loan",
    teamSize: 4,
    duration: "24 months",
    impact: "Providing scholarships to 50+ Black students pursuing higher education",
    sectors: [
      {
        name: "Higher Education",
        description: "Scholarships and institutional support for colleges and universities"
      },
      {
        name: "Educational Technology",
        description: "Digital platforms improving access and outcomes"
      },
      {
        name: "STEM Education",
        description: "Programs focused on science, technology, engineering, and mathematics"
      }
    ],
    documents: [
      {
        title: "Fund Overview",
        description: "Detailed information about the fund's mission, strategy, and impact metrics",
        link: "/documents/education-fund-overview.pdf"
      },
      {
        title: "Scholarship Programs",
        description: "Overview of scholarship selection criteria and distribution approach",
        link: "/documents/education-scholarship-details.pdf"
      },
      {
        title: "Investment Areas",
        description: "Breakdown of capital allocation across different educational initiatives",
        link: "/documents/education-investment-areas.pdf"
      }
    ],
    featured: false,
    fundingRaised: 155000,
    fundingGoal: 150000,
    investors: 830,
    daysLeft: 0
  },
  {
    id: 5,
    title: "Health & Wellness Initiative",
    description: "Support businesses addressing health disparities and wellness in the Black community.",
    fullDescription: "The Health & Wellness Initiative invests in companies and organizations working to address the significant health disparities affecting the Black community. Our portfolio includes healthcare service providers focused on underserved communities, digital health platforms designed with cultural competence in mind, and consumer wellness brands created by Black founders. By directing capital to these enterprises, we aim to improve health outcomes while building wealth through ownership in this growing sector.",
    category: "Health",
    minInvestment: "$500",
    projectedReturn: "7-10% annually",
    riskLevel: "Medium",
    investmentType: "Equity",
    teamSize: 7,
    duration: "24 months",
    impact: "Improving health outcomes for 10,000+ community members",
    sectors: [
      {
        name: "Healthcare Services",
        description: "Community clinics and specialized health services"
      },
      {
        name: "Digital Health",
        description: "Telehealth platforms and health monitoring technologies"
      },
      {
        name: "Wellness Products",
        description: "Natural products and preventative health solutions"
      }
    ],
    documents: [
      {
        title: "Initiative Overview",
        description: "Comprehensive information about the investment strategy and impact goals",
        link: "/documents/health-initiative-overview.pdf"
      },
      {
        title: "Market Analysis",
        description: "Analysis of health disparities and market opportunities",
        link: "/documents/health-market-analysis.pdf"
      },
      {
        title: "Portfolio Companies",
        description: "Profiles of current portfolio companies and their solutions",
        link: "/documents/health-portfolio-companies.pdf"
      }
    ],
    featured: false,
    fundingRaised: 85000,
    fundingGoal: 200000,
    investors: 320,
    daysLeft: 60
  },
  {
    id: 6,
    title: "Black Tech Startup Portfolio",
    description: "Diversified investment across multiple early-stage Black-owned tech companies.",
    fullDescription: "The Black Tech Startup Portfolio offers investors exposure to a carefully selected group of early-stage technology companies founded by Black entrepreneurs. Rather than investing in a single startup, this portfolio approach provides diversification across multiple ventures at different stages and in various technology sectors. Our investment committee, composed of experienced tech investors and operators, evaluates hundreds of companies annually to select the most promising opportunities based on team strength, market opportunity, product differentiation, and growth potential.",
    category: "Tech",
    minInvestment: "$750",
    projectedReturn: "9-14% annually",
    riskLevel: "High",
    investmentType: "Equity",
    teamSize: 12,
    duration: "36 months",
    impact: "Supporting 12 early-stage Black-owned tech startups",
    sectors: [
      {
        name: "Software as a Service",
        description: "B2B and B2C subscription software platforms"
      },
      {
        name: "Marketplace Platforms",
        description: "Two-sided marketplace businesses"
      },
      {
        name: "Deep Tech",
        description: "AI, blockchain, and advanced technology ventures"
      }
    ],
    documents: [
      {
        title: "Portfolio Strategy",
        description: "Detailed investment thesis and portfolio construction approach",
        link: "/documents/tech-portfolio-strategy.pdf"
      },
      {
        title: "Current Investments",
        description: "Overview of the current portfolio companies and their progress",
        link: "/documents/tech-current-investments.pdf"
      },
      {
        title: "Risk Management",
        description: "Approach to managing risk across the portfolio",
        link: "/documents/tech-risk-management.pdf"
      }
    ],
    featured: false,
    fundingRaised: 140000,
    fundingGoal: 350000,
    investors: 425,
    daysLeft: 52
  },
  {
    id: 7,
    title: "Urban Development Project",
    description: "Investment in commercial real estate development in underserved urban areas.",
    fullDescription: "The Urban Development Project focuses on transformative real estate investments in historically underinvested Black communities. We identify strategic properties in neighborhoods showing signs of revitalization and develop them into mixed-use spaces that serve community needs while generating returns. Our development approach emphasizes hiring local contractors, creating spaces for Black-owned businesses, and implementing community benefit agreements to ensure development occurs with rather than to the neighborhood.",
    category: "Real Estate",
    minInvestment: "$2,000",
    projectedReturn: "8-12% annually",
    riskLevel: "Medium",
    investmentType: "Equity",
    teamSize: 9,
    duration: "48 months",
    impact: "Creating 200+ jobs and revitalizing a historically Black business district",
    sectors: [
      {
        name: "Commercial Development",
        description: "Retail and office spaces in urban corridors"
      },
      {
        name: "Mixed-use Projects",
        description: "Combined residential and commercial developments"
      },
      {
        name: "Community Spaces",
        description: "Public and semi-public gathering spaces"
      }
    ],
    documents: [
      {
        title: "Project Overview",
        description: "Comprehensive information about the development plans and timeline",
        link: "/documents/urban-project-overview.pdf"
      },
      {
        title: "Site Analysis",
        description: "Detailed analysis of the development location and surrounding area",
        link: "/documents/urban-site-analysis.pdf"
      },
      {
        title: "Financial Projections",
        description: "Revenue and return projections over the project lifecycle",
        link: "/documents/urban-financial-projections.pdf"
      }
    ],
    featured: false,
    fundingRaised: 450000,
    fundingGoal: 450000,
    investors: 1120,
    daysLeft: 0
  },
  {
    id: 8,
    title: "Community Financial Institution",
    description: "Support Black-owned banks and financial institutions serving the community.",
    fullDescription: "This investment opportunity allows you to place capital in Black-owned financial institutions that are providing essential banking services and capital to underserved communities. These institutions play a critical role in circulating wealth within the Black community by providing mortgages, small business loans, and consumer banking services to customers who are often overlooked by mainstream banks. Your investment helps strengthen these institutions' capital base, enabling them to expand their lending capacity and serve more community members.",
    category: "Finance",
    minInvestment: "$500",
    projectedReturn: "6-9% annually",
    riskLevel: "Low",
    investmentType: "Loan",
    teamSize: 15,
    duration: "60 months",
    impact: "Providing financial services to 5,000+ underbanked Black families",
    sectors: [
      {
        name: "Community Banking",
        description: "Retail banking services for underserved populations"
      },
      {
        name: "Mortgage Lending",
        description: "Home loans with accessible terms and conditions"
      },
      {
        name: "Small Business Financing",
        description: "Loans and lines of credit for local entrepreneurs"
      }
    ],
    documents: [
      {
        title: "Investment Overview",
        description: "Detailed information about the financial institutions and investment structure",
        link: "/documents/financial-investment-overview.pdf"
      },
      {
        title: "Impact Report",
        description: "Analysis of social and economic impact from previous investments",
        link: "/documents/financial-impact-report.pdf"
      },
      {
        title: "Financial Performance",
        description: "Historical financial performance data and projections",
        link: "/documents/financial-performance-data.pdf"
      }
    ],
    featured: false,
    fundingRaised: 320000,
    fundingGoal: 300000,
    investors: 950,
    daysLeft: 0
  }
];
