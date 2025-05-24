
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, PlusCircle, Filter } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface ForumHeaderProps {
  title: string;
  description?: string;
  onSearch?: (query: string) => void;
  showNewTopicButton?: boolean;
}

const ForumHeader = ({ 
  title, 
  description, 
  onSearch,
  showNewTopicButton = true 
}: ForumHeaderProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchQuery);
    }
  };
  
  return (
    <div className="bg-gradient-to-r from-green-800 to-green-700 text-white p-8 rounded-lg mb-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white">{title}</h1>
        {description && (
          <p className="text-white mb-6 md:text-lg max-w-3xl">{description}</p>
        )}
        
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
          <form onSubmit={handleSearch} className="flex-1">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
              <Input
                type="search"
                placeholder="Search forum discussions..."
                className="pl-10 w-full bg-white text-gray-800 placeholder:text-gray-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </form>
          
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-green-800 font-medium"
            >
              <Filter className="mr-2 h-4 w-4" />
              <span className="text-current">Filter</span>
            </Button>
            
            {showNewTopicButton && (
              <Button 
                variant="white" 
                onClick={() => navigate('/forum/new')}
                className="bg-white text-green-800 hover:bg-gray-100 font-medium"
              >
                <PlusCircle className="mr-2 h-4 w-4" />
                <span className="text-green-800">New Topic</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForumHeader;
