
import React from "react";
import { Card, CardContent } from "@/components/ui/card";

const MethodologyApproach = () => {
  return (
    <Card>
      <CardContent className="pt-6">
        <h2 className="text-2xl font-bold mb-4">Our Methodological Approach</h2>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold mb-2">Comprehensive Analysis</h3>
            <p>
              We take a holistic approach to understanding the Black experience in America, 
              examining multiple facets of life including education, employment, housing, 
              crime and justice, income, health, wealth, and demographics.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-2">Intersectional Perspective</h3>
            <p>
              We recognize that individuals at the intersection of multiple marginalized 
              identities face unique challenges. Where possible, our analysis considers 
              how factors like gender, age, location, and socioeconomic status interact
              with race.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-2">Historical Context</h3>
            <p>
              Current disparities cannot be understood without acknowledging their historical 
              roots. Our analysis provides historical context to help users understand how 
              past policies and practices continue to shape present realities.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-2">Solutions-Oriented Focus</h3>
            <p>
              Beyond highlighting disparities, we emphasize potential solutions and success 
              stories. Our goal is to provide actionable insights that can inform community 
              investment, policy advocacy, and individual decision-making.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-2">Transparency</h3>
            <p>
              We are committed to transparency in our data collection and analysis methods. 
              We clearly cite our sources, acknowledge limitations in the data, and update 
              our methodology as better approaches become available.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MethodologyApproach;
