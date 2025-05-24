
export const STATISTICS_CATEGORIES = {
  'education': {
    title: 'Education',
    description: 'Educational attainment and achievement data',
    subcategories: {
      'overview': 'Overview',
      'graduation': 'Graduation Rates',
      'attainment': 'Educational Attainment',
      'achievement': 'Achievement Gap',
      'funding': 'School Funding',
      'college': 'College Access & Debt'
    }
  },
  'employment': {
    title: 'Employment',
    description: 'Employment rates and workplace statistics',
    subcategories: {
      'overview': 'Overview',
      'unemployment': 'Unemployment Rates',
      'wage_gaps': 'Wage Disparities',
      'occupation': 'Occupation Distribution',
      'discrimination': 'Workplace Discrimination'
    }
  },
  'housing': {
    title: 'Housing',
    description: 'Housing ownership and residential data',
    subcategories: {
      'overview': 'Overview',
      'ownership': 'Homeownership Rates',
      'values': 'Housing Values & Costs',
      'segregation': 'Residential Segregation',
      'discrimination': 'Housing Discrimination',
      'affordability': 'Housing Affordability'
    }
  },
  'crime': {
    title: 'Crime & Justice',
    description: 'Criminal justice and law enforcement statistics',
    subcategories: {
      'overview': 'Overview',
      'arrests': 'Arrest Rates',
      'incarceration': 'Incarceration Rates',
      'police_violence': 'Police Use of Force',
      'sentencing': 'Sentencing Disparities',
      'juvenile': 'Juvenile Justice'
    }
  },
  'income': {
    title: 'Income',
    description: 'Income distribution and poverty statistics',
    subcategories: {
      'overview': 'Overview',
      'household': 'Household Income',
      'poverty': 'Poverty Rates',
      'wage_gap': 'Wage Growth',
      'income_mobility': 'Income Mobility'
    }
  },
  'health': {
    title: 'Health',
    description: 'Health outcomes and healthcare access',
    subcategories: {
      'overview': 'Overview',
      'life-expectancy': 'Life Expectancy',
      'maternal-health': 'Maternal Health',
      'chronic-diseases': 'Chronic Diseases',
      'health-insurance': 'Health Insurance',
      'healthcare-access': 'Healthcare Access'
    }
  },
  'wealth': {
    title: 'Wealth',
    description: 'Wealth accumulation and financial assets',
    subcategories: {
      'overview': 'Overview',
      'net_worth': 'Net Worth',
      'assets': 'Financial Assets',
      'debt': 'Debt Burden',
      'banking': 'Banking Access',
      'investment': 'Investment Opportunities'
    }
  },
  'demographics': {
    title: 'Demographics',
    description: 'Population and demographic trends',
    subcategories: {
      'overview': 'Overview',
      'population': 'Population Distribution',
      'age': 'Age Distribution',
      'geographic': 'Geographic Distribution',
      'household': 'Household Composition'
    }
  }
};

export const getSubcategoriesForCategory = (category: string) => {
  return STATISTICS_CATEGORIES[category]?.subcategories || {};
};
