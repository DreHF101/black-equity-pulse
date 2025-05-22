
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { InfoIcon } from "lucide-react";

const DataSourcesMethodology = () => {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Statistical Methodology Overview</CardTitle>
          <CardDescription>
            Our approach to collecting, analyzing, and presenting statistical data
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <p className="text-gray-700">
              Our statistical methodology is designed to provide accurate, comprehensive, and culturally sensitive 
              analyses of data related to the Black community. We employ a rigorous approach that includes:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h3 className="font-medium">Data Collection</h3>
                <ul className="list-disc pl-5 space-y-1 text-gray-700 text-sm">
                  <li>Primary reliance on official government sources</li>
                  <li>Supplementation with academic and research publications</li>
                  <li>Special focus on datasets with robust racial demographic breakdowns</li>
                  <li>Inclusion of both quantitative and qualitative metrics</li>
                </ul>
              </div>
              
              <div className="space-y-2">
                <h3 className="font-medium">Data Analysis</h3>
                <ul className="list-disc pl-5 space-y-1 text-gray-700 text-sm">
                  <li>Statistical significance testing for group comparisons</li>
                  <li>Control for confounding variables where possible</li>
                  <li>Trend analysis over time to identify patterns</li>
                  <li>Disaggregation by intersectional factors when data permits</li>
                </ul>
              </div>
              
              <div className="space-y-2">
                <h3 className="font-medium">Interpretation Framework</h3>
                <ul className="list-disc pl-5 space-y-1 text-gray-700 text-sm">
                  <li>Consideration of historical context and systemic factors</li>
                  <li>Identification of both disparities and progress</li>
                  <li>Attention to both absolute and relative metrics</li>
                  <li>Balanced presentation of contributing factors</li>
                </ul>
              </div>
              
              <div className="space-y-2">
                <h3 className="font-medium">Visualization Standards</h3>
                <ul className="list-disc pl-5 space-y-1 text-gray-700 text-sm">
                  <li>Clear labeling and accessible design</li>
                  <li>Consistent color coding across categories</li>
                  <li>Appropriate chart types for data relationships</li>
                  <li>Inclusion of margin of error when available</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Alert className="bg-amber-50 border-amber-200">
        <InfoIcon className="h-4 w-4 text-amber-600" />
        <AlertTitle className="text-amber-800">Methodological Limitations</AlertTitle>
        <AlertDescription className="text-amber-700">
          We acknowledge certain limitations in available data, including underrepresentation in sample sizes,
          inconsistent categorization of racial groups across sources, and gaps in data collection for certain 
          communities. These limitations are transparently noted in our analyses.
        </AlertDescription>
      </Alert>

      <Tabs defaultValue="sampling">
        <TabsList className="grid grid-cols-3 mb-6">
          <TabsTrigger value="sampling">Sampling Methods</TabsTrigger>
          <TabsTrigger value="adjustments">Statistical Adjustments</TabsTrigger>
          <TabsTrigger value="equity">Equity Lens</TabsTrigger>
        </TabsList>
        
        <TabsContent value="sampling">
          <Card>
            <CardHeader>
              <CardTitle>Sampling Methods</CardTitle>
              <CardDescription>How data is collected across our different sources</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-gray-700">
                  The statistical data we present comes from various sampling methodologies, each with their own strengths and limitations:
                </p>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium">Census and American Community Survey</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      The decennial census attempts to count everyone, while the ACS uses continuous 
                      sampling of about 3.5 million households annually. This provides comprehensive coverage
                      but may undercount certain populations, particularly in marginalized communities with
                      lower response rates.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium">National Surveys</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      Surveys like the Current Population Survey use stratified sampling to ensure 
                      representation across demographic groups. However, sample sizes for Black respondents
                      may be smaller than for White respondents, leading to larger margins of error.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium">Administrative Data</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      Data from agencies like the FBI or Department of Education comes from administrative
                      records rather than samples. These are comprehensive for reported incidents but may
                      miss unreported events or contain reporting inconsistencies across jurisdictions.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium">Oversampling Strategies</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      When available, we prioritize data from sources that use oversampling techniques 
                      for Black populations to improve statistical reliability. This includes certain
                      health surveys and focused research studies.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="adjustments">
          <Card>
            <CardHeader>
              <CardTitle>Statistical Adjustments</CardTitle>
              <CardDescription>Methods used to improve accuracy and comparability</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-gray-700">
                  To ensure the most accurate representation of data, we employ several statistical adjustment techniques:
                </p>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium">Weighting</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      We apply appropriate sampling weights to ensure that survey results accurately 
                      represent the population. This corrects for overrepresentation or underrepresentation
                      of certain demographic groups in the sample.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium">Age Standardization</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      For health statistics and certain demographic comparisons, we use age standardization
                      to account for different age distributions across racial groups, allowing for more
                      valid comparisons.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium">Multiple Imputation</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      For datasets with missing values, we may employ multiple imputation techniques
                      following best statistical practices to minimize bias while clearly noting when
                      such methods have been applied.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium">Confidence Intervals</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      We report 95% confidence intervals where available to indicate the precision of 
                      estimates, particularly important when working with smaller sample sizes for 
                      certain demographic subgroups.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="equity">
          <Card>
            <CardHeader>
              <CardTitle>Equity-Centered Approach</CardTitle>
              <CardDescription>How we apply an equity lens to data analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-gray-700">
                  Our statistical methodology prioritizes equity considerations throughout the data lifecycle:
                </p>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium">Contextual Analysis</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      We situate statistics within their historical, social, and policy contexts,
                      recognizing that data points reflect the impact of systemic factors and not
                      inherent differences between racial groups.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium">Asset-Based Framing</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      While acknowledging disparities, we also highlight strengths, resilience, and progress
                      within Black communities to avoid deficit-centered narratives that can reinforce
                      stereotypes.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium">Intersectional Analysis</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      Where data permits, we examine outcomes at the intersection of race with other
                      identity factors such as gender, socioeconomic status, disability, and geography
                      to provide more nuanced understanding.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium">Community Validation</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      We engage with Black researchers, community organizations, and subject matter
                      experts to review our methodologies and interpretations, ensuring they align
                      with lived experiences.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default DataSourcesMethodology;
