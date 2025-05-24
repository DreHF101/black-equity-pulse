
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface MobileAuthButtonsProps {
  onCloseMenu: () => void;
}

const MobileAuthButtons = ({ onCloseMenu }: MobileAuthButtonsProps) => {
  return (
    <div className="pt-4 flex flex-col space-y-2">
      <Button asChild variant="authLogin" className="w-full justify-center">
        <Link to="/auth" onClick={onCloseMenu}>
          <span>Log in</span>
        </Link>
      </Button>
      
      <Button asChild variant="authSignup" className="w-full justify-center">
        <Link to="/auth" onClick={onCloseMenu}>
          <span>Sign up</span>
        </Link>
      </Button>
    </div>
  );
};

export default MobileAuthButtons;
