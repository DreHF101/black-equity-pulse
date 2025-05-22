
import FeaturedCourses from "@/components/investments/education/FeaturedCourses";
import LearningResources from "@/components/investments/education/LearningResources";
import CommunityBanner from "@/components/investments/education/CommunityBanner";
import { courses, resources } from "@/components/investments/education/EducationData";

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

      <FeaturedCourses courses={courses} />
      <LearningResources resources={resources} />
      <CommunityBanner />
    </div>
  );
};

export default FinancialEducation;
