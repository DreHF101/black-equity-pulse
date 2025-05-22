// Import type definitions
import { ChartData } from "@/types/charts";

// Mock data for crime statistics
export const getMockCrimeData = () => {
  return {
    'policing-disparities': {
      title: 'Policing Disparities',
      description: 'Statistical analysis of racial disparities in policing practices',
      charts: [
        {
          id: 'police-stops',
          title: 'Police Stops by Race',
          description: 'Percentage of traffic stops by race compared to population',
          type: "bar" as const, // Type assertion to literal type
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian', 'Other'],
            datasets: [
              {
                name: 'Population %',
                data: [13.4, 60.1, 18.5, 5.9, 2.1]
              },
              {
                name: 'Traffic Stops %',
                data: [28.3, 42.7, 22.3, 4.6, 2.1]
              }
            ]
          }
        },
        {
          id: 'search-rates',
          title: 'Search Rates by Race',
          description: 'Percentage of searches conducted during traffic stops by race',
          type: "bar" as const,
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian', 'Other'],
            datasets: [
              {
                name: 'Search Rate %',
                data: [8.2, 3.7, 5.9, 2.1, 1.5]
              }
            ]
          }
        },
        {
          id: 'vehicle-stops',
          title: 'Vehicle Stops by Race',
          description: 'Number of vehicle stops per 1,000 residents by race',
          type: "line" as const,
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian', 'Other'],
            datasets: [
              {
                name: 'Stops per 1,000',
                data: [120, 85, 95, 60, 70]
              }
            ]
          }
        }
      ],
      sources: [
        'Bureau of Justice Statistics, 2022',
        'Stanford Open Policing Project'
      ]
    },
    'use-of-force': {
      title: 'Use of Force',
      description: 'Analysis of racial disparities in police use of force incidents',
      charts: [
        {
          id: 'use-of-force-race',
          title: 'Use of Force Incidents by Race',
          description: 'Rate of police use of force incidents per 10,000 population',
          type: "bar" as const, // Type assertion to literal type
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian', 'Other'],
            datasets: [
              {
                name: 'Rate per 10,000',
                data: [46.3, 20.6, 31.2, 13.4, 22.5]
              }
            ]
          }
        },
        {
          id: 'use-of-force-type',
          title: 'Types of Force Used by Race',
          description: 'Percentage breakdown of different types of force used by race',
          type: "pie" as const,
          data: {
            labels: ['Physical', 'Taser', 'Chemical', 'Firearm'],
            datasets: [
              {
                name: 'Black %',
                data: [42, 28, 15, 15]
              },
              {
                name: 'White %',
                data: [35, 30, 20, 15]
              },
              {
                name: 'Hispanic %',
                data: [38, 29, 18, 15]
              }
            ]
          }
        },
        {
          id: 'use-of-force-outcome',
          title: 'Outcomes of Use of Force Incidents by Race',
          description: 'Percentage of incidents resulting in injury, hospitalization, etc.',
          type: "line" as const,
          data: {
            labels: ['Injury', 'Hospitalization', 'Fatality', 'No Injury'],
            datasets: [
              {
                name: 'Black %',
                data: [30, 12, 3, 55]
              },
              {
                name: 'White %',
                data: [25, 10, 2, 63]
              },
              {
                name: 'Hispanic %',
                data: [28, 11, 2.5, 58.5]
              }
            ]
          }
        }
      ],
      sources: [
        'FBI National Use-of-Force Data Collection, 2023',
        'Department of Justice Civil Rights Division'
      ]
    },
    incarceration: {
      title: 'Incarceration',
      description: 'Statistics on racial disparities in incarceration rates and sentencing',
      charts: [
        {
          id: 'incarceration-rates',
          title: 'Incarceration Rates by Race',
          description: 'Number of incarcerated individuals per 100,000 population by race',
          type: "bar" as const, // Type assertion to literal type
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian', 'Native American'],
            datasets: [
              {
                name: 'Rate per 100,000',
                data: [1501, 268, 797, 96, 895]
              }
            ]
          }
        },
        {
          id: 'incarceration-offense-type',
          title: 'Imprisonment by Offense Type',
          description: 'Percentage of incarcerated individuals by offense and race',
          type: "line" as const, // Type assertion to literal type
          data: {
            labels: ['Violent', 'Property', 'Drug', 'Public Order', 'Other'],
            datasets: [
              {
                name: 'Black %',
                data: [38.2, 30.5, 25.7, 38.9, 29.6]
              },
              {
                name: 'White %',
                data: [31.3, 41.2, 45.6, 38.2, 42.1]
              },
              {
                name: 'Hispanic %',
                data: [24.5, 21.3, 24.8, 18.9, 21.4]
              }
            ]
          }
        },
        {
          id: 'recidivism-rates',
          title: 'Recidivism Rates by Race',
          description: 'Percentage of released prisoners rearrested within 3 years',
          type: "bar" as const,
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian', 'Native American'],
            datasets: [
              {
                name: 'Recidivism Rate %',
                data: [68, 59, 64, 42, 72]
              }
            ]
          }
        }
      ],
      sources: [
        'Bureau of Justice Statistics, 2023',
        'The Sentencing Project',
        'Prison Policy Initiative'
      ]
    },
    sentencing: {
      title: 'Sentencing Disparities',
      description: 'Analysis of racial disparities in criminal sentencing',
      charts: [
        {
          id: 'sentence-length',
          title: 'Average Sentence Length by Race',
          description: 'Average sentence length in months for similar crimes by race',
          type: "bar" as const, // Type assertion to literal type
          data: {
            labels: ['Drug Offenses', 'Property Crimes', 'Violent Crimes', 'Weapons Charges'],
            datasets: [
              {
                name: 'Black',
                data: [105, 83, 178, 98]
              },
              {
                name: 'White',
                data: [78, 62, 153, 75]
              },
              {
                name: 'Hispanic',
                data: [92, 76, 165, 85]
              }
            ]
          }
        },
        {
          id: 'arrest-rates',
          title: 'Arrest Rates by Race',
          description: 'Arrests per 1,000 population by race for similar offenses',
          type: "bar" as const, // Type assertion to literal type
          data: {
            labels: ['Drug Possession', 'Disorderly Conduct', 'Marijuana Possession', 'Loitering'],
            datasets: [
              {
                name: 'Black',
                data: [18.5, 9.8, 12.5, 7.2]
              },
              {
                name: 'White',
                data: [5.2, 3.7, 4.1, 2.3]
              },
              {
                name: 'Hispanic',
                data: [8.1, 5.4, 6.9, 3.8]
              }
            ]
          }
        },
        {
          id: 'conviction-rates',
          title: 'Conviction Rates by Race',
          description: 'Conviction rates for different types of crimes by race',
          type: "line" as const,
          data: {
            labels: ['Drug Offenses', 'Property Crimes', 'Violent Crimes', 'Weapons Charges'],
            datasets: [
              {
                name: 'Black %',
                data: [75, 68, 82, 79]
              },
              {
                name: 'White %',
                data: [62, 55, 70, 65]
              },
              {
                name: 'Hispanic %',
                data: [68, 61, 75, 72]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Sentencing Commission, 2023',
        'Bureau of Justice Statistics',
        'Vera Institute of Justice'
      ]
    }
  };
};
