
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { BookOpen, Video, FileText, Users, TrendingUp, DollarSign } from "lucide-react";

const EducationalResources = () => {
  const courses = [
    {
      id: 1,
      title: "Investment Fundamentals for Beginners",
      description: "Learn the basics of investing, risk management, and portfolio building",
      duration: "4 weeks",
      level: "Beginner",
      type: "Course",
      icon: <BookOpen className="h-5 w-5" />,
      progress: 0
    },
    {
      id: 2,
      title: "Building Wealth in the Black Community",
      description: "Strategies for creating generational wealth and supporting Black businesses",
      duration: "6 weeks",
      level: "Intermediate",
      type: "Course",
      icon: <TrendingUp className="h-5 w-5" />,
      progress: 0
    },
    {
      id: 3,
      title: "Understanding the Wealth Gap",
      description: "Deep dive into systemic barriers and how to overcome them",
      duration: "3 weeks",
      level: "Beginner",
      type: "Course",
      icon: <DollarSign className="h-5 w-5" />,
      progress: 0
    }
  ];

  const articles = [
    {
      title: "The Power of Community Investment",
      category: "Strategy",
      readTime: "5 min",
      author: "Dr. Sarah Johnson"
    },
    {
      title: "Breaking Down Investment Barriers",
      category: "Education",
      readTime: "8 min",
      author: "Marcus Williams"
    },
    {
      title: "Success Stories from Our Community",
      category: "Inspiration",
      readTime: "6 min",
      author: "Angela Davis"
    }
  ];

  const videos = [
    {
      title: "Getting Started with Community Investing",
      duration: "12:34",
      views: "2.3K",
      category: "Beginner"
    },
    {
      title: "Understanding Risk and Return",
      duration: "18:42",
      views: "1.8K",
      category: "Intermediate"
    },
    {
      title: "Building Your Investment Portfolio",
      duration: "24:15",
      views: "3.1K",
      category: "Advanced"
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner": return "bg-green-100 text-green-800";
      case "Intermediate": return "bg-yellow-100 text-yellow-800";
      case "Advanced": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Educational Resources
          </CardTitle>
          <CardDescription>
            Expand your knowledge with our comprehensive learning materials designed to empower your investment journey
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Featured Courses */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Featured Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Card key={course.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    {course.icon}
                    <Badge className={getLevelColor(course.level)}>
                      {course.level}
                    </Badge>
                  </div>
                  <Badge variant="outline">{course.type}</Badge>
                </div>
                <CardTitle className="text-lg">{course.title}</CardTitle>
                <CardDescription>{course.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Duration: {course.duration}</span>
                    <span>Progress: {course.progress}%</span>
                  </div>
                  <Button className="w-full" asChild>
                    <Link to={`/education/course/${course.id}`}>
                      {course.progress > 0 ? "Continue Learning" : "Start Course"}
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Articles */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Latest Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <Badge variant="outline">{article.category}</Badge>
                  <span className="text-sm text-gray-600">{article.readTime}</span>
                </div>
                <CardTitle className="text-lg">{article.title}</CardTitle>
                <CardDescription>By {article.author}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full" asChild>
                  <Link to={`/education/article/${index + 1}`}>Read Article</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Video Library */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Video Library</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {videos.map((video, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <Badge className={getLevelColor(video.category)}>
                    {video.category}
                  </Badge>
                  <div className="text-sm text-gray-600">
                    <Video className="h-4 w-4 inline mr-1" />
                    {video.duration}
                  </div>
                </div>
                <CardTitle className="text-lg">{video.title}</CardTitle>
                <CardDescription>{video.views} views</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full" asChild>
                  <Link to={`/education/video/${index + 1}`}>Watch Video</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Community Learning */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Community Learning
          </CardTitle>
          <CardDescription>
            Connect with other learners and share knowledge
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-3">Study Groups</h3>
              <p className="text-sm text-gray-600 mb-4">
                Join weekly study groups to discuss investment strategies and share experiences
              </p>
              <Button variant="outline" asChild>
                <Link to="/community/study-groups">Join Study Group</Link>
              </Button>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Ask the Community</h3>
              <p className="text-sm text-gray-600 mb-4">
                Get answers to your questions from experienced investors in our community
              </p>
              <Button variant="outline" asChild>
                <Link to="/forum">Visit Forum</Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EducationalResources;
