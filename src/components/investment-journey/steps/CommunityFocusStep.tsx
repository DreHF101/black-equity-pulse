
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { AssessmentFormData } from "../types";

interface CommunityFocusStepProps {
  formData: AssessmentFormData;
  handleCommunityFocusChange: (focus: string, checked: boolean) => void;
}

const COMMUNITY_FOCUS_AREAS = [
  "Black-owned technology companies",
  "Community real estate development",
  "Educational institutions and programs",
  "Healthcare and wellness businesses",
  "Financial services and banking",
  "Retail and consumer goods",
  "Professional services",
  "Arts and entertainment"
];

const CommunityFocusStep = ({ formData, handleCommunityFocusChange }: CommunityFocusStepProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Community Focus Areas</CardTitle>
        <CardDescription>Which areas of community development interest you most? (Select all that apply)</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {COMMUNITY_FOCUS_AREAS.map((focus) => (
          <div key={focus} className="flex items-center space-x-2">
            <Checkbox
              id={focus}
              checked={formData.communityFocus.includes(focus)}
              onCheckedChange={(checked) => handleCommunityFocusChange(focus, checked as boolean)}
            />
            <Label htmlFor={focus}>{focus}</Label>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default CommunityFocusStep;
