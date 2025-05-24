
export const REVOLUTIONARY_STATISTICS_CATEGORIES = {
  'wealth-building': {
    title: 'Wealth Building Opportunities',
    description: 'Investment and wealth accumulation data to guide community economic empowerment',
    subcategories: {
      'net-worth': 'Net Worth Gap Analysis',
      'business-ownership': 'Black Business Ownership',
      'investment-opportunities': 'Investment Readiness',
      'financial-literacy': 'Financial Education Impact',
      'homeownership': 'Property Wealth Building',
      'retirement-savings': 'Retirement Gap Analysis'
    }
  },
  'systemic-barriers': {
    title: 'Systemic Barriers Analysis',
    description: 'Data exposing institutional racism and discrimination requiring community response',
    subcategories: {
      'police-discrimination': 'Police Discrimination Data',
      'employment-discrimination': 'Workplace Discrimination',
      'housing-discrimination': 'Housing Market Barriers',
      'healthcare-disparities': 'Health System Inequities',
      'education-funding': 'Educational Resource Gaps',
      'criminal-justice': 'Justice System Bias'
    }
  },
  'community-power': {
    title: 'Community Economic Power',
    description: 'Metrics tracking Black community economic influence and political representation',
    subcategories: {
      'political-representation': 'Political Power Index',
      'economic-impact': 'Black Dollar Circulation',
      'educational-achievement': 'Academic Excellence Trends',
      'entrepreneurship': 'Business Creation Rates',
      'community-investment': 'Local Investment Flows',
      'cooperative-economy': 'Collective Ownership Models'
    }
  },
  'investment-targets': {
    title: 'Strategic Investment Targets',
    description: 'High-impact areas for community investment and wealth circulation',
    subcategories: {
      'black-banks': 'Black-Owned Financial Institutions',
      'real-estate': 'Community Real Estate Opportunities',
      'technology': 'Tech Sector Participation',
      'healthcare': 'Black Healthcare Businesses',
      'education': 'Educational Enterprise Investment',
      'retail': 'Black Retail and Services'
    }
  },
  'progress-metrics': {
    title: '2040 Wealth Parity Progress',
    description: 'Tracking progress toward closing the wealth gap by 2040',
    subcategories: {
      'wealth-gap-trends': 'Wealth Gap Closure Rate',
      'investment-growth': 'Community Investment Growth',
      'business-success': 'Black Business Success Rates',
      'generational-wealth': 'Generational Wealth Transfer',
      'financial-independence': 'Financial Independence Rates',
      'collective-impact': 'Collective Economic Impact'
    }
  }
};

export const getRevolutionarySubcategories = (category: string) => {
  return REVOLUTIONARY_STATISTICS_CATEGORIES[category]?.subcategories || {};
};
