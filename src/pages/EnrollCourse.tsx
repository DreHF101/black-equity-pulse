
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import EnrollmentFormContainer from "@/components/investments/enrollment/EnrollmentFormContainer";
import { Link } from "react-router-dom";
import { courses } from "@/components/investments/education/EducationData";

const EnrollCourse = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  
  // Use courses from EducationData
  const selectedCourse = courseId ? courses.find(c => c.id === parseInt(courseId)) : null;
  
  // If course ID is invalid, redirect to education page
  if (!courseId || !selectedCourse) {
    navigate("/investments?tab=education");
    return null;
  }
  
  return (
    <div className="container mx-auto py-8 px-4">
      <Link to="/investments?tab=education" className="flex items-center text-gray-600 hover:text-black mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Financial Education
      </Link>
      
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">Course Enrollment</h1>
        <p className="text-gray-600 mb-8 text-center">
          {selectedCourse.description}
        </p>
        
        <EnrollmentFormContainer 
          courseTitle={selectedCourse.title} 
          courseId={selectedCourse.id}
          courseLevel={selectedCourse.level}
          courseDuration={selectedCourse.duration}
          courseFormat={selectedCourse.format}
        />
      </div>
    </div>
  );
};

export default EnrollCourse;

