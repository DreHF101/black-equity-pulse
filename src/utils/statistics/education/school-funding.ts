
import { generateStatId } from '../utils';

export const getSchoolFundingData = () => {
  return {
    title: 'School Funding',
    description: 'Analysis of school funding disparities across districts',
    charts: [
      {
        id: generateStatId('education'),
        title: 'School Funding by District Demographics (2023)',
        description: 'Average per-pupil spending based on district racial composition',
        type: 'bar',
        data: {
          labels: ['Majority White', 'Majority Black', 'Majority Hispanic', 'Mixed'],
          datasets: [
            {
              name: 'Average Annual Per-Pupil Funding ($)',
              data: [14250, 11340, 10980, 12650]
            }
          ]
        }
      },
      {
        id: generateStatId('education'),
        title: 'Funding Gap Trends (2015-2023)',
        description: 'Evolution of the funding gap between majority-white and majority-black school districts',
        type: 'line',
        data: {
          labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023'],
          datasets: [
            {
              name: 'Funding Gap ($)',
              data: [3450, 3320, 3280, 3200, 3150, 3050, 2980, 2950, 2910]
            }
          ]
        }
      }
    ],
    sources: [
      'Education Trust, Funding Gaps Report (2023)',
      'Urban Institute, School Funding Analysis (2023)',
      'Federal Education Budget Project (2023)'
    ]
  };
};
