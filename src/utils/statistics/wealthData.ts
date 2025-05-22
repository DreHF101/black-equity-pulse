
import { generateChartId } from "./utils";

export const getMockWealthData = () => {
  // Wealth gap data
  const netWorthData = {
    id: generateChartId(),
    title: "Median Net Worth by Race",
    description: "Comparison of median net worth between Black and White households over time",
    type: "bar",
    data: {
      labels: ["1990", "2000", "2010", "2020", "2023"],
      datasets: [
        {
          name: "Black Households",
          data: [7500, 11000, 12000, 23000, 24700]
        },
        {
          name: "White Households",
          data: [75000, 121000, 139000, 184000, 206000]
        }
      ]
    }
  };

  // Financial assets data
  const financialAssetsData = {
    id: generateChartId(),
    title: "Financial Asset Ownership",
    description: "Percentage of households owning various financial assets by race",
    type: "bar",
    data: {
      labels: ["Stocks", "Retirement Accounts", "Business Equity", "Bonds", "Cash Savings"],
      datasets: [
        {
          name: "Black Households",
          data: [33.5, 44, 3.8, 1.2, 62]
        },
        {
          name: "White Households",
          data: [61, 65, 14.4, 6.8, 74.5]
        }
      ]
    }
  };

  // Debt burden data
  const debtBurdenData = {
    id: generateChartId(),
    title: "Debt Burden by Race",
    description: "Average debt as a percentage of assets by race",
    type: "line",
    data: {
      labels: ["2010", "2013", "2016", "2019", "2022"],
      datasets: [
        {
          name: "Black Households",
          data: [27, 30.5, 29, 32.1, 35.2]
        },
        {
          name: "White Households",
          data: [14.5, 15.2, 15, 14.8, 16.3]
        }
      ]
    }
  };

  // Business ownership data
  const businessOwnershipData = {
    id: generateChartId(),
    title: "Business Ownership by Race",
    description: "Business ownership rates and equity value by race",
    type: "bar",
    data: {
      labels: ["Ownership Rate", "Mean Business Equity", "Access to Business Loans", "5-Year Success Rate", "Annual Revenue"],
      datasets: [
        {
          name: "Black-Owned",
          data: [3.56, 25000, 14.5, 25, 75000]
        },
        {
          name: "White-Owned",
          data: [10.23, 110000, 31.2, 51, 205000]
        }
      ]
    }
  };

  // Return all the data for various wealth statistics
  return {
    "net-worth": netWorthData,
    "financial-assets": financialAssetsData,
    "debt-burden": debtBurdenData,
    "business-ownership": businessOwnershipData,
  };
};
