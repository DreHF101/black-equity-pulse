
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const NewsletterSignup = () => {
  return (
    <div className="mb-8">
      <Card className="bg-gradient-to-r from-green-800 to-green-700 border-none">
        <CardContent className="p-8">
          <div className="md:flex md:items-center md:justify-between">
            <div className="mb-6 md:mb-0 md:mr-6">
              <h2 className="text-2xl font-bold text-white mb-2">
                Stay Updated on Community Events
              </h2>
              <p className="text-green-100">
                Subscribe to our newsletter to receive notifications about upcoming events, 
                workshops, and investment opportunities.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Input 
                placeholder="Enter your email" 
                className="bg-white border-transparent focus:border-green-300"
              />
              <Button variant="white" className="whitespace-nowrap">
                Subscribe
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default NewsletterSignup;
