import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

const CommunityGuidelines = () => {
  return (
    <div className="max-w-4xl mx-auto mt-16">
      <h2 className="text-2xl font-bold mb-4">Community Guidelines</h2>
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold">Respect and Inclusion</h3>
              <p className="text-gray-600">
                Our community is committed to creating a respectful and inclusive environment for all members.
                Treat others with dignity and recognize the diversity of experiences within our community.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">Constructive Dialogue</h3>
              <p className="text-gray-600">
                Focus on constructive dialogue that advances our collective goals. Criticism should be
                respectful and aimed at building better solutions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">Data-Driven Discussions</h3>
              <p className="text-gray-600">
                Support claims with credible data and research when possible. We value evidence-based approaches
                to addressing community challenges.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">Community-Focused Solutions</h3>
              <p className="text-gray-600">
                Prioritize solutions that build community wealth and address systemic issues. We're here to
                create sustainable, long-term change.
              </p>
            </div>
            <div className="pt-2">
              <Button asChild variant="outline">
                <Link to="/forum-guidelines">
                  Read Full Community Guidelines
                </Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CommunityGuidelines;
