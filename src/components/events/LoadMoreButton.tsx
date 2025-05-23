
import { Button } from "@/components/ui/button";

interface LoadMoreButtonProps {
  onClick: () => void;
  visible: boolean;
}

const LoadMoreButton = ({ onClick, visible }: LoadMoreButtonProps) => {
  if (!visible) return null;
  
  return (
    <div className="text-center mt-8">
      <Button onClick={onClick} variant="outline">
        Load More Events
      </Button>
    </div>
  );
};

export default LoadMoreButton;
