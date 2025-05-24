
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus } from "lucide-react";

interface ForumHeaderProps {
  title: string;
  description?: string;
  onSearch?: (query: string) => void;
  showNewTopicButton?: boolean;
  onNewTopic?: () => void;
}

const ForumHeader = ({ 
  title, 
  description, 
  onSearch, 
  showNewTopicButton = false,
  onNewTopic 
}: ForumHeaderProps) => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (onSearch) {
      onSearch(query);
    }
  };

  return (
    <div className="bg-white border-b border-gray-200 mb-8">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
            {description && (
              <p className="text-lg text-gray-600 max-w-3xl">{description}</p>
            )}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 lg:items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="text"
                placeholder="Search discussions..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="pl-10 w-full sm:w-80 bg-white text-gray-900 placeholder-gray-500"
              />
            </div>
            
            {showNewTopicButton && onNewTopic && (
              <Button 
                onClick={onNewTopic}
                className="bg-green-700 hover:bg-green-800 text-white whitespace-nowrap"
              >
                <Plus className="h-4 w-4 mr-2" />
                New Topic
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForumHeader;
