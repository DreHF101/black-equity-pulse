
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface MobileAuthButtonsProps {
  onCloseMenu: () => void;
}

const MobileAuthButtons = ({ onCloseMenu }: MobileAuthButtonsProps) => {
  return (
    <div className="pt-4 flex flex-col space-y-2">
      <Button asChild variant="outline" className="w-full justify-center border-gray-300 text-gray-700 hover:bg-gray-50">
        <Link to="/auth" onClick={onCloseMenu}>
          <span className="text-gray-700 font-medium">Log in</span>
        </Link>
      </Button>
      
      <Button asChild className="w-full justify-center bg-green-600 hover:bg-green-700 text-white font-bold">
        <Link to="/auth" onClick={onCloseMenu}>
          <span className="text-white font-bold">Sign up</span>
        </Link>
      </Button>
    </div>
  );
};

export default MobileAuthButtons;
