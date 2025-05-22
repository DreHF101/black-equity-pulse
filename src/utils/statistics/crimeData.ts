
import { generateStatId } from './utils';

export const getMockCrimeData = () => {
  return {
    'policing-disparities': {
      title: 'Policing Disparities',
      description: 'Analysis of racial disparities in police interactions',
      charts: [
        {
          id: generateStatId('crime'),
          title: 'Traffic Stop Rates by Race (2023)',
          description: 'Likelihood of being stopped by police while driving',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Stops per 1,000 drivers',
                data: [86, 192, 115, 63]
              }
            ]
          }
        },
        {
          id: generateStatId('crime'),
          title: 'Search Rates During Traffic Stops (2023)',
          description: 'Percentage of traffic stops resulting in vehicle or personal search',
          type: 'bar',
          data: {
            labels: ['White drivers', 'Black drivers', 'Hispanic drivers', 'Asian drivers'],
            datasets: [
              {
                name: 'Search Rate (%)',
                data: [3.7, 9.8, 7.6, 2.1]
              },
              {
                name: 'Contraband Found (%)',
                data: [32.5, 27.3, 28.1, 24.6]
              }
            ]
          }
        }
      ],
      sources: [
        'Stanford Open Policing Project (2023)',
        'Bureau of Justice Statistics, Contacts Between Police and Public (2023)',
        'Center for Policing Equity, Justice Database (2023)'
      ]
    },
    'use-of-force': {
      title: 'Use of Force Incidents',
      description: 'Analysis of police use of force across different demographics',
      charts: [
        {
          id: generateStatId('crime'),
          title: 'Fatal Police Shootings by Race (2023)',
          description: 'Rate of fatal police shootings per million population',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian', 'Native American'],
            datasets: [
              {
                name: 'Rate per million',
                data: [13, 34, 26, 5, 30]
              }
            ]
          }
        },
        {
          id: generateStatId('crime'),
          title: 'Use of Force by Race (2023)',
          description: 'Non-fatal use of force incidents per 10,000 police encounters',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Other'],
            datasets: [
              {
                name: 'Incidents per 10,000 encounters',
                data: [46, 112, 83, 37]
              }
            ]
          }
        }
      ],
      sources: [
        'Washington Post, Fatal Force Database (2023)',
        'Police Violence Tracking Database (2023)',
        'National Institute of Justice, Use of Force Studies (2023)'
      ]
    },
    'incarceration': {
      title: 'Incarceration Rates',
      description: 'Analysis of prison and jail populations across different demographics',
      charts: [
        {
          id: generateStatId('crime'),
          title: 'Incarceration Rates by Race (2023)',
          description: 'Imprisonment rate per 100,000 population',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian', 'Native American'],
            datasets: [
              {
                name: 'Rate per 100,000',
                data: [263, 1352, 614, 169, 895]
              }
            ]
          }
        },
        {
          id: generateStatId('crime'),
          title: 'Incarceration Trends (2015-2023)',
          description: 'Incarceration rates over time by race',
          type: 'line',
          data: {
            labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023'],
            datasets: [
              {
                name: 'White',
                data: [275, 272, 270, 268, 266, 264, 264, 263, 263]
              },
              {
                name: 'Black',
                data: [1478, 1455, 1432, 1401, 1380, 1365, 1360, 1355, 1352]
              }
            ]
          }
        }
      ],
      sources: [
        'Bureau of Justice Statistics, Prisoners in America (2023)',
        'The Sentencing Project, Trends in U.S. Corrections (2023)',
        'Prison Policy Initiative, Mass Incarceration Report (2023)'
      ]
    },
    'sentencing': {
      title: 'Sentencing Disparities',
      description: 'Analysis of criminal sentencing outcomes across different demographics',
      charts: [
        {
          id: generateStatId('crime'),
          title: 'Average Sentences for Similar Crimes (2023)',
          description: 'Average prison sentence length in months by race for similar offenses',
          type: 'bar',
          data: {
            labels: ['Drug Possession', 'Drug Distribution', 'Burglary', 'Robbery', 'Assault'],
            datasets: [
              {
                name: 'White Defendants',
                data: [14, 48, 22, 65, 37]
              },
              {
                name: 'Black Defendants',
                data: [19, 76, 30, 83, 48]
              }
            ]
          }
        },
        {
          id: generateStatId('crime'),
          title: 'Federal Sentencing Disparities (2023)',
          description: 'Average federal sentence length by race',
          type: 'pie',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Other'],
            datasets: [
              {
                name: 'Average Months',
                data: [65, 97, 82, 68]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Sentencing Commission, Demographic Differences in Sentencing (2023)',
        'Vera Institute of Justice, Incarceration Trends (2023)',
        'Bureau of Justice Statistics, Federal Justice Statistics (2023)'
      ]
    }
  };
};
