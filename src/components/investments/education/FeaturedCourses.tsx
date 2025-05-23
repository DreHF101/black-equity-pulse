
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Book, Video, Users, Calculator } from "lucide-react";
import { Link } from "react-router-dom";

export interface Course {
  id: number;
  title: string;
  description: string;
  level: string;
  duration: string;
  format: string;
  icon: React.ReactNode;
}

interface FeaturedCoursesProps {
  courses: Course[];
}

const FeaturedCourses = ({ courses }: FeaturedCoursesProps) => {
  return (
    <>
      <h3 className="text-xl font-bold mt-8 mb-4">Featured Courses</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-start space-x-4">
              <div className="bg-green-100 p-2 rounded-md">
                {course.icon}
              </div>
              <div>
                <CardTitle>{course.title}</CardTitle>
                <CardDescription className="mt-2">{course.level} • {course.duration}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">{course.description}</p>
              
              <div className="mt-4">
                <span className="text-sm text-gray-500">Format: {course.format}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                variant="outline" 
                className="w-full hover:bg-green-50 hover:text-green-700 hover:border-green-700 transition-colors" 
                asChild
              >
                <Link to={`/investments/enroll/${course.id}`}>
                  Enroll Now
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </>
  );
};

export default FeaturedCourses;
