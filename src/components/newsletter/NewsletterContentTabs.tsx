
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import NewsletterArchive from "./NewsletterArchive";
import NewsletterTestimonials from "./NewsletterTestimonials";
import NewsletterFeatured from "./NewsletterFeatured";

const NewsletterContentTabs = () => {
  return (
    <Tabs defaultValue="archive" className="mb-16">
      <TabsList className="mb-8 grid w-full grid-cols-3">
        <TabsTrigger value="archive">Newsletter Archive</TabsTrigger>
        <TabsTrigger value="featured">Featured Content</TabsTrigger>
        <TabsTrigger value="testimonials">Subscriber Testimonials</TabsTrigger>
      </TabsList>
      
      <TabsContent value="archive">
        <NewsletterArchive />
      </TabsContent>
      
      <TabsContent value="featured">
        <NewsletterFeatured />
      </TabsContent>
      
      <TabsContent value="testimonials">
        <NewsletterTestimonials />
      </TabsContent>
    </Tabs>
  );
};

export default NewsletterContentTabs;
