
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const CallToAction = () => {
  return (
    <div className="bg-green-700 text-white rounded-lg p-8 mt-16 text-center">
      <h3 className="text-2xl font-bold mb-4">Ready to Make an Impact?</h3>
      <p className="text-lg mb-6">
        Join thousands of investors who are actively working to close the wealth gap and empower the Black community.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Button variant="white" size="lg" asChild>
          <Link to="/start-investment-journey">Start Your Investment Journey</Link>
        </Button>
        <Button variant="whiteOutline" size="lg" asChild>
          <Link to="/community">Join Our Community</Link>
        </Button>
      </div>
    </div>
  );
};

export default CallToAction;
