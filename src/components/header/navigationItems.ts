
// Navigation menu structure for the main header
export const navigationItems = [
  {
    title: "Statistics",
    href: "/statistics",
    subItems: [
      { title: "Education", href: "/statistics?category=education" },
      { title: "Employment", href: "/statistics?category=employment" },
      { title: "Housing", href: "/statistics?category=housing" },
      { title: "Criminal Justice", href: "/statistics?category=crime" },
      { title: "Income & Wealth", href: "/statistics?category=income" },
      { title: "Health", href: "/statistics?category=health" },
    ]
  },
  {
    title: "Reports",
    href: "/reports",
    subItems: []
  },
  {
    title: "Investments",
    href: "/investments",
    subItems: [
      { title: "Opportunities", href: "/investments" },
      { title: "Wealth Gap", href: "/investments?tab=wealth-gap" },
      { title: "Financial Education", href: "/investments?tab=education" },
      { title: "Community Funding", href: "/investments?tab=funding" },
      { title: "Submit a Project", href: "/submit-project" },
    ]
  },
  {
    title: "Community",
    href: "/community",
    subItems: [
      { title: "Forum", href: "/forum" },
      { title: "Events", href: "/events" },
      { title: "Resources", href: "/community?tab=resources" },
    ]
  },
  {
    title: "Learn",
    href: "/methodology",
    subItems: [
      { title: "Methodology", href: "/methodology" },
      { title: "Data Sources", href: "/sources" },
      { title: "Newsletter", href: "/newsletter" },
    ]
  },
];
