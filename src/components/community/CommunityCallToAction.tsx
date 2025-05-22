
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CommunityCallToAction = () => {
  return (
    <div className="max-w-4xl mx-auto text-center mt-20 mb-8">
      <h2 className="text-3xl font-bold mb-6">Join Us in Building Economic Equity</h2>
      <p className="text-lg mb-8">
        Black Equity Pulse is more than a platform—it's a movement to close the wealth gap through
        collective action, education, and strategic investment in our communities.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Button size="lg" className="bg-green-700 hover:bg-green-800 text-white">
          Join Our Community <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
        <Button size="lg" variant="outline" className="border-2 border-green-700 text-green-700 hover:bg-green-50">
          Learn About Investing
        </Button>
      </div>
    </div>
  );
};

export default CommunityCallToAction;
