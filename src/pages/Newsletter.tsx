
import NewsletterBenefits from "@/components/newsletter/NewsletterBenefits";
import NewsletterStats from "@/components/newsletter/NewsletterStats";
import NewsletterSubscriptionCard from "@/components/newsletter/NewsletterSubscriptionCard";
import NewsletterContentTabs from "@/components/newsletter/NewsletterContentTabs";
import NewsletterCharts from "@/components/newsletter/NewsletterCharts";

const Newsletter = () => {
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold mb-3">Black Equity Pulse Newsletter</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay informed with the latest data, investment opportunities, and resources to help 
            build wealth in the Black community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16">
          <div className="md:col-span-7 lg:col-span-8">
            <NewsletterBenefits />
          </div>
          
          <div className="md:col-span-5 lg:col-span-4">
            <NewsletterSubscriptionCard />
          </div>
        </div>

        <div className="mb-16">
          <NewsletterStats />
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Newsletter Impact</h2>
          <NewsletterCharts />
        </div>
        
        <NewsletterContentTabs />
      </div>
    </div>
  );
};

export default Newsletter;
