
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ProjectFiltersProps {
  categoryFilter: string;
  onCategoryChange: (value: string) => void;
  statusFilter: string;
  onStatusChange: (value: string) => void;
  sortOrder: string;
  onSortOrderChange: (value: string) => void;
}

const ProjectFilters = ({ 
  categoryFilter, 
  onCategoryChange,
  statusFilter,
  onStatusChange,
  sortOrder,
  onSortOrderChange
}: ProjectFiltersProps) => {
  return (
    <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
      <Select value={categoryFilter} onValueChange={onCategoryChange}>
        <SelectTrigger className="w-full sm:w-[140px]">
          <SelectValue placeholder="Category" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Categories</SelectItem>
          <SelectItem value="Tech">Technology</SelectItem>
          <SelectItem value="Real Estate">Real Estate</SelectItem>
          <SelectItem value="Business">Business</SelectItem>
          <SelectItem value="Education">Education</SelectItem>
          <SelectItem value="Health">Health</SelectItem>
          <SelectItem value="Finance">Finance</SelectItem>
        </SelectContent>
      </Select>

      <Select value={statusFilter} onValueChange={onStatusChange}>
        <SelectTrigger className="w-full sm:w-[140px]">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="active">Active</SelectItem>
          <SelectItem value="funded">Funded</SelectItem>
          <SelectItem value="completed">Completed</SelectItem>
        </SelectContent>
      </Select>

      <Select value={sortOrder} onValueChange={onSortOrderChange}>
        <SelectTrigger className="w-full sm:w-[140px]">
          <SelectValue placeholder="Sort" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="newest">Newest First</SelectItem>
          <SelectItem value="funded">Most Funded</SelectItem>
          <SelectItem value="backers">Most Backers</SelectItem>
          <SelectItem value="endingSoon">Ending Soon</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default ProjectFilters;
