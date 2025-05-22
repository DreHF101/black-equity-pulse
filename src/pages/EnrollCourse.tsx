
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import EnrollmentForm from "@/components/investments/EnrollmentForm";
import { Link } from "react-router-dom";

const EnrollCourse = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  
  // This would ideally come from an API, but for now we'll use this mapping
  const courseData = {
    "1": {
      title: "Fundamentals of Investing",
      description: "Learn the basics of investing, asset classes, and building a diversified portfolio.",
    },
    "2": {
      title: "Real Estate Investment Strategies",
      description: "Discover approaches to building wealth through residential and commercial real estate.",
    },
    "3": {
      title: "Entrepreneurship & Business Financing",
      description: "Learn how to access capital, build business credit, and scale your business.",
    },
    "4": {
      title: "Retirement Planning for Wealth Creation",
      description: "Strategies for building generational wealth through retirement accounts and estate planning.",
    },
  };
  
  // If course ID is invalid, redirect to education page
  if (!courseId || !courseData[courseId as keyof typeof courseData]) {
    navigate("/investments?tab=education");
    return null;
  }
  
  const course = courseData[courseId as keyof typeof courseData];
  const courseIdNum = parseInt(courseId);

  return (
    <div className="container mx-auto py-8 px-4">
      <Link to="/investments?tab=education" className="flex items-center text-gray-600 hover:text-black mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Financial Education
      </Link>
      
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">Course Enrollment</h1>
        <p className="text-gray-600 mb-8 text-center">
          {course.description}
        </p>
        
        <EnrollmentForm courseTitle={course.title} courseId={courseIdNum} />
      </div>
    </div>
  );
};

export default EnrollCourse;
