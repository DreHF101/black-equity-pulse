
import { ChartData } from "@/types/charts";

export class RevolutionaryDataService {
  private static instance: RevolutionaryDataService;
  private cache: Map<string, { data: ChartData[]; timestamp: number }> = new Map();
  private readonly CACHE_TTL = 300000; // 5 minutes

  static getInstance(): RevolutionaryDataService {
    if (!RevolutionaryDataService.instance) {
      RevolutionaryDataService.instance = new RevolutionaryDataService();
    }
    return RevolutionaryDataService.instance;
  }

  async fetchRevolutionaryData(category: string, subcategory: string): Promise<ChartData[]> {
    const cacheKey = `${category}-${subcategory}`;
    const cached = this.cache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < this.CACHE_TTL) {
      return cached.data;
    }

    const data = this.generateRevolutionaryInsights(category, subcategory);
    this.cache.set(cacheKey, { data, timestamp: Date.now() });
    
    return data;
  }

  private generateRevolutionaryInsights(category: string, subcategory: string): ChartData[] {
    switch (category) {
      case 'wealth-building':
        return this.getWealthBuildingData(subcategory);
      case 'systemic-barriers':
        return this.getSystemicBarriersData(subcategory);
      case 'community-power':
        return this.getCommunityPowerData(subcategory);
      case 'investment-targets':
        return this.getInvestmentTargetData(subcategory);
      case 'progress-metrics':
        return this.getProgressMetricsData(subcategory);
      default:
        return this.getDefaultRevolutionaryData();
    }
  }

  private getWealthBuildingData(subcategory: string): ChartData[] {
    const baseData = {
      'net-worth': {
        title: 'Black-White Wealth Gap: Path to 2040 Parity',
        description: 'Current wealth disparities and projected closure timeline through strategic community investment',
        type: 'line' as const,
        data: {
          labels: ['2020', '2022', '2024', '2026', '2028', '2030', '2035', '2040'],
          datasets: [
            {
              name: 'Black Wealth ($)',
              data: [171000, 185000, 210000, 250000, 320000, 450000, 650000, 1000000]
            },
            {
              name: 'White Wealth ($)',
              data: [983000, 1050000, 1120000, 1200000, 1280000, 1360000, 1500000, 1650000]
            },
            {
              name: 'Target Parity ($)',
              data: [983000, 1050000, 1120000, 1200000, 1280000, 1360000, 1500000, 1650000]
            }
          ]
        },
        actionableInsights: [
          'Focus investments in Black-owned businesses and real estate',
          'Increase financial literacy and investment education',
          'Build community development financial institutions',
          'Create collective investment funds for major purchases'
        ]
      },
      'business-ownership': {
        title: 'Black Business Ownership: Growth Opportunities',
        description: 'Current business ownership rates and investment potential in various sectors',
        type: 'bar' as const,
        data: {
          labels: ['Tech', 'Healthcare', 'Finance', 'Real Estate', 'Retail', 'Professional Services'],
          datasets: [
            {
              name: 'Current Black Ownership (%)',
              data: [3.2, 8.1, 4.5, 6.8, 12.3, 9.7]
            },
            {
              name: 'Investment Opportunity (%)',
              data: [25, 20, 30, 22, 18, 24]
            },
            {
              name: '2030 Target (%)',
              data: [15, 18, 15, 20, 25, 20]
            }
          ]
        }
      }
    };

    return [baseData[subcategory] || this.getDefaultWealthData()];
  }

  private getSystemicBarriersData(subcategory: string): ChartData[] {
    const barriersData = {
      'police-discrimination': {
        title: 'Police Discrimination: Statistical Evidence',
        description: 'Data revealing systemic bias in law enforcement requiring community response and investment in alternatives',
        type: 'bar' as const,
        data: {
          labels: ['Traffic Stops', 'Searches', 'Use of Force', 'Fatal Shootings', 'Arrests'],
          datasets: [
            {
              name: 'Black Americans (rate per 100)',
              data: [12.8, 6.3, 3.6, 0.26, 28.5]
            },
            {
              name: 'White Americans (rate per 100)',
              data: [8.6, 2.9, 1.4, 0.10, 18.2]
            },
            {
              name: 'Disparity Ratio',
              data: [1.5, 2.2, 2.6, 2.6, 1.6]
            }
          ]
        },
        communityResponse: [
          'Invest in community-based safety programs',
          'Fund legal aid and civil rights organizations',
          'Support police accountability technology',
          'Create community oversight and transparency initiatives'
        ]
      },
      'employment-discrimination': {
        title: 'Workplace Discrimination: Economic Impact',
        description: 'Employment barriers that reduce community wealth and require strategic response',
        type: 'line' as const,
        data: {
          labels: ['2018', '2019', '2020', '2021', '2022', '2023'],
          datasets: [
            {
              name: 'Black Unemployment Rate (%)',
              data: [6.2, 5.4, 9.9, 8.6, 6.4, 5.5]
            },
            {
              name: 'White Unemployment Rate (%)',
              data: [3.2, 2.8, 7.0, 5.2, 3.1, 2.9]
            },
            {
              name: 'Economic Loss ($Billions)',
              data: [45, 38, 89, 72, 48, 42]
            }
          ]
        }
      }
    };

    return [barriersData[subcategory] || this.getDefaultBarriersData()];
  }

  private getCommunityPowerData(subcategory: string): ChartData[] {
    const powerData = {
      'economic-impact': {
        title: 'Black Economic Power: Circulation Metrics',
        description: 'How long Black dollars circulate within the community and opportunities for improvement',
        type: 'pie' as const,
        data: {
          labels: ['Within Community', 'Leaked to Other Communities', 'Investment Potential'],
          datasets: [
            {
              name: 'Dollar Circulation',
              data: [6, 84, 10] // Black dollar only circulates 6 hours vs 17 days for Jewish community
            }
          ]
        },
        circulationGoals: [
          'Increase from 6 hours to 30 days by 2030',
          'Create Black-owned supply chains',
          'Develop community currency systems',
          'Build comprehensive business networks'
        ]
      },
      'political-representation': {
        title: 'Political Power Index: Representation vs. Population',
        description: 'Political representation gaps and opportunities for increased influence',
        type: 'bar' as const,
        data: {
          labels: ['Congress', 'State Legislatures', 'Mayors', 'Judges', 'CEOs', 'University Presidents'],
          datasets: [
            {
              name: 'Black Representation (%)',
              data: [13.7, 8.9, 12.1, 7.8, 1.2, 3.4]
            },
            {
              name: 'Population Percentage (13.4%)',
              data: [13.4, 13.4, 13.4, 13.4, 13.4, 13.4]
            },
            {
              name: 'Influence Potential',
              data: [25, 20, 30, 22, 35, 28]
            }
          ]
        }
      }
    };

    return [powerData[subcategory] || this.getDefaultPowerData()];
  }

  private getInvestmentTargetData(subcategory: string): ChartData[] {
    const targetData = {
      'black-banks': {
        title: 'Black-Owned Financial Institutions: Investment Priorities',
        description: 'Assets and lending capacity of Black banks requiring community capital injection',
        type: 'bar' as const,
        data: {
          labels: ['OneUnited Bank', 'Liberty Bank', 'Citizens Trust', 'Industrial Bank', 'Carver Federal'],
          datasets: [
            {
              name: 'Current Assets ($Millions)',
              data: [665, 425, 382, 298, 520]
            },
            {
              name: 'Lending Capacity ($Millions)',
              data: [450, 285, 260, 200, 350]
            },
            {
              name: 'Growth Potential ($Millions)',
              data: [1200, 800, 750, 600, 1000]
            }
          ]
        },
        investmentStrategy: [
          'Deposit personal and business accounts',
          'Purchase bank stock and bonds',
          'Refer others to increase customer base',
          'Advocate for municipal and institutional deposits'
        ]
      },
      'real-estate': {
        title: 'Community Real Estate: Ownership Opportunities',
        description: 'Strategic real estate investments for community wealth building and gentrification resistance',
        type: 'line' as const,
        data: {
          labels: ['2020', '2021', '2022', '2023', '2024'],
          datasets: [
            {
              name: 'Black Homeownership Rate (%)',
              data: [42.0, 42.3, 42.8, 43.1, 43.5]
            },
            {
              name: 'Community Land Trust Properties',
              data: [1250, 1450, 1680, 1920, 2200]
            },
            {
              name: 'Black-Owned Commercial Properties',
              data: [15600, 16800, 18200, 19800, 21500]
            }
          ]
        }
      }
    };

    return [targetData[subcategory] || this.getDefaultTargetData()];
  }

  private getProgressMetricsData(subcategory: string): ChartData[] {
    const progressData = {
      'wealth-gap-trends': {
        title: '2040 Wealth Parity: Progress Dashboard',
        description: 'Real-time tracking of wealth gap closure through community investment strategies',
        type: 'line' as const,
        data: {
          labels: ['2020', '2022', '2024', '2026', '2028', '2030', '2035', '2040'],
          datasets: [
            {
              name: 'Wealth Gap (Ratio)',
              data: [1:6, 1:5.7, 1:5.3, 1:4.8, 1:4.0, 1:3.0, 1:2.0, 1:1]
            },
            {
              name: 'Current Trajectory',
              data: [1:6, 1:5.8, 1:5.5, 1:5.2, 1:4.8, 1:4.3, 1:3.5, 1:2.8]
            },
            {
              name: 'Revolutionary Target',
              data: [1:6, 1:5.5, 1:4.8, 1:4.0, 1:3.0, 1:2.2, 1:1.5, 1:1]
            }
          ]
        },
        milestones2024: [
          'Launch 50 community investment funds',
          'Increase Black bank deposits by 200%',
          'Create 10,000 new Black-owned businesses',
          'Establish community land trusts in 25 cities'
        ]
      }
    };

    return [progressData[subcategory] || this.getDefaultProgressData()];
  }

  private getDefaultWealthData(): ChartData {
    return {
      id: 'default-wealth',
      title: 'Wealth Building Opportunity',
      description: 'Strategic wealth accumulation data for community empowerment',
      type: 'bar',
      data: {
        labels: ['Current State', 'Investment Target', 'Community Goal'],
        datasets: [{
          name: 'Wealth Building Metrics',
          data: [100, 250, 400]
        }]
      }
    };
  }

  private getDefaultBarriersData(): ChartData {
    return {
      id: 'default-barriers',
      title: 'Systemic Barrier Analysis',
      description: 'Institutional obstacles requiring community response',
      type: 'bar',
      data: {
        labels: ['Current Impact', 'Community Response', 'Target Reduction'],
        datasets: [{
          name: 'Barrier Impact',
          data: [85, 45, 15]
        }]
      }
    };
  }

  private getDefaultPowerData(): ChartData {
    return {
      id: 'default-power',
      title: 'Community Power Metrics',
      description: 'Economic and political influence measurements',
      type: 'bar',
      data: {
        labels: ['Current Power', 'Growth Potential', '2030 Target'],
        datasets: [{
          name: 'Power Index',
          data: [35, 65, 85]
        }]
      }
    };
  }

  private getDefaultTargetData(): ChartData {
    return {
      id: 'default-target',
      title: 'Investment Target Analysis',
      description: 'High-impact investment opportunities for community wealth',
      type: 'bar',
      data: {
        labels: ['Current Investment', 'Available Opportunity', 'Maximum Impact'],
        datasets: [{
          name: 'Investment Potential',
          data: [25, 75, 100]
        }]
      }
    };
  }

  private getDefaultProgressData(): ChartData {
    return {
      id: 'default-progress',
      title: '2040 Progress Tracking',
      description: 'Wealth parity progress measurement',
      type: 'line',
      data: {
        labels: ['2024', '2030', '2040'],
        datasets: [{
          name: 'Progress Percentage',
          data: [15, 50, 100]
        }]
      }
    };
  }

  private getDefaultRevolutionaryData(): ChartData[] {
    return [{
      id: 'revolutionary-overview',
      title: 'Revolutionary Black Community Statistics',
      description: 'Comprehensive data driving community empowerment and wealth building',
      type: 'bar',
      data: {
        labels: ['Wealth Building', 'Community Power', 'Investment Impact', 'Systemic Change'],
        datasets: [{
          name: 'Revolutionary Metrics',
          data: [35, 45, 60, 25]
        }]
      }
    }];
  }

  clearCache(): void {
    this.cache.clear();
  }
}

export const revolutionaryDataService = RevolutionaryDataService.getInstance();
