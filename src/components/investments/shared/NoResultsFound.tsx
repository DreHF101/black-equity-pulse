
import { Button } from "@/components/ui/button";

interface NoResultsFoundProps {
  title?: string;
  description?: string;
  resetFilters?: () => void;
  className?: string;
}

const NoResultsFound = ({
  title = "No results found",
  description = "Try adjusting your search filters",
  resetFilters,
  className
}: NoResultsFoundProps) => {
  return (
    <div className={`text-center py-10 ${className}`}>
      <h3 className="text-xl font-medium mb-2">{title}</h3>
      <p className="text-gray-500 mb-4">{description}</p>
      {resetFilters && (
        <Button variant="outline" onClick={resetFilters}>
          Reset Filters
        </Button>
      )}
    </div>
  );
};

export default NoResultsFound;
