
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import NewsletterSubscriptionForm from "./NewsletterSubscriptionForm";

const NewsletterSubscriptionCard = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Subscribe Now</CardTitle>
        <CardDescription>
          Join thousands of subscribers receiving our quarterly updates.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <NewsletterSubscriptionForm />
      </CardContent>
    </Card>
  );
};

export default NewsletterSubscriptionCard;
