import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ForumTopic } from "@/types/forum";
import { Link } from "react-router-dom";
import { CalendarClock, UsersRound, PenLine, ExternalLink, ArrowUpRight } from "lucide-react";

interface ForumSidebarProps {
  recentTopics: ForumTopic[];
}

const ForumSidebar = ({ recentTopics }: ForumSidebarProps) => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Forum Guidelines</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-sm">
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>Be respectful and considerate of all community members</li>
              <li>Back up claims with credible sources when possible</li>
              <li>Keep discussions on-topic within their respective categories</li>
              <li>Protect your privacy - avoid sharing personal financial information</li>
              <li>Report posts that violate community standards</li>
            </ul>
          </div>
          <Button asChild className="w-full" variant="outline">
            <Link to="/forum-guidelines">
              <PenLine className="mr-2 h-4 w-4" />
              Read Full Guidelines
            </Link>
          </Button>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Recent Topics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {recentTopics.map((topic) => (
            <Link to={`/forum/${topic.id}`} key={topic.id} className="flex items-start gap-3 hover:bg-muted/50 p-2 rounded-md transition-colors">
              <Avatar className="h-8 w-8">
                <AvatarImage src={topic.author.avatar} />
                <AvatarFallback>{topic.author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="space-y-1 min-w-0">
                <p className="text-sm font-medium line-clamp-1">{topic.title}</p>
                <p className="text-xs text-gray-500">by {topic.author.name}</p>
              </div>
            </Link>
          ))}
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Community Events</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3">
            <CalendarClock className="h-9 w-9 text-green-700 p-1" />
            <div>
              <p className="text-sm font-medium">Financial Literacy Workshop</p>
              <p className="text-xs text-gray-500">June 15, 2025 • Virtual</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <UsersRound className="h-9 w-9 text-green-700 p-1" />
            <div>
              <p className="text-sm font-medium">Community Investment Forum</p>
              <p className="text-xs text-gray-500">June 22, 2025 • Atlanta, GA</p>
            </div>
          </div>
          <Button asChild variant="outline" className="w-full">
            <Link to="/events">
              View All Events <ArrowUpRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">External Resources</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="text-sm space-y-3">
            <a href="#" className="flex items-center text-green-700 hover:underline">
              <ExternalLink className="mr-2 h-4 w-4" />
              U.S. Census Bureau Data Portal
            </a>
            <a href="#" className="flex items-center text-green-700 hover:underline">
              <ExternalLink className="mr-2 h-4 w-4" />
              Bureau of Justice Statistics
            </a>
            <a href="#" className="flex items-center text-green-700 hover:underline">
              <ExternalLink className="mr-2 h-4 w-4" />
              Economic Policy Institute Research
            </a>
            <a href="#" className="flex items-center text-green-700 hover:underline">
              <ExternalLink className="mr-2 h-4 w-4" />
              HUD Housing Discrimination Resources
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ForumSidebar;
