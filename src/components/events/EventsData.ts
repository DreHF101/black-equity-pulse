
// Mock data for community events

export interface Event {
  id: number;
  title: string;
  date: string;
  dateISO: string; // ISO format for date calculations
  time: string;
  location: string;
  description: string;
  category: string;
  type: string;
  virtual: boolean;
  attendees?: number;
  registrationUrl?: string;
  organizer?: string;
}

export const eventData: Event[] = [
  {
    id: 1,
    title: "Financial Literacy Workshop",
    date: "June 15, 2025",
    dateISO: "2025-06-15",
    time: "6:00 PM - 8:00 PM",
    location: "Community Center, Atlanta",
    description: "Learn essential financial literacy skills focused on budgeting, saving, and building credit. This workshop addresses specific barriers faced by the Black community and provides actionable strategies.",
    category: "financial",
    type: "workshop",
    virtual: false,
    attendees: 24,
  },
  {
    id: 2,
    title: "Investment Basics for Beginners",
    date: "June 22, 2025",
    dateISO: "2025-06-22",
    time: "7:00 PM - 9:00 PM",
    location: "Zoom Webinar",
    description: "An introduction to investment vehicles accessible to beginning investors with limited capital. Learn how to start investing with as little as $25 and build wealth over time.",
    category: "investment",
    type: "webinar",
    virtual: true,
    attendees: 57,
  },
  {
    id: 3,
    title: "Real Estate Investing Masterclass",
    date: "July 5, 2025",
    dateISO: "2025-07-05",
    time: "10:00 AM - 12:00 PM",
    location: "Public Library, Room 204, Chicago",
    description: "Explore strategies for entering the real estate market as an investor, including creative financing options, partnerships, and community-based real estate investment trusts.",
    category: "investment",
    type: "workshop",
    virtual: false,
    attendees: 35,
  },
  {
    id: 4,
    title: "Entrepreneurship Panel Discussion",
    date: "July 12, 2025",
    dateISO: "2025-07-12",
    time: "5:30 PM - 7:30 PM",
    location: "Zoom Webinar",
    description: "Successful Black entrepreneurs share their journeys, challenges faced, and strategies for overcoming systemic barriers to business success and accessing capital.",
    category: "entrepreneurship",
    type: "panel",
    virtual: true,
    attendees: 42,
  },
  {
    id: 5,
    title: "Homeownership Pathways Workshop",
    date: "July 18, 2025",
    dateISO: "2025-07-18",
    time: "1:00 PM - 4:00 PM",
    location: "Community Development Center, Houston",
    description: "A comprehensive workshop on preparing for homeownership, accessing first-time buyer programs, and navigating the mortgage process with strategies to overcome historical barriers.",
    category: "homeownership",
    type: "workshop",
    virtual: false,
    attendees: 29,
  },
  {
    id: 6,
    title: "Stock Market Fundamentals",
    date: "July 25, 2025",
    dateISO: "2025-07-25",
    time: "6:00 PM - 7:30 PM",
    location: "Zoom Webinar",
    description: "Learn the basics of stock market investing, including how to research companies, understand market trends, and build a diversified portfolio aligned with your values.",
    category: "investment",
    type: "webinar",
    virtual: true,
    attendees: 48,
  },
  {
    id: 7,
    title: "Building Generational Wealth",
    date: "August 2, 2025",
    dateISO: "2025-08-02",
    time: "11:00 AM - 1:00 PM",
    location: "Cultural Center Auditorium, Oakland",
    description: "Strategies for creating and preserving generational wealth in the Black community, including estate planning, trusts, life insurance, and investment strategies.",
    category: "financial",
    type: "workshop",
    virtual: false,
    attendees: 51,
  },
  {
    id: 8,
    title: "Business Funding Strategies",
    date: "August 9, 2025",
    dateISO: "2025-08-09",
    time: "2:00 PM - 5:00 PM",
    location: "Business Innovation Center, Detroit",
    description: "Learn about diverse funding options for Black entrepreneurs, including grants, microloans, angel investors, venture capital, and crowdfunding platforms focused on supporting minority-owned businesses.",
    category: "entrepreneurship",
    type: "training",
    virtual: false,
    attendees: 38,
  },
  {
    id: 9,
    title: "Financial Policy Forum",
    date: "August 16, 2025",
    dateISO: "2025-08-16",
    time: "10:00 AM - 3:00 PM",
    location: "Justice Center, Washington DC",
    description: "Join policy experts and community leaders in discussing financial regulations, banking reform, and legislative priorities aimed at addressing systemic economic disparities.",
    category: "policy",
    type: "conference",
    virtual: false,
    attendees: 62,
  },
  {
    id: 10,
    title: "Community Investment Networking",
    date: "August 23, 2025",
    dateISO: "2025-08-23",
    time: "7:00 PM - 9:00 PM",
    location: "Urban Development Hub, Philadelphia",
    description: "Connect with like-minded individuals interested in community-based investment strategies, local business support, and economic empowerment initiatives.",
    category: "networking",
    type: "networking",
    virtual: false,
    attendees: 45,
  }
];

export interface Workshop {
  id: number;
  title: string;
  instructor: string;
  date: string;
  format: string;
  category: string;
  description?: string;
}

export const workshopData: Workshop[] = [
  {
    id: 1,
    title: "Stock Market for Beginners",
    instructor: "Marcus Johnson",
    date: "June 18, 2025",
    format: "Virtual",
    category: "investing",
    description: "Learn how to start investing in the stock market with minimal capital"
  },
  {
    id: 2,
    title: "Dividend Investing Strategies",
    instructor: "Tanisha Williams",
    date: "July 2, 2025",
    format: "In-Person",
    category: "investing",
    description: "Building wealth through dividend growth investing"
  },
  {
    id: 3,
    title: "ETFs vs. Individual Stocks",
    instructor: "Robert Thompson",
    date: "July 15, 2025",
    format: "Virtual",
    category: "investing",
    description: "Understanding the pros and cons of different investment vehicles"
  },
  {
    id: 4,
    title: "First-Time Homebuyer Workshop",
    instructor: "Alicia Moore",
    date: "June 25, 2025",
    format: "In-Person",
    category: "homeownership",
    description: "Navigating the process of buying your first home"
  },
  {
    id: 5,
    title: "Mortgage Financing Options",
    instructor: "James Wilson",
    date: "July 8, 2025",
    format: "Virtual",
    category: "homeownership",
    description: "Understanding different mortgage types and qualification requirements"
  },
  {
    id: 6,
    title: "Building Home Equity Strategies",
    instructor: "Michelle Carter",
    date: "July 22, 2025",
    format: "In-Person",
    category: "homeownership",
    description: "How to maximize the wealth-building potential of your home"
  },
  {
    id: 7,
    title: "Business Plan Development",
    instructor: "David Jackson",
    date: "June 20, 2025",
    format: "Virtual",
    category: "entrepreneurship",
    description: "Creating a comprehensive business plan for your new venture"
  },
  {
    id: 8,
    title: "Funding Your Business",
    instructor: "Nicole Robinson",
    date: "July 11, 2025",
    format: "In-Person",
    category: "entrepreneurship",
    description: "Exploring options for startup and growth capital"
  },
  {
    id: 9,
    title: "Digital Marketing for Small Business",
    instructor: "Terrence Washington",
    date: "July 25, 2025",
    format: "Virtual",
    category: "entrepreneurship",
    description: "Building an online presence for your business"
  }
];
