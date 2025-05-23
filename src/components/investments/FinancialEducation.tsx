
import FeaturedCourses from "@/components/investments/education/FeaturedCourses";
import LearningResources from "@/components/investments/education/LearningResources";
import CommunityBanner from "@/components/investments/education/CommunityBanner";
import SponsorEducationCard from "@/components/education/SponsorEducationCard";
import { courses, resources } from "@/components/investments/education/EducationData";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const FinancialEducation = () => {
  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-2xl font-bold mb-6">Financial Education Resources</h2>
        <p className="text-gray-600 mb-8">
          Access educational resources designed to build financial literacy, investment knowledge, and wealth-building 
          strategies specifically tailored for the Black community.
        </p>
      </div>

      <Tabs defaultValue="resources">
        <TabsList className="grid w-full max-w-lg mb-6 grid-cols-3">
          <TabsTrigger value="resources">Resources</TabsTrigger>
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="sponsor">Sponsor</TabsTrigger>
        </TabsList>
        
        <TabsContent value="resources">
          <LearningResources resources={resources} />
        </TabsContent>
        
        <TabsContent value="courses">
          <FeaturedCourses courses={courses} />
        </TabsContent>
        
        <TabsContent value="sponsor">
          <Card className="mb-8 bg-gradient-to-r from-green-50 to-emerald-50">
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-xl font-bold mb-3">Support Financial Education</h3>
                  <p className="mb-4 text-gray-700">
                    Help us close the wealth gap by sponsoring educational programs that empower the Black community with
                    financial knowledge and investment skills.
                  </p>
                  <SponsorEducationCard variant="compact" />
                </div>
                <SponsorEducationCard className="h-full" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      <CommunityBanner />
    </div>
  );
};

export default FinancialEducation;
