
import { Progress } from "@/components/ui/progress";

interface JourneyHeroProps {
  journeyProgress: number;
}

const JourneyHero = ({ journeyProgress }: JourneyHeroProps) => {
  return (
    <div className="text-center mb-12">
      <h1 className="text-4xl md:text-5xl font-bold mb-6">
        Start Your Investment Journey
      </h1>
      <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8">
        Join our mission to close the racial wealth gap by 2040. Together, we can create a more 
        equitable economic future through strategic investments in the Black community.
      </p>
      
      {/* Progress Indicator */}
      <div className="max-w-2xl mx-auto mb-8">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Your Journey Progress</span>
          <span>{journeyProgress}% Complete</span>
        </div>
        <Progress value={journeyProgress} className="h-3" />
      </div>
    </div>
  );
};

export default JourneyHero;
