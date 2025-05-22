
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
        ],
        sources: [
          "U.S. Department of Education, National Center for Education Statistics (2023)",
          "U.S. Census Bureau, Current Population Survey (2022)"
        ]
      },
      graduation: {
        title: "Graduation Rates",
        description: "High school and college completion rates by race",
        charts: [
          {
            id: "high-school-completion",
            title: "High School Completion Rate by Race and Income",
            description: "High school completion percentages across income quartiles (2022)",
            type: "bar",
            data: {
              labels: ["Lowest Quartile", "Second Quartile", "Third Quartile", "Highest Quartile"],
              datasets: [
                {
                  name: "Black",
                  data: [72.8, 78.1, 85.4, 92.7]
                },
                {
                  name: "White",
                  data: [83.5, 88.9, 93.2, 96.8]
                }
              ]
            }
          },
          {
            id: "geographic-graduation",
            title: "Graduation Rates by Geographic Area",
            description: "High school graduation rates across geographic locations (2022)",
            type: "bar",
            data: {
              labels: ["Urban", "Suburban", "Rural"],
              datasets: [
                {
                  name: "Black",
                  data: [76.3, 82.8, 80.5]
                },
                {
                  name: "White",
                  data: [87.2, 92.1, 91.3]
                }
              ]
            }
          }
        ],
        sources: [
          "U.S. Department of Education, National Center for Education Statistics (2023)",
          "Urban Institute, Education Data Portal (2022)"
        ]
      },
      college: {
        title: "College Enrollment",
        description: "College enrollment patterns and trends",
        charts: [
          {
            id: "enrollment-gender",
            title: "College Enrollment by Race and Gender",
            description: "Percentage of 18-24 year-olds enrolled in college (2022)",
            type: "bar",
            data: {
              labels: ["Men", "Women"],
              datasets: [
                {
                  name: "Black",
                  data: [31.7, 40.5]
                },
                {
                  name: "White",
                  data: [38.9, 44.1]
                }
              ]
            }
          },
          {
            id: "stem-enrollment",
            title: "STEM Field Enrollment",
            description: "Percentage of undergraduates in STEM majors by race (2018-2022)",
            type: "line",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022"],
              datasets: [
                {
                  name: "Black",
                  data: [12.5, 13.1, 13.9, 14.5, 15.3]
                },
                {
                  name: "White",
                  data: [19.8, 20.3, 21.1, 21.5, 22.0]
                }
              ]
            }
          }
        ],
        sources: [
          "National Center for Education Statistics, Digest of Education Statistics (2023)",
          "National Science Foundation, Science and Engineering Indicators (2022)"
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
          },
          {
            id: "completion-time",
            title: "Median Time to Degree Completion",
            description: "Years to complete bachelor's degree by race (full-time students)",
            type: "bar",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022"],
              datasets: [
                {
                  name: "Black",
                  data: [5.8, 5.7, 5.9, 5.6, 5.5]
                },
                {
                  name: "White",
                  data: [4.9, 4.7, 5.0, 4.8, 4.7]
                }
              ]
            }
          }
        ],
        sources: [
          "U.S. Census Bureau, Educational Attainment in the United States (2023)",
          "National Student Clearinghouse Research Center (2022)"
        ]
      },
      achievement: {
        title: "Achievement Gap",
        description: "Educational performance disparities by race",
        charts: [
          {
            id: "test-scores",
            title: "National Assessment Scores",
            description: "Average NAEP scores for 12th graders by subject and race (2022)",
            type: "bar",
            data: {
              labels: ["Reading", "Mathematics", "Science"],
              datasets: [
                {
                  name: "Black",
                  data: [266, 256, 258]
                },
                {
                  name: "White",
                  data: [295, 289, 293]
                }
              ]
            }
          },
          {
            id: "ap-exams",
            title: "AP Exam Participation and Scores",
            description: "AP exam participation rate and average scores (2022)",
            type: "bar",
            data: {
              labels: ["Participation Rate (%)", "Average Score (1-5)"],
              datasets: [
                {
                  name: "Black",
                  data: [9.2, 2.1]
                },
                {
                  name: "White",
                  data: [18.5, 3.2]
                }
              ]
            }
          }
        ],
        sources: [
          "National Center for Education Statistics, NAEP Report (2023)",
          "College Board, AP Program Results (2022)"
        ]
      },
      funding: {
        title: "School Funding",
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
          },
          {
            id: "funding-sources",
            title: "School Funding Sources",
            description: "Breakdown of funding sources in districts by racial composition (2022)",
            type: "bar",
            data: {
              labels: ["Local", "State", "Federal"],
              datasets: [
                {
                  name: "Predominantly Black Districts",
                  data: [37, 52, 11]
                },
                {
                  name: "Predominantly White Districts",
                  data: [51, 43, 6]
                }
              ]
            }
          }
        ],
        sources: [
          "U.S. Census Bureau, Annual Survey of School System Finances (2022)",
          "Urban Institute, School Funding Analysis (2023)",
          "Education Trust, Funding Gaps Report (2022)"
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
          },
          {
            id: "labor-participation",
            title: "Labor Force Participation",
            description: "Labor force participation rates by race (2018-2023)",
            type: "line",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022", "2023"],
              datasets: [
                {
                  name: "Black",
                  data: [62.3, 62.5, 60.2, 61.6, 62.2, 62.7]
                },
                {
                  name: "White",
                  data: [63.2, 63.5, 61.5, 61.7, 62.1, 62.5]
                }
              ]
            }
          }
        ],
        sources: [
          "Bureau of Labor Statistics, Current Population Survey (2023)",
          "Economic Policy Institute, State of Working America Data Library (2023)"
        ]
      },
      unemployment: {
        title: "Unemployment Rates",
        description: "Detailed unemployment statistics and trends",
        charts: [
          {
            id: "unemployment-education",
            title: "Unemployment by Educational Attainment",
            description: "Unemployment rates by educational attainment and race (2023)",
            type: "bar",
            data: {
              labels: ["Less than HS", "High School", "Some College", "Bachelor's", "Advanced Degree"],
              datasets: [
                {
                  name: "Black",
                  data: [12.3, 7.8, 5.9, 3.8, 2.7]
                },
                {
                  name: "White",
                  data: [7.1, 4.5, 3.6, 2.2, 1.7]
                }
              ]
            }
          },
          {
            id: "long-term-unemployment",
            title: "Long-term Unemployment",
            description: "Percentage unemployed for 27+ weeks by race (2018-2023)",
            type: "line",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022", "2023"],
              datasets: [
                {
                  name: "Black",
                  data: [23.7, 21.5, 39.8, 43.2, 31.5, 24.8]
                },
                {
                  name: "White",
                  data: [19.1, 17.2, 31.5, 38.7, 27.3, 19.5]
                }
              ]
            }
          }
        ],
        sources: [
          "Bureau of Labor Statistics, Current Population Survey (2023)",
          "Center for American Progress, Persistent Disparities Report (2023)"
        ]
      },
      wage_gaps: {
        title: "Wage Gaps",
        description: "Wage disparities and income inequalities",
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
          },
          {
            id: "wage-gap-education",
            title: "Wage Gap by Educational Attainment",
            description: "Median annual earnings ratio (Black/White) by education level (2023)",
            type: "bar",
            data: {
              labels: ["High School", "Associate's", "Bachelor's", "Master's", "Professional", "Doctoral"],
              datasets: [
                {
                  name: "Earnings Ratio (Black/White)",
                  data: [0.78, 0.83, 0.75, 0.73, 0.69, 0.76]
                }
              ]
            }
          }
        ],
        sources: [
          "Bureau of Labor Statistics, Current Population Survey (2023)",
          "Economic Policy Institute, State of Working America Data Library (2023)"
        ]
      },
      occupation: {
        title: "Occupational Distribution",
        description: "Distribution of Black workers across occupations",
        charts: [
          {
            id: "occupation-distribution",
            title: "Occupational Distribution by Race",
            description: "Percentage distribution across major occupational categories (2023)",
            type: "bar",
            data: {
              labels: ["Management", "Professional", "Service", "Sales", "Office Admin", "Production", "Transportation"],
              datasets: [
                {
                  name: "Black",
                  data: [8.7, 19.8, 23.8, 10.2, 12.5, 10.9, 14.1]
                },
                {
                  name: "White",
                  data: [14.2, 25.6, 15.3, 11.8, 12.3, 11.1, 9.7]
                }
              ]
            }
          },
          {
            id: "executive-representation",
            title: "Executive Position Representation",
            description: "Percentage of executive positions by race (Fortune 500 companies, 2023)",
            type: "pie",
            data: {
              labels: ["White", "Black", "Hispanic", "Asian", "Other"],
              datasets: [
                {
                  data: [83.4, 3.2, 4.3, 7.8, 1.3]
                }
              ]
            }
          }
        ],
        sources: [
          "Bureau of Labor Statistics, Labor Force Statistics (2023)",
          "Equal Employment Opportunity Commission (2023)",
          "McKinsey & Company, Diversity in the Workplace Report (2023)"
        ]
      },
      discrimination: {
        title: "Workplace Discrimination",
        description: "Indicators and consequences of workplace discrimination",
        charts: [
          {
            id: "hiring-callbacks",
            title: "Callback Rates for Job Applications",
            description: "Callback rates for identical resumes with race-associated names (2022 study)",
            type: "bar",
            data: {
              labels: ["Entry Level", "Mid Level", "Senior Level"],
              datasets: [
                {
                  name: "White-sounding Names",
                  data: [36.2, 30.5, 25.8]
                },
                {
                  name: "Black-sounding Names",
                  data: [24.5, 20.8, 17.3]
                }
              ]
            }
          },
          {
            id: "reported-discrimination",
            title: "Self-Reported Workplace Discrimination",
            description: "Percentage reporting discrimination in the workplace in previous 12 months (2023)",
            type: "bar",
            data: {
              labels: ["Hiring", "Promotion", "Compensation", "Performance Review", "Everyday Treatment"],
              datasets: [
                {
                  name: "Black",
                  data: [26.3, 30.2, 32.5, 28.4, 41.7]
                },
                {
                  name: "White",
                  data: [9.5, 11.2, 12.8, 10.7, 14.3]
                }
              ]
            }
          }
        ],
        sources: [
          "National Bureau of Economic Research (2022)",
          "Pew Research Center, Race in the Workplace Survey (2023)",
          "Equal Employment Opportunity Commission, Annual Report (2023)"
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
          },
          {
            id: "housing-cost-burden",
            title: "Housing Cost Burden",
            description: "Percentage spending >30% of income on housing by race (2023)",
            type: "bar",
            data: {
              labels: ["Owners", "Renters"],
              datasets: [
                {
                  name: "Black",
                  data: [30.5, 54.9]
                },
                {
                  name: "White",
                  data: [20.3, 40.6]
                }
              ]
            }
          }
        ],
        sources: [
          "U.S. Census Bureau, Housing Vacancies and Homeownership Survey (2023)",
          "Joint Center for Housing Studies of Harvard University (2023)"
        ]
      },
      ownership: {
        title: "Homeownership",
        description: "Detailed metrics on housing ownership patterns",
        charts: [
          {
            id: "age-homeownership",
            title: "Homeownership Rates by Age",
            description: "Percentage of homeowners by age group and race (2023)",
            type: "bar",
            data: {
              labels: ["Under 35", "35-44", "45-54", "55-64", "65+"],
              datasets: [
                {
                  name: "Black",
                  data: [17.3, 32.9, 45.6, 55.1, 65.2]
                },
                {
                  name: "White",
                  data: [39.1, 64.7, 75.3, 80.2, 82.1]
                }
              ]
            }
          },
          {
            id: "first-time-buyers",
            title: "First-time Homebuyers",
            description: "Percentage of first-time homebuyers by race (2018-2023)",
            type: "line",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022", "2023"],
              datasets: [
                {
                  name: "Black",
                  data: [9.2, 9.5, 8.8, 8.5, 7.9, 8.3]
                },
                {
                  name: "White",
                  data: [64.5, 63.8, 64.1, 65.2, 65.7, 64.9]
                }
              ]
            }
          }
        ],
        sources: [
          "U.S. Census Bureau, American Community Survey (2023)",
          "National Association of Realtors, Profile of Home Buyers and Sellers (2023)",
          "Urban Institute, Housing Finance Policy Center (2023)"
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
          },
          {
            id: "appraisal-gaps",
            title: "Home Appraisal Gaps",
            description: "Average appraisal values relative to contract price (2023)",
            type: "bar",
            data: {
              labels: ["Predominantly Black Areas", "Racially Mixed Areas", "Predominantly White Areas"],
              datasets: [
                {
                  name: "Appraisal-to-Contract Ratio",
                  data: [0.93, 0.97, 1.02]
                }
              ]
            }
          }
        ],
        sources: [
          "Federal Housing Finance Agency, House Price Index (2023)",
          "Redfin Research (2023)",
          "Freddie Mac, Research on Appraisal Gaps (2023)"
        ]
      },
      segregation: {
        title: "Residential Segregation",
        description: "Patterns and metrics of residential segregation",
        charts: [
          {
            id: "segregation-index",
            title: "Residential Segregation Index",
            description: "Dissimilarity index in major metropolitan areas (2023)",
            type: "bar",
            data: {
              labels: ["New York", "Chicago", "Los Angeles", "Houston", "Atlanta", "Detroit", "Philadelphia"],
              datasets: [
                {
                  name: "Black-White Segregation Index",
                  data: [65.7, 72.3, 60.1, 56.8, 58.9, 75.2, 67.4]
                }
              ]
            }
          },
          {
            id: "neighborhood-diversity",
            title: "Neighborhood Racial Diversity Trends",
            description: "Percentage of Black residents living in majority-Black neighborhoods",
            type: "line",
            data: {
              labels: ["1980", "1990", "2000", "2010", "2020", "2023"],
              datasets: [
                {
                  name: "Percentage",
                  data: [57.6, 52.3, 47.2, 42.8, 38.9, 36.7]
                }
              ]
            }
          }
        ],
        sources: [
          "U.S. Census Bureau, American Community Survey (2023)",
          "Brown University, Diversity and Disparities Project (2023)",
          "Metropolitan Planning Council (2022)"
        ]
      },
      discrimination: {
        title: "Housing Discrimination",
        description: "Evidence and patterns of housing discrimination",
        charts: [
          {
            id: "loan-denial-rates",
            title: "Mortgage Application Denial Rates",
            description: "Percentage of conventional mortgage applications denied by race (2022)",
            type: "bar",
            data: {
              labels: ["Overall", "Low Income", "Middle Income", "High Income"],
              datasets: [
                {
                  name: "Black",
                  data: [18.1, 27.3, 16.8, 10.4]
                },
                {
                  name: "White",
                  data: [7.5, 14.2, 7.3, 4.6]
                }
              ]
            }
          },
          {
            id: "reported-discrimination",
            title: "Self-Reported Housing Discrimination",
            description: "Percentage reporting discrimination in housing search (2023)",
            type: "pie",
            data: {
              labels: ["Shown fewer units", "Quoted higher prices", "Denied viewing", "Steered to different areas", "Other forms"],
              datasets: [
                {
                  data: [42.5, 25.3, 19.8, 28.4, 14.0]
                }
              ]
            }
          }
        ],
        sources: [
          "Consumer Financial Protection Bureau, Home Mortgage Disclosure Act Data (2022)",
          "Urban Institute, Housing Discrimination Study (2023)",
          "National Fair Housing Alliance, Annual Report (2023)"
        ]
      },
      affordability: {
        title: "Housing Affordability",
        description: "Metrics related to housing affordability challenges",
        charts: [
          {
            id: "rent-burden",
            title: "Severe Rent Burden",
            description: "Percentage spending >50% of income on rent by race (2023)",
            type: "bar",
            data: {
              labels: ["Overall", "Low Income", "Middle Income", "High Income"],
              datasets: [
                {
                  name: "Black",
                  data: [27.8, 56.2, 14.7, 3.8]
                },
                {
                  name: "White",
                  data: [20.3, 48.5, 10.2, 2.1]
                }
              ]
            }
          },
          {
            id: "income-housing-ratio",
            title: "Income to Housing Cost Ratio",
            description: "Median home price to median income ratio by race (2018-2023)",
            type: "line",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022", "2023"],
              datasets: [
                {
                  name: "Black",
                  data: [5.2, 5.4, 5.8, 6.7, 7.2, 6.9]
                },
                {
                  name: "White",
                  data: [3.8, 3.9, 4.2, 4.8, 5.3, 5.0]
                }
              ]
            }
          }
        ],
        sources: [
          "Joint Center for Housing Studies of Harvard University (2023)",
          "National Low Income Housing Coalition (2023)",
          "U.S. Department of Housing and Urban Development (2023)"
        ]
      }
    },
    crime: {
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
          },
          {
            id: "arrest-rates",
            title: "Arrest Rate Disparities",
            description: "Arrest rates per 1,000 people by race (2022)",
            type: "bar",
            data: {
              labels: ["All Offenses", "Drug Offenses", "Property Crime", "Violent Crime"],
              datasets: [
                {
                  name: "Black",
                  data: [67.8, 15.3, 19.7, 9.8]
                },
                {
                  name: "White",
                  data: [28.5, 6.2, 9.5, 3.2]
                }
              ]
            }
          }
        ],
        sources: [
          "Bureau of Justice Statistics (2023)",
          "Federal Bureau of Investigation, Crime Data Explorer (2022)"
        ]
      },
      arrests: {
        title: "Arrest Rates",
        description: "Arrest statistics and disparities by race",
        charts: [
          {
            id: "arrest-offense",
            title: "Arrests by Offense Type",
            description: "Percentage of arrests by offense type and race (2022)",
            type: "bar",
            data: {
              labels: ["Drug Possession", "Drug Sales", "Theft", "Assault", "Public Order", "DUI"],
              datasets: [
                {
                  name: "Black (% of all Black arrests)",
                  data: [15.7, 5.3, 13.5, 11.2, 20.3, 7.8]
                },
                {
                  name: "White (% of all White arrests)",
                  data: [12.3, 3.5, 14.2, 9.7, 17.9, 14.5]
                }
              ]
            }
          },
          {
            id: "juvenile-arrest",
            title: "Juvenile Arrest Rates",
            description: "Juvenile arrests per 1,000 youth by race (2018-2022)",
            type: "line",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022"],
              datasets: [
                {
                  name: "Black",
                  data: [42.5, 39.2, 28.7, 27.3, 29.8]
                },
                {
                  name: "White",
                  data: [15.8, 14.3, 10.5, 9.7, 10.3]
                }
              ]
            }
          }
        ],
        sources: [
          "Federal Bureau of Investigation, Crime Data Explorer (2022)",
          "Bureau of Justice Statistics, Arrests in the United States (2023)",
          "Office of Juvenile Justice and Delinquency Prevention (2023)"
        ]
      },
      incarceration: {
        title: "Incarceration Rates",
        description: "Prison and jail population statistics by race",
        charts: [
          {
            id: "prison-population",
            title: "State and Federal Prison Population",
            description: "Percentage of prison population by race (2022)",
            type: "pie",
            data: {
              labels: ["Black", "White", "Hispanic", "Other"],
              datasets: [
                {
                  data: [38.3, 34.5, 21.7, 5.5]
                }
              ]
            }
          },
          {
            id: "lifetime-likelihood",
            title: "Lifetime Likelihood of Imprisonment",
            description: "Likelihood of imprisonment for those born in 2001",
            type: "bar",
            data: {
              labels: ["Men", "Women"],
              datasets: [
                {
                  name: "Black",
                  data: [32.2, 1.7]
                },
                {
                  name: "White",
                  data: [5.9, 0.9]
                }
              ]
            }
          }
        ],
        sources: [
          "Bureau of Justice Statistics, Prisoners in 2022 (2023)",
          "The Sentencing Project (2023)",
          "National Research Council (2022)"
        ]
      },
      police_violence: {
        title: "Police Violence",
        description: "Statistics on police use of force and deadly encounters",
        charts: [
          {
            id: "fatal-encounters",
            title: "Fatal Police Encounters",
            description: "Rate of fatal police encounters per million population (2018-2022)",
            type: "line",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022"],
              datasets: [
                {
                  name: "Black",
                  data: [7.9, 7.6, 8.2, 7.8, 7.5]
                },
                {
                  name: "White",
                  data: [3.1, 3.3, 3.5, 3.2, 3.0]
                }
              ]
            }
          },
          {
            id: "use-of-force",
            title: "Non-fatal Use of Force",
            description: "Rate of reported police use of force incidents per 1,000 stops (2022)",
            type: "bar",
            data: {
              labels: ["Traffic Stops", "Street Stops", "Calls for Service"],
              datasets: [
                {
                  name: "Black",
                  data: [27.5, 42.3, 36.8]
                },
                {
                  name: "White",
                  data: [15.8, 23.4, 21.5]
                }
              ]
            }
          }
        ],
        sources: [
          "Washington Post, Fatal Force Database (2023)",
          "Bureau of Justice Statistics, Contacts Between Police and the Public (2022)",
          "Center for Policing Equity (2023)"
        ]
      },
      sentencing: {
        title: "Sentencing Disparities",
        description: "Disparities in criminal sentencing by race",
        charts: [
          {
            id: "sentence-length",
            title: "Average Federal Sentence Length",
            description: "Average sentence length in months by race and offense type (2022)",
            type: "bar",
            data: {
              labels: ["Drug Offenses", "Weapons Offenses", "Fraud", "Violent Crimes"],
              datasets: [
                {
                  name: "Black",
                  data: [74, 87, 28, 113]
                },
                {
                  name: "White",
                  data: [62, 69, 22, 89]
                }
              ]
            }
          },
          {
            id: "mandatory-minimum",
            title: "Mandatory Minimum Application",
            description: "Percentage of eligible cases with mandatory minimums applied (2022)",
            type: "bar",
            data: {
              labels: ["Drug Trafficking", "Firearms Offenses"],
              datasets: [
                {
                  name: "Black",
                  data: [73.2, 68.7]
                },
                {
                  name: "White",
                  data: [58.5, 52.3]
                }
              ]
            }
          }
        ],
        sources: [
          "United States Sentencing Commission (2023)",
          "Bureau of Justice Statistics, Federal Justice Statistics (2022)",
          "The Sentencing Project (2023)"
        ]
      },
      juvenile: {
        title: "Juvenile Justice",
        description: "Juvenile justice system disparities by race",
        charts: [
          {
            id: "juvenile-detention",
            title: "Juvenile Detention Rates",
            description: "Youth in detention per 100,000 population by race (2022)",
            type: "bar",
            data: {
              labels: ["Pre-Trial Detention", "Post-Adjudication Placement"],
              datasets: [
                {
                  name: "Black",
                  data: [178.3, 110.5]
                },
                {
                  name: "White",
                  data: [45.2, 32.1]
                }
              ]
            }
          },
          {
            id: "adult-transfer",
            title: "Transfer to Adult Court",
            description: "Percentage of juvenile cases transferred to adult court (2022)",
            type: "bar",
            data: {
              labels: ["Drug Offenses", "Property Offenses", "Person Offenses", "Public Order"],
              datasets: [
                {
                  name: "Black",
                  data: [3.2, 4.5, 8.7, 2.1]
                },
                {
                  name: "White",
                  data: [1.5, 2.2, 4.1, 1.0]
                }
              ]
            }
          }
        ],
        sources: [
          "Office of Juvenile Justice and Delinquency Prevention (2023)",
          "National Juvenile Justice Network (2022)",
          "Annie E. Casey Foundation, Kids Count Data Center (2023)"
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
          },
          {
            id: "poverty-rates",
            title: "Poverty Rates",
            description: "Percentage of individuals below the poverty line by race",
            type: "line",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022"],
              datasets: [
                {
                  name: "Black",
                  data: [20.8, 18.8, 19.5, 17.3, 17.1]
                },
                {
                  name: "White",
                  data: [8.1, 7.3, 8.2, 7.5, 7.2]
                }
              ]
            }
          }
        ],
        sources: [
          "U.S. Census Bureau, Current Population Survey Annual Social and Economic Supplements (2023)",
          "Economic Policy Institute, State of Working America Data Library (2023)"
        ]
      },
      household: {
        title: "Household Income",
        description: "Detailed household income statistics by race",
        charts: [
          {
            id: "income-distribution",
            title: "Household Income Distribution",
            description: "Percentage of households by income bracket and race (2022)",
            type: "bar",
            data: {
              labels: ["<$25K", "$25K-$50K", "$50K-$75K", "$75K-$100K", "$100K-$150K", "$150K+"],
              datasets: [
                {
                  name: "Black",
                  data: [23.5, 22.7, 18.3, 13.8, 12.9, 8.8]
                },
                {
                  name: "White",
                  data: [13.1, 17.3, 16.5, 15.2, 18.7, 19.2]
                }
              ]
            }
          },
          {
            id: "income-education",
            title: "Income by Educational Attainment",
            description: "Median income by education level and race (2022)",
            type: "bar",
            data: {
              labels: ["Less than HS", "High School", "Some College", "Associate's", "Bachelor's", "Graduate"],
              datasets: [
                {
                  name: "Black",
                  data: [25760, 35420, 40180, 45230, 65710, 82340]
                },
                {
                  name: "White",
                  data: [31580, 43650, 48720, 51890, 81340, 100250]
                }
              ]
            }
          }
        ],
        sources: [
          "U.S. Census Bureau, Current Population Survey (2023)",
          "Bureau of Labor Statistics, Usual Weekly Earnings Summary (2023)"
        ]
      },
      poverty: {
        title: "Poverty Rates",
        description: "Detailed statistics on poverty by race",
        charts: [
          {
            id: "child-poverty",
            title: "Child Poverty Rates",
            description: "Percentage of children under 18 in poverty by race (2018-2022)",
            type: "line",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022"],
              datasets: [
                {
                  name: "Black",
                  data: [29.5, 26.5, 25.4, 19.5, 22.3]
                },
                {
                  name: "White",
                  data: [8.9, 8.3, 8.7, 5.7, 6.9]
                }
              ]
            }
          },
          {
            id: "deep-poverty",
            title: "Deep Poverty Rates",
            description: "Percentage living below 50% of poverty line by race (2022)",
            type: "bar",
            data: {
              labels: ["Overall", "Children", "Working-Age Adults", "Seniors"],
              datasets: [
                {
                  name: "Black",
                  data: [8.1, 10.3, 7.8, 5.7]
                },
                {
                  name: "White",
                  data: [3.2, 3.1, 3.4, 2.3]
                }
              ]
            }
          }
        ],
        sources: [
          "U.S. Census Bureau, Current Population Survey Annual Social and Economic Supplements (2023)",
          "Center on Budget and Policy Priorities (2023)",
          "Economic Policy Institute, State of Working America Data Library (2023)"
        ]
      },
      wage_gap: {
        title: "Wage Gap",
        description: "Analysis of wage disparities between racial groups",
        charts: [
          {
            id: "hourly-wages",
            title: "Median Hourly Wages",
            description: "Median hourly wages by race and gender (2022)",
            type: "bar",
            data: {
              labels: ["Men", "Women"],
              datasets: [
                {
                  name: "Black",
                  data: [18.92, 16.45]
                },
                {
                  name: "White",
                  data: [25.87, 21.56]
                }
              ]
            }
          },
          {
            id: "wage-percentiles",
            title: "Wage Percentiles by Race",
            description: "Hourly wages at different percentiles by race (2022)",
            type: "bar",
            data: {
              labels: ["10th", "25th", "50th", "75th", "90th"],
              datasets: [
                {
                  name: "Black",
                  data: [10.25, 13.50, 18.40, 27.80, 41.35]
                },
                {
                  name: "White",
                  data: [11.75, 16.25, 23.50, 38.25, 62.45]
                }
              ]
            }
          }
        ],
        sources: [
          "Economic Policy Institute, State of Working America Data Library (2023)",
          "Bureau of Labor Statistics, Current Population Survey (2023)"
        ]
      },
      income_mobility: {
        title: "Income Mobility",
        description: "Intergenerational income mobility by race",
        charts: [
          {
            id: "parent-child-income",
            title: "Intergenerational Income Persistence",
            description: "Child adult income percentile based on parent income percentile (2023 study)",
            type: "line",
            data: {
              labels: ["Bottom 20%", "20-40%", "40-60%", "60-80%", "Top 20%"],
              datasets: [
                {
                  name: "Black",
                  data: [31.5, 35.8, 40.2, 46.3, 55.4]
                },
                {
                  name: "White",
                  data: [41.2, 47.5, 54.6, 62.3, 70.7]
                }
              ]
            }
          },
          {
            id: "income-persistence",
            title: "Income Quintile Persistence",
            description: "Percentage staying in same income quintile as parents (2023 study)",
            type: "bar",
            data: {
              labels: ["Bottom 20%", "20-40%", "40-60%", "60-80%", "Top 20%"],
              datasets: [
                {
                  name: "Black",
                  data: [42.8, 30.5, 28.4, 25.3, 32.7]
                },
                {
                  name: "White",
                  data: [23.5, 25.8, 29.7, 33.4, 43.6]
                }
              ]
            }
          }
        ],
        sources: [
          "Opportunity Insights, Race and Economic Opportunity in the United States (2023)",
          "Federal Reserve Bank of Minneapolis (2023)"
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
          },
          {
            id: "life-expectancy",
            title: "Life Expectancy at Birth",
            description: "Life expectancy in years by race",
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
        ],
        sources: [
          "Centers for Disease Control and Prevention, National Center for Health Statistics (2023)",
          "U.S. Census Bureau, American Community Survey (2022)"
        ]
      },
      insurance: {
        title: "Health Insurance",
        description: "Health insurance coverage statistics by race",
        charts: [
          {
            id: "insurance-type",
            title: "Type of Health Insurance Coverage",
            description: "Percentage by insurance type and race (2022)",
            type: "bar",
            data: {
              labels: ["Employer", "Direct Purchase", "Medicaid", "Medicare", "Military", "Uninsured"],
              datasets: [
                {
                  name: "Black",
                  data: [46.3, 5.8, 30.4, 12.9, 3.1, 7.9]
                },
                {
                  name: "White",
                  data: [59.5, 9.7, 13.8, 16.5, 3.6, 4.7]
                }
              ]
            }
          },
          {
            id: "uninsured-age",
            title: "Uninsured Rate by Age Group",
            description: "Percentage without health insurance by age and race (2022)",
            type: "bar",
            data: {
              labels: ["Under 18", "18-26", "27-44", "45-64", "65+"],
              datasets: [
                {
                  name: "Black",
                  data: [3.8, 14.5, 12.4, 9.7, 0.9]
                },
                {
                  name: "White",
                  data: [3.2, 10.3, 8.5, 5.6, 0.5]
                }
              ]
            }
          }
        ],
        sources: [
          "U.S. Census Bureau, Health Insurance Coverage in the United States (2023)",
          "Kaiser Family Foundation, Health Coverage by Race and Ethnicity (2022)"
        ]
      },
      life_expectancy: {
        title: "Life Expectancy",
        description: "Life expectancy and mortality statistics by race",
        charts: [
          {
            id: "life-expectancy-gender",
            title: "Life Expectancy by Gender",
            description: "Life expectancy at birth by race and gender (2022)",
            type: "bar",
            data: {
              labels: ["Men", "Women"],
              datasets: [
                {
                  name: "Black",
                  data: [68.3, 76.2]
                },
                {
                  name: "White",
                  data: [74.8, 80.1]
                }
              ]
            }
          },
          {
            id: "causes-death",
            title: "Leading Causes of Death",
            description: "Age-adjusted death rates per 100,000 by cause and race (2022)",
            type: "bar",
            data: {
              labels: ["Heart Disease", "Cancer", "COVID-19", "Unintentional Injuries", "Stroke"],
              datasets: [
                {
                  name: "Black",
                  data: [213.2, 177.5, 39.8, 56.3, 55.4]
                },
                {
                  name: "White",
                  data: [171.3, 165.2, 24.1, 62.5, 35.1]
                }
              ]
            }
          }
        ],
        sources: [
          "Centers for Disease Control and Prevention, National Center for Health Statistics (2023)",
          "Centers for Disease Control and Prevention, National Vital Statistics System (2023)"
        ]
      },
      maternal: {
        title: "Maternal Health",
        description: "Maternal health outcomes and disparities by race",
        charts: [
          {
            id: "maternal-mortality",
            title: "Maternal Mortality Rates",
            description: "Maternal deaths per 100,000 live births by race (2018-2022)",
            type: "line",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022"],
              datasets: [
                {
                  name: "Black",
                  data: [37.3, 44.0, 55.3, 68.9, 69.9]
                },
                {
                  name: "White",
                  data: [14.7, 17.9, 19.1, 26.1, 26.6]
                }
              ]
            }
          },
          {
            id: "prenatal-care",
            title: "First Trimester Prenatal Care",
            description: "Percentage receiving prenatal care in first trimester by race (2022)",
            type: "bar",
            data: {
              labels: ["Overall", "Private Insurance", "Medicaid", "Uninsured"],
              datasets: [
                {
                  name: "Black",
                  data: [67.8, 83.2, 61.5, 48.7]
                },
                {
                  name: "White",
                  data: [82.5, 90.7, 72.4, 63.9]
                }
              ]
            }
          }
        ],
        sources: [
          "Centers for Disease Control and Prevention, National Center for Health Statistics (2023)",
          "Centers for Disease Control and Prevention, Pregnancy Mortality Surveillance System (2023)",
          "March of Dimes, Perinatal Data Center (2022)"
        ]
      },
      chronic_disease: {
        title: "Chronic Diseases",
        description: "Chronic disease prevalence and outcomes by race",
        charts: [
          {
            id: "disease-prevalence",
            title: "Chronic Disease Prevalence",
            description: "Percentage with selected chronic conditions by race (2022)",
            type: "bar",
            data: {
              labels: ["Hypertension", "Diabetes", "Asthma", "Heart Disease", "Obesity"],
              datasets: [
                {
                  name: "Black",
                  data: [41.2, 14.7, 10.3, 7.5, 46.8]
                },
                {
                  name: "White",
                  data: [27.8, 8.9, 7.8, 8.2, 40.2]
                }
              ]
            }
          },
          {
            id: "diabetes-control",
            title: "Diabetes Management",
            description: "Percentage with diabetes achieving treatment goals by race (2022)",
            type: "bar",
            data: {
              labels: ["HbA1c Control", "Blood Pressure Control", "Cholesterol Control", "All Three Goals"],
              datasets: [
                {
                  name: "Black",
                  data: [41.3, 59.6, 46.2, 19.3]
                },
                {
                  name: "White",
                  data: [57.1, 70.4, 58.5, 31.2]
                }
              ]
            }
          }
        ],
        sources: [
          "Centers for Disease Control and Prevention, National Health Interview Survey (2023)",
          "Centers for Disease Control and Prevention, National Health and Nutrition Examination Survey (2022)",
          "American Diabetes Association, Statistics About Diabetes (2023)"
        ]
      },
      healthcare_access: {
        title: "Healthcare Access",
        description: "Healthcare access and utilization by race",
        charts: [
          {
            id: "usual-source",
            title: "Usual Source of Care",
            description: "Percentage with a usual source of healthcare by race (2022)",
            type: "bar",
            data: {
              labels: ["Overall", "Private Insurance", "Public Insurance", "Uninsured"],
              datasets: [
                {
                  name: "Black",
                  data: [82.3, 91.5, 85.7, 42.8]
                },
                {
                  name: "White",
                  data: [88.1, 93.8, 88.5, 53.9]
                }
              ]
            }
          },
          {
            id: "delay-care",
            title: "Delayed or Foregone Care",
            description: "Percentage delaying or not receiving needed care due to cost (2022)",
            type: "bar",
            data: {
              labels: ["Medical Care", "Dental Care", "Prescription Drugs", "Mental Health Care"],
              datasets: [
                {
                  name: "Black",
                  data: [13.5, 17.8, 12.7, 6.8]
                },
                {
                  name: "White",
                  data: [9.8, 12.5, 8.6, 5.5]
                }
              ]
            }
          }
        ],
        sources: [
          "Centers for Disease Control and Prevention, National Health Interview Survey (2023)",
          "Agency for Healthcare Research and Quality, Medical Expenditure Panel Survey (2022)",
          "Kaiser Family Foundation, Health Care Access and Coverage (2023)"
        ]
      }
    },
    wealth: {
      overview: {
        title: "Wealth Statistics Overview",
        description: "Key wealth metrics for the Black community",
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
          },
          {
            id: "wealth-composition",
            title: "Wealth Composition",
            description: "Composition of household wealth by asset type and race (2022)",
            type: "bar",
            data: {
              labels: ["Housing", "Retirement Accounts", "Cash Savings", "Stocks & Mutual Funds", "Business Equity"],
              datasets: [
                {
                  name: "Black (% of total wealth)",
                  data: [37.8, 21.5, 16.3, 9.8, 5.2]
                },
                {
                  name: "White (% of total wealth)",
                  data: [29.3, 26.7, 8.5, 19.3, 10.8]
                }
              ]
            }
          }
        ],
        sources: [
          "Federal Reserve, Survey of Consumer Finances (2023)",
          "Federal Reserve Bank of St. Louis (2022)"
        ]
      },
      net_worth: {
        title: "Net Worth Gap",
        description: "Detailed analysis of net worth disparities",
        charts: [
          {
            id: "net-worth-education",
            title: "Net Worth by Educational Attainment",
            description: "Median household net worth by education and race (2022)",
            type: "bar",
            data: {
              labels: ["No High School", "High School", "Some College", "Bachelor's", "Graduate"],
              datasets: [
                {
                  name: "Black",
                  data: [8400, 24500, 33700, 91600, 142700]
                },
                {
                  name: "White",
                  data: [43800, 114200, 136400, 424500, 702100]
                }
              ]
            }
          },
          {
            id: "net-worth-age",
            title: "Net Worth by Age Group",
            description: "Median household net worth by age and race (2022)",
            type: "bar",
            data: {
              labels: ["Under 35", "35-54", "55-64", "65-74", "75+"],
              datasets: [
                {
                  name: "Black",
                  data: [5600, 40100, 69800, 96800, 89700]
                },
                {
                  name: "White",
                  data: [25500, 185000, 408200, 458000, 373300]
                }
              ]
            }
          }
        ],
        sources: [
          "Federal Reserve, Survey of Consumer Finances (2023)",
          "Federal Reserve Bank of St. Louis, FRED Economic Data (2022)",
          "Brookings Institution, The Black-White Wealth Gap (2023)"
        ]
      },
      assets: {
        title: "Asset Distribution",
        description: "Distribution of assets across racial groups",
        charts: [
          {
            id: "asset-ownership",
            title: "Asset Ownership Rates",
            description: "Percentage of households owning various assets by race (2022)",
            type: "bar",
            data: {
              labels: ["Primary Residence", "Retirement Accounts", "Stocks", "Business Equity", "Investment Real Estate"],
              datasets: [
                {
                  name: "Black",
                  data: [45.1, 43.8, 26.4, 3.2, 6.7]
                },
                {
                  name: "White",
                  data: [74.5, 65.9, 59.1, 15.1, 14.2]
                }
              ]
            }
          },
          {
            id: "assets-value",
            title: "Median Value of Assets",
            description: "Median value of assets for households owning each asset type (2022, in thousands)",
            type: "bar",
            data: {
              labels: ["Primary Residence", "Retirement Accounts", "Stocks", "Business Equity", "Vehicles"],
              datasets: [
                {
                  name: "Black",
                  data: [210, 40, 15, 65, 16]
                },
                {
                  name: "White",
                  data: [305, 85, 45, 125, 26]
                }
              ]
            }
          }
        ],
        sources: [
          "Federal Reserve, Survey of Consumer Finances (2023)",
          "Urban Institute, Nine Charts about Wealth Inequality in America (2022)"
        ]
      },
      debt: {
        title: "Debt Burden",
        description: "Debt patterns and burden by race",
        charts: [
          {
            id: "debt-type",
            title: "Debt by Type",
            description: "Median debt values by type and race for those with each debt (2022)",
            type: "bar",
            data: {
              labels: ["Mortgage", "Auto Loan", "Credit Card", "Student Loan", "Medical Debt"],
              datasets: [
                {
                  name: "Black",
                  data: [175200, 19600, 3400, 30600, 1700]
                },
                {
                  name: "White",
                  data: [215000, 21800, 3000, 23000, 1200]
                }
              ]
            }
          },
          {
            id: "debt-income",
            title: "Debt-to-Income Ratio",
            description: "Median debt-to-income ratio by race (2018-2022)",
            type: "line",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022"],
              datasets: [
                {
                  name: "Black",
                  data: [0.98, 1.05, 0.97, 1.12, 1.18]
                },
                {
                  name: "White",
                  data: [0.90, 0.89, 0.85, 0.93, 0.97]
                }
              ]
            }
          }
        ],
        sources: [
          "Federal Reserve, Survey of Consumer Finances (2023)",
          "Urban Institute, Debt in America (2022)",
          "Federal Reserve Bank of New York, Household Debt and Credit Report (2023)"
        ]
      },
      banking: {
        title: "Banking Access",
        description: "Banking and financial services access by race",
        charts: [
          {
            id: "unbanked",
            title: "Unbanked Households",
            description: "Percentage of households without a bank account by race (2017-2021)",
            type: "line",
            data: {
              labels: ["2017", "2019", "2021"],
              datasets: [
                {
                  name: "Black",
                  data: [16.9, 13.8, 11.3]
                },
                {
                  name: "White",
                  data: [3.0, 2.5, 2.1]
                }
              ]
            }
          },
          {
            id: "alternative-services",
            title: "Alternative Financial Services Use",
            description: "Percentage using alternative financial services in past year by race (2021)",
            type: "bar",
            data: {
              labels: ["Check Cashing", "Money Orders", "Bill Payment", "Payday Loans", "Auto Title Loans"],
              datasets: [
                {
                  name: "Black",
                  data: [14.2, 20.8, 12.5, 9.3, 5.1]
                },
                {
                  name: "White",
                  data: [4.7, 10.2, 5.6, 3.5, 2.4]
                }
              ]
            }
          }
        ],
        sources: [
          "Federal Deposit Insurance Corporation, How America Banks Survey (2022)",
          "Federal Reserve, Survey of Household Economics and Decisionmaking (2022)"
        ]
      },
      investment: {
        title: "Investment Patterns",
        description: "Investment behaviors and outcomes by race",
        charts: [
          {
            id: "stock-ownership",
            title: "Stock Market Participation",
            description: "Percentage of households with direct or indirect stock ownership by race (2018-2022)",
            type: "line",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022"],
              datasets: [
                {
                  name: "Black",
                  data: [33.5, 34.2, 36.7, 39.5, 38.3]
                },
                {
                  name: "White",
                  data: [60.8, 61.5, 63.2, 65.7, 63.9]
                }
              ]
            }
          },
          {
            id: "retirement-savings",
            title: "Retirement Account Balances",
            description: "Median retirement account balance for account holders by race (2022)",
            type: "bar",
            data: {
              labels: ["Overall", "Age 35-44", "Age 45-54", "Age 55-64", "Age 65+"],
              datasets: [
                {
                  name: "Black",
                  data: [40000, 30000, 48000, 67000, 81000]
                },
                {
                  name: "White",
                  data: [85000, 60000, 103000, 168000, 210000]
                }
              ]
            }
          }
        ],
        sources: [
          "Federal Reserve, Survey of Consumer Finances (2023)",
          "Employee Benefit Research Institute, Retirement Security (2022)",
          "Investment Company Institute, Equity Ownership in America (2023)"
        ]
      }
    },
    demographics: {
      overview: {
        title: "Demographics Statistics Overview",
        description: "Key demographic metrics for the Black community",
        charts: [
          {
            id: "population-trend",
            title: "Black Population Growth",
            description: "Black population in the United States (in millions)",
            type: "line",
            data: {
              labels: ["1990", "2000", "2010", "2020", "2023"],
              datasets: [
                {
                  name: "Population",
                  data: [30.5, 34.7, 38.9, 41.1, 42.3]
                }
              ]
            }
          },
          {
            id: "percentage-population",
            title: "Percentage of U.S. Population",
            description: "Black population as percentage of total U.S. population",
            type: "line",
            data: {
              labels: ["1990", "2000", "2010", "2020", "2023"],
              datasets: [
                {
                  name: "Percentage",
                  data: [12.3, 12.7, 12.6, 12.4, 12.6]
                }
              ]
            }
          }
        ],
        sources: [
          "U.S. Census Bureau, Population Estimates (2023)",
          "U.S. Census Bureau, Decennial Census (2020)"
        ]
      },
      population: {
        title: "Population Trends",
        description: "Population changes and projections for the Black community",
        charts: [
          {
            id: "regional-distribution",
            title: "Regional Distribution",
            description: "Distribution of Black population by U.S. region (2023)",
            type: "pie",
            data: {
              labels: ["South", "Northeast", "Midwest", "West"],
              datasets: [
                {
                  data: [56.8, 16.7, 17.2, 9.3]
                }
              ]
            }
          },
          {
            id: "projection",
            title: "Population Projections",
            description: "Projected Black population in the U.S. (in millions)",
            type: "line",
            data: {
              labels: ["2023", "2030", "2040", "2050", "2060"],
              datasets: [
                {
                  name: "Projection",
                  data: [42.3, 45.8, 49.5, 52.9, 55.9]
                }
              ]
            }
          }
        ],
        sources: [
          "U.S. Census Bureau, Population Projections (2023)",
          "U.S. Census Bureau, American Community Survey (2022)"
        ]
      },
      age: {
        title: "Age Distribution",
        description: "Age structure of the Black population",
        charts: [
          {
            id: "age-pyramid",
            title: "Age Distribution",
            description: "Percentage of Black population by age group (2023)",
            type: "bar",
            data: {
              labels: ["Under 5", "5-17", "18-24", "25-44", "45-64", "65+"],
              datasets: [
                {
                  name: "Black",
                  data: [6.8, 18.5, 10.3, 27.1, 24.8, 12.5]
                },
                {
                  name: "Total U.S.",
                  data: [5.7, 16.3, 9.1, 26.8, 25.3, 16.8]
                }
              ]
            }
          },
          {
            id: "median-age",
            title: "Median Age Trend",
            description: "Median age of Black population vs overall U.S. population",
            type: "line",
            data: {
              labels: ["2000", "2005", "2010", "2015", "2020", "2023"],
              datasets: [
                {
                  name: "Black",
                  data: [30.2, 31.5, 32.9, 33.7, 34.6, 35.3]
                },
                {
                  name: "Total U.S.",
                  data: [35.3, 36.5, 37.2, 37.8, 38.5, 38.9]
                }
              ]
            }
          }
        ],
        sources: [
          "U.S. Census Bureau, Population Estimates (2023)",
          "U.S. Census Bureau, American Community Survey (2022)"
        ]
      },
      geographic: {
        title: "Geographic Distribution",
        description: "Geographic distribution of the Black population",
        charts: [
          {
            id: "state-population",
            title: "States with Largest Black Populations",
            description: "Black population by state in millions (2023)",
            type: "bar",
            data: {
              labels: ["Texas", "Florida", "Georgia", "New York", "California", "North Carolina", "Maryland", "Illinois"],
              datasets: [
                {
                  name: "Population (millions)",
                  data: [3.8, 3.7, 3.5, 3.2, 2.6, 2.3, 1.9, 1.8]
                }
              ]
            }
          },
          {
            id: "percentage-state",
            title: "Highest Percentage by State",
            description: "States with highest percentage of Black residents (2023)",
            type: "bar",
            data: {
              labels: ["District of Columbia", "Mississippi", "Louisiana", "Georgia", "Maryland", "Alabama", "South Carolina", "Delaware"],
              datasets: [
                {
                  name: "Percentage",
                  data: [45.4, 38.1, 32.8, 32.6, 31.2, 27.2, 27.0, 23.2]
                }
              ]
            }
          }
        ],
        sources: [
          "U.S. Census Bureau, Population Estimates (2023)",
          "U.S. Census Bureau, American Community Survey (2022)"
        ]
      },
      household: {
        title: "Household Composition",
        description: "Black household structure and characteristics",
        charts: [
          {
            id: "household-type",
            title: "Household Type Distribution",
            description: "Percentage distribution of household types by race (2023)",
            type: "bar",
            data: {
              labels: ["Married Couple", "Female-headed", "Male-headed", "Living Alone", "Other Non-family"],
              datasets: [
                {
                  name: "Black",
                  data: [28.7, 29.2, 8.1, 27.5, 6.5]
                },
                {
                  name: "White",
                  data: [51.2, 10.5, 5.3, 27.8, 5.2]
                }
              ]
            }
          },
          {
            id: "household-size",
            title: "Average Household Size",
            description: "Average number of persons per household by race (2018-2023)",
            type: "line",
            data: {
              labels: ["2018", "2019", "2020", "2021", "2022", "2023"],
              datasets: [
                {
                  name: "Black",
                  data: [2.51, 2.50, 2.58, 2.56, 2.53, 2.52]
                },
                {
                  name: "White",
                  data: [2.37, 2.36, 2.43, 2.42, 2.40, 2.39]
                }
              ]
            }
          }
        ],
        sources: [
          "U.S. Census Bureau, Current Population Survey (2023)",
          "U.S. Census Bureau, American Community Survey (2022)"
        ]
      }
    }
  };

  return mockData[category] || mockData.education;
};

