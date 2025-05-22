
import React from "react";
import { Card, CardContent } from "@/components/ui/card";

const MethodologyDataCollection = () => {
  return (
    <Card>
      <CardContent className="pt-6">
        <h2 className="text-2xl font-bold mb-4">Data Collection and Analysis</h2>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold mb-2">Collection Process</h3>
            <p className="mb-4">
              Our data collection process involves several key steps to ensure accuracy and relevance:
            </p>
            <ol className="list-decimal pl-6 space-y-2">
              <li>
                <strong>API Integration:</strong> We connect directly to government and research 
                institution APIs where available to access the most current data.
              </li>
              <li>
                <strong>Web Scraping:</strong> For sources without APIs, we employ automated web 
                scraping techniques to extract relevant statistics from official websites.
              </li>
              <li>
                <strong>Manual Collection:</strong> Where automated methods are not feasible, our 
                team manually collects and inputs data from official reports and publications.
              </li>
              <li>
                <strong>Data Validation:</strong> All collected data undergoes rigorous validation 
                to ensure accuracy, including cross-referencing with multiple sources when possible.
              </li>
            </ol>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-2">Data Processing</h3>
            <p className="mb-2">
              Once collected, the raw data is processed through several steps:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Cleaning:</strong> Removing outliers, handling missing values, and correcting 
                formatting issues to ensure data integrity.
              </li>
              <li>
                <strong>Normalization:</strong> Adjusting data to account for population size differences 
                and other factors that might skew comparisons.
              </li>
              <li>
                <strong>Categorization:</strong> Organizing data into our structured category system for 
                consistent presentation and analysis.
              </li>
              <li>
                <strong>Trend Analysis:</strong> Analyzing data over time to identify patterns, trends, 
                and notable changes.
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-2">Statistical Methodology</h3>
            <p className="mb-2">
              We employ various statistical methods to analyze the data:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Comparative Analysis:</strong> Comparing data across racial groups to identify 
                disparities and gaps.
              </li>
              <li>
                <strong>Time Series Analysis:</strong> Examining changes over time to identify trends, 
                seasonal patterns, and long-term shifts.
              </li>
              <li>
                <strong>Regression Analysis:</strong> Where appropriate, we use regression models to 
                understand relationships between variables and potential contributing factors to disparities.
              </li>
              <li>
                <strong>Data Visualization:</strong> Converting complex statistics into accessible visual 
                formats including charts, graphs, and interactive displays.
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-2">Quality Assurance</h3>
            <p>
              Before publication, all statistics undergo a quality assurance process including:
              peer review by subject matter experts, fact-checking against primary sources,
              and a final editorial review to ensure accuracy and clarity in presentation.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MethodologyDataCollection;
