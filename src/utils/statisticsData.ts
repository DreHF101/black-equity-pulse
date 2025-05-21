
// Mock data generator function
export const getMockDataForCategory = (category: string) => {
  const mockData: any = {
    education: {
      overview: {
        title: "Education Statistics Overview",
        description: "Key educational metrics for the Black community",
        charts: [
          {
            id: "graduation-rates",
            title: "High School Graduation Rates",
            description: "Percentage of students completing high school by race (2018-2022)",
            type: "bar",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022"],
              datasets: [
                {
                  name: "Black",
                  data: [79.0, 80.0, 80.4, 80.8, 81.2]
                },
                {
                  name: "White",
                  data: [89.1, 89.4, 89.9, 90.1, 90.5]
                }
              ]
            }
          },
          {
            id: "college-enrollment",
            title: "College Enrollment",
            description: "Percentage of high school graduates enrolling in college by race",
            type: "line",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022"],
              datasets: [
                {
                  name: "Black",
                  data: [37.1, 36.7, 32.1, 35.8, 36.2]
                },
                {
                  name: "White",
                  data: [41.3, 42.1, 38.4, 40.2, 40.5]
                }
              ]
            }
          }
        ]
      },
      attainment: {
        title: "Educational Attainment",
        description: "Degree completion rates and educational achievement",
        charts: [
          {
            id: "degree-attainment",
            title: "Degree Attainment by Race",
            description: "Percentage of adults 25 and older with various degrees (2022)",
            type: "bar",
            data: {
              labels: ["High School", "Associate's", "Bachelor's", "Master's", "Professional", "Doctorate"],
              datasets: [
                {
                  name: "Black",
                  data: [87.2, 10.5, 23.0, 9.5, 1.2, 1.0]
                },
                {
                  name: "White",
                  data: [92.9, 11.2, 37.3, 14.8, 2.1, 2.0]
                }
              ]
            }
          }
        ]
      },
      funding: {
        title: "Education Funding",
        description: "School funding distribution and disparities",
        charts: [
          {
            id: "school-funding",
            title: "Per-Pupil Spending",
            description: "Average per-student spending in predominantly Black vs. White school districts (2022)",
            type: "bar",
            data: {
              labels: ["Urban", "Suburban", "Rural"],
              datasets: [
                {
                  name: "Predominantly Black Districts",
                  data: [13245, 14120, 11980]
                },
                {
                  name: "Predominantly White Districts",
                  data: [14890, 16240, 13560]
                }
              ]
            }
          }
        ]
      }
    },
    employment: {
      overview: {
        title: "Employment Statistics Overview",
        description: "Key employment metrics for the Black community",
        charts: [
          {
            id: "unemployment-rates",
            title: "Unemployment Rates",
            description: "Unemployment rates by race (2018-2023)",
            type: "line",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022", "2023"],
              datasets: [
                {
                  name: "Black",
                  data: [6.5, 6.1, 11.4, 9.2, 6.3, 5.6]
                },
                {
                  name: "White",
                  data: [3.5, 3.3, 7.3, 5.1, 3.2, 3.0]
                }
              ]
            }
          }
        ]
      },
      wages: {
        title: "Wage Disparities",
        description: "Wage gaps and income differences by race",
        charts: [
          {
            id: "wage-gap",
            title: "Median Weekly Earnings",
            description: "Median weekly earnings by race and gender (2023)",
            type: "bar",
            data: {
              labels: ["White Men", "White Women", "Black Men", "Black Women"],
              datasets: [
                {
                  name: "Weekly Earnings ($)",
                  data: [1176, 943, 907, 840]
                }
              ]
            }
          }
        ]
      }
    },
    housing: {
      overview: {
        title: "Housing Statistics Overview",
        description: "Key housing metrics for the Black community",
        charts: [
          {
            id: "homeownership",
            title: "Homeownership Rates",
            description: "Percentage of households that own their homes by race",
            type: "line",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022", "2023"],
              datasets: [
                {
                  name: "Black",
                  data: [41.1, 42.1, 44.1, 44.6, 43.5, 44.8]
                },
                {
                  name: "White",
                  data: [73.0, 73.2, 74.5, 74.0, 74.1, 73.8]
                }
              ]
            }
          }
        ]
      },
      values: {
        title: "Home Values",
        description: "Median home values and property valuation disparities",
        charts: [
          {
            id: "home-values",
            title: "Median Home Values",
            description: "Median home values by neighborhood racial composition",
            type: "bar",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022", "2023"],
              datasets: [
                {
                  name: "Predominantly Black Neighborhoods",
                  data: [155300, 162400, 183600, 219800, 257500, 248600]
                },
                {
                  name: "Predominantly White Neighborhoods",
                  data: [283400, 298700, 335900, 402600, 458400, 443500]
                }
              ]
            }
          }
        ]
      }
    },
    justice: {
      overview: {
        title: "Criminal Justice Statistics Overview",
        description: "Key criminal justice metrics affecting the Black community",
        charts: [
          {
            id: "incarceration",
            title: "Incarceration Rates",
            description: "Incarceration rates per 100,000 people by race",
            type: "bar",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022"],
              datasets: [
                {
                  name: "Black",
                  data: [1501, 1446, 1240, 1186, 1114]
                },
                {
                  name: "White",
                  data: [268, 263, 225, 214, 201]
                }
              ]
            }
          }
        ]
      },
      policing: {
        title: "Policing Disparities",
        description: "Police interactions and enforcement disparities by race",
        charts: [
          {
            id: "police-stops",
            title: "Traffic Stops",
            description: "Percentage of drivers stopped by police by race (2022)",
            type: "pie",
            data: {
              labels: ["Black Drivers", "White Drivers"],
              datasets: [
                {
                  data: [9.8, 6.2]
                }
              ]
            }
          }
        ]
      }
    },
    income: {
      overview: {
        title: "Income Statistics Overview",
        description: "Key income and wealth metrics for the Black community",
        charts: [
          {
            id: "median-income",
            title: "Median Household Income",
            description: "Annual median household income by race",
            type: "bar",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022"],
              datasets: [
                {
                  name: "Black",
                  data: [41511, 43862, 45870, 48297, 52860]
                },
                {
                  name: "White (non-Hispanic)",
                  data: [70642, 76057, 74912, 77999, 81060]
                }
              ]
            }
          }
        ]
      },
      wealth: {
        title: "Wealth Disparities",
        description: "Wealth accumulation and net worth by race",
        charts: [
          {
            id: "net-worth",
            title: "Median Net Worth",
            description: "Median household net worth by race",
            type: "bar",
            data: {
              labels: ["2019", "2022"],
              datasets: [
                {
                  name: "Black",
                  data: [24100, 40300]
                },
                {
                  name: "White",
                  data: [188200, 285000]
                }
              ]
            }
          }
        ]
      }
    },
    health: {
      overview: {
        title: "Health Statistics Overview",
        description: "Key health metrics for the Black community",
        charts: [
          {
            id: "insurance-coverage",
            title: "Health Insurance Coverage",
            description: "Percentage with health insurance by race",
            type: "line",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022"],
              datasets: [
                {
                  name: "Black",
                  data: [90.3, 89.8, 91.2, 91.8, 92.1]
                },
                {
                  name: "White",
                  data: [94.6, 94.3, 94.8, 95.1, 95.3]
                }
              ]
            }
          }
        ]
      },
      outcomes: {
        title: "Health Outcomes",
        description: "Key health outcomes and disparities by race",
        charts: [
          {
            id: "life-expectancy",
            title: "Life Expectancy",
            description: "Life expectancy at birth by race",
            type: "line",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022"],
              datasets: [
                {
                  name: "Black",
                  data: [74.7, 74.9, 71.5, 71.8, 72.4]
                },
                {
                  name: "White",
                  data: [78.6, 78.8, 77.4, 76.4, 77.5]
                }
              ]
            }
          }
        ]
      }
    }
  };

  return mockData[category] || mockData.education;
};
