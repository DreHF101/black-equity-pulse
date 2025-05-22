
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

// Forum data for the community page
const discussionForums = [
  {
    id: 1,
    title: "Investment Strategies",
    description: "Discuss effective investment strategies for building wealth in our community.",
    posts: 124,
    members: 432
  },
  {
    id: 2,
    title: "First-Time Homebuying",
    description: "Get advice and support for navigating the home buying process.",
    posts: 98,
    members: 376
  },
  {
    id: 3,
    title: "Small Business Support",
    description: "Resources and networking for Black entrepreneurs and small business owners.",
    posts: 156,
    members: 523
  },
  {
    id: 4,
    title: "Financial Education",
    description: "Share resources and discuss strategies for improving financial literacy.",
    posts: 87,
    members: 401
  },
  {
    id: 5,
    title: "Community Advocacy",
    description: "Organize and discuss initiatives to address systemic disparities in our communities.",
    posts: 112,
    members: 389
  }
];

const ForumsTab = () => {
  return (
    <div className="grid grid-cols-1 gap-6">
      <h3 className="text-2xl font-semibold">Join the Conversation</h3>
      <p className="text-gray-600 mb-4">
        Connect with community members, share knowledge, ask questions, and collaborate on solutions.
      </p>
      {discussionForums.map((forum) => (
        <Card key={forum.id} className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>{forum.title}</CardTitle>
            <CardDescription>{forum.description}</CardDescription>
          </CardHeader>
          <CardFooter className="flex justify-between border-t pt-4">
            <div className="text-sm text-gray-500">
              <span className="font-medium">{forum.posts}</span> posts • <span className="font-medium">{forum.members}</span> members
            </div>
            <Button variant="outline" className="text-green-700 border-green-700 hover:bg-green-50" asChild>
              <Link to={`/forum/${forum.id}`}>
                View Forum
              </Link>
            </Button>
          </CardFooter>
        </Card>
      ))}
      
      <div className="flex justify-center mt-4">
        <Button className="bg-green-700 hover:bg-green-800" asChild>
          <Link to="/forum">
            View All Forums <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default ForumsTab;
