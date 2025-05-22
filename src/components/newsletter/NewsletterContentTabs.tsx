
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import NewsletterArchive from "./NewsletterArchive";
import NewsletterTestimonials from "./NewsletterTestimonials";

const NewsletterContentTabs = () => {
  return (
    <Tabs defaultValue="archive" className="mb-16">
      <TabsList className="mb-8 grid w-full grid-cols-2">
        <TabsTrigger value="archive">Newsletter Archive</TabsTrigger>
        <TabsTrigger value="testimonials">Subscriber Testimonials</TabsTrigger>
      </TabsList>
      
      <TabsContent value="archive">
        <NewsletterArchive />
      </TabsContent>
      
      <TabsContent value="testimonials">
        <NewsletterTestimonials />
      </TabsContent>
    </Tabs>
  );
};

export default NewsletterContentTabs;
