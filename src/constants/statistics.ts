
export const STATISTICS_CATEGORIES = [
  { 
    id: 'education', 
    name: 'Education',
    subcategories: {
      'overview': 'Overview',
      'graduation': 'Graduation Rates',
      'college': 'College Enrollment',
      'attainment': 'Educational Attainment',
      'achievement': 'Achievement Gap',
      'funding': 'School Funding'
    }
  },
  { 
    id: 'employment', 
    name: 'Employment',
    subcategories: {
      'overview': 'Overview',
      'unemployment': 'Unemployment Rates',
      'wage_gaps': 'Wage Gaps',
      'occupation': 'Occupational Distribution',
      'discrimination': 'Workplace Discrimination'
    }
  },
  { 
    id: 'housing', 
    name: 'Housing',
    subcategories: {
      'overview': 'Overview',
      'ownership': 'Homeownership',
      'values': 'Home Values',
      'segregation': 'Residential Segregation',
      'discrimination': 'Housing Discrimination',
      'affordability': 'Housing Affordability'
    }
  },
  { 
    id: 'crime', 
    name: 'Crime & Justice',
    subcategories: {
      'overview': 'Overview',
      'arrests': 'Arrest Rates',
      'incarceration': 'Incarceration Rates',
      'police_violence': 'Police Violence',
      'sentencing': 'Sentencing Disparities',
      'juvenile': 'Juvenile Justice'
    }
  },
  { 
    id: 'income', 
    name: 'Income',
    subcategories: {
      'overview': 'Overview',
      'household': 'Household Income',
      'poverty': 'Poverty Rates',
      'wage_gap': 'Wage Gap',
      'income_mobility': 'Income Mobility'
    }
  },
  { 
    id: 'health', 
    name: 'Health',
    subcategories: {
      'overview': 'Overview',
      'health-insurance': 'Health Insurance',
      'life-expectancy': 'Life Expectancy',
      'maternal-health': 'Maternal Health',
      'chronic-diseases': 'Chronic Diseases',
      'healthcare-access': 'Healthcare Access'
    }
  },
  { 
    id: 'wealth', 
    name: 'Wealth',
    subcategories: {
      'overview': 'Overview',
      'net_worth': 'Net Worth Gap',
      'assets': 'Asset Distribution',
      'debt': 'Debt Burden',
      'banking': 'Banking Access',
      'investment': 'Investment Patterns'
    }
  },
  { 
    id: 'demographics', 
    name: 'Demographics',
    subcategories: {
      'overview': 'Overview',
      'population': 'Population Trends',
      'age': 'Age Distribution',
      'geographic': 'Geographic Distribution',
      'household': 'Household Composition'
    }
  }
];

export const getSubcategoriesForCategory = (categoryId: string): Record<string, string> => {
  const category = STATISTICS_CATEGORIES.find(cat => cat.id === categoryId);
  return category?.subcategories || { 'overview': 'Overview' };
};
