
import { useState } from "react";
import { Check, ChevronDown, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { reportCategories } from "@/utils/reports";

interface ReportFilterProps {
  onFilterChange: (category: string) => void;
  activeFilter: string;
}

const ReportFilter = ({ onFilterChange, activeFilter }: ReportFilterProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (category: string) => {
    onFilterChange(category);
    setIsOpen(false);
  };

  // Get the current category name
  const getCurrentCategoryName = () => {
    if (activeFilter === "all") return "All Reports";
    const category = reportCategories.find(cat => cat.id === activeFilter);
    return category ? category.name : "All Reports";
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center">
          <Filter className="h-4 w-4 mr-2" />
          Filter Reports
        </CardTitle>
      </CardHeader>
      <CardContent>
        <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="w-full justify-between">
              {getCurrentCategoryName()}
              <ChevronDown className="h-4 w-4 ml-2" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-full" align="start">
            <DropdownMenuItem 
              className="flex items-center justify-between"
              onClick={() => handleSelect("all")}
            >
              All Reports
              {activeFilter === "all" && <Check className="h-4 w-4" />}
            </DropdownMenuItem>
            
            {reportCategories.map((category) => (
              <DropdownMenuItem
                key={category.id}
                className="flex items-center justify-between"
                onClick={() => handleSelect(category.id)}
              >
                {category.name}
                {activeFilter === category.id && <Check className="h-4 w-4" />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="mt-4 space-y-2">
          {reportCategories.map((category) => (
            <Button
              key={category.id}
              variant={activeFilter === category.id ? "default" : "ghost"}
              className={`w-full justify-start text-left ${
                activeFilter === category.id ? "bg-green-700 hover:bg-green-800" : ""
              }`}
              onClick={() => onFilterChange(category.id)}
            >
              {category.name}
            </Button>
          ))}
          <Button
            variant={activeFilter === "all" ? "default" : "ghost"}
            className={`w-full justify-start text-left ${
              activeFilter === "all" ? "bg-green-700 hover:bg-green-800" : ""
            }`}
            onClick={() => onFilterChange("all")}
          >
            All Reports
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ReportFilter;
