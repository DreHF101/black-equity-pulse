
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";

export interface Article {
  title: string;
  url: string;
}

export interface Video {
  title: string;
  duration: string;
  url: string;
}

export interface Tool {
  title: string;
  description: string;
  url: string;
}

export interface Resources {
  articles: Article[];
  videos: Video[];
  tools: Tool[];
}

interface LearningResourcesProps {
  resources: Resources;
}

const LearningResources = ({ resources }: LearningResourcesProps) => {
  return (
    <>
      <h3 className="text-xl font-bold mt-12 mb-6">Learning Resources</h3>
      <Tabs defaultValue="articles" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-3 mb-8">
          <TabsTrigger value="articles">Articles</TabsTrigger>
          <TabsTrigger value="videos">Videos</TabsTrigger>
          <TabsTrigger value="tools">Financial Tools</TabsTrigger>
        </TabsList>
        
        <TabsContent value="articles">
          <Card>
            <CardHeader>
              <CardTitle>Educational Articles</CardTitle>
              <CardDescription>Curated articles on financial literacy and investment education</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {resources.articles.map((article, index) => (
                  <li key={index} className="border-b border-gray-100 pb-3 last:border-0">
                    <a href={article.url} className="flex items-center justify-between hover:text-green-700">
                      <span>{article.title}</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Link to="/investments/articles" className="w-full">
                <Button variant="outline" className="w-full">View All Articles</Button>
              </Link>
            </CardFooter>
          </Card>
        </TabsContent>
        
        <TabsContent value="videos">
          <Card>
            <CardHeader>
              <CardTitle>Educational Videos</CardTitle>
              <CardDescription>Video resources for visual learners</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {resources.videos.map((video, index) => (
                  <li key={index} className="border-b border-gray-100 pb-3 last:border-0">
                    <a href={video.url} className="flex items-center justify-between hover:text-green-700">
                      <span>{video.title}</span>
                      <span className="text-sm text-gray-500">{video.duration}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Link to="/investments/videos" className="w-full">
                <Button variant="outline" className="w-full">View All Videos</Button>
              </Link>
            </CardFooter>
          </Card>
        </TabsContent>
        
        <TabsContent value="tools">
          <Card>
            <CardHeader>
              <CardTitle>Financial Tools</CardTitle>
              <CardDescription>Interactive calculators and planning tools</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {resources.tools.map((tool, index) => (
                  <li key={index} className="border-b border-gray-100 pb-3 last:border-0">
                    <a href={tool.url} className="hover:text-green-700">
                      <div className="font-medium">{tool.title}</div>
                      <div className="text-sm text-gray-500">{tool.description}</div>
                    </a>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Link to="/investments/tools" className="w-full">
                <Button variant="outline" className="w-full">View All Tools</Button>
              </Link>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </>
  );
};

export default LearningResources;
