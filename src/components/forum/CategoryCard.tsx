
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ForumCategory } from "@/types/forum";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, TrendingUp, Home, Briefcase, Users, BarChart } from "lucide-react";

// Map category icon names to Lucide components
const iconMap: Record<string, React.ReactNode> = {
  BookOpen: <BookOpen className="h-6 w-6 text-green-700" />,
  TrendingUp: <TrendingUp className="h-6 w-6 text-green-700" />,
  Home: <Home className="h-6 w-6 text-green-700" />,
  Briefcase: <Briefcase className="h-6 w-6 text-green-700" />,
  Users: <Users className="h-6 w-6 text-green-700" />,
  BarChart: <BarChart className="h-6 w-6 text-green-700" />
};

interface CategoryCardProps {
  category: ForumCategory;
  topicCount: number;
}

const CategoryCard = ({ category, topicCount }: CategoryCardProps) => {
  return (
    <Link to={`/forum/category/${category.id}`}>
      <Card className="hover:shadow-md transition-shadow h-full">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div className="mr-4">
              {iconMap[category.iconName]}
            </div>
            <div className="text-sm text-gray-500 whitespace-nowrap">
              {topicCount} {topicCount === 1 ? 'topic' : 'topics'}
            </div>
          </div>
          <CardTitle className="mt-2">{category.name}</CardTitle>
          <CardDescription>{category.description}</CardDescription>
        </CardHeader>
        <CardContent className="pt-0 pb-4">
          <div className="flex items-center text-sm text-green-700 font-medium mt-2">
            View Discussions
            <ArrowRight className="ml-1 h-4 w-4" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default CategoryCard;
