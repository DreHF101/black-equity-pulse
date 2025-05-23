
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  imageSrc?: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "Sponsoring the financial literacy program allowed our organization to directly impact over 300 young people in the community. The results were impressive - we saw a significant increase in savings rates and financial awareness.",
    author: "Dr. Amara Johnson",
    role: "Community Foundation Director",
  },
  {
    id: 2,
    quote: "Our company's sponsorship of the investment education workshops created a direct pathway to developing new Black investors. The curriculum was excellent, and the outcomes measurable and meaningful.",
    author: "Marcus Bellamy",
    role: "Corporate Responsibility Manager",
  },
  {
    id: 3,
    quote: "As an educator who benefited from these programs, I've seen firsthand how financial education changes lives. Now I'm proud to give back by sponsoring more educational initiatives.",
    author: "Tasha Williams",
    role: "Former Program Participant & Current Sponsor",
  },
];

const SponsorshipTestimonials = () => {
  return (
    <div className="my-16">
      <h2 className="text-2xl font-bold mb-6 text-center">What Our Sponsors Say</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((testimonial, i) => (
          <Card key={testimonial.id} className={cn("h-full flex flex-col")}>
            <CardContent className="pt-6 flex-1">
              <div className="relative">
                <svg 
                  className="absolute -top-6 -left-2 h-12 w-12 text-green-100 transform -rotate-6" 
                  fill="currentColor" 
                  viewBox="0 0 32 32"
                  aria-hidden="true"
                >
                  <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                </svg>
                <p className="relative text-gray-700 italic">{testimonial.quote}</p>
              </div>
            </CardContent>
            <CardFooter className="border-t py-4">
              <div className="flex items-center space-x-4">
                <Avatar>
                  <AvatarImage src={testimonial.imageSrc} />
                  <AvatarFallback className="bg-green-100 text-green-800">
                    {testimonial.author.split(' ').map(name => name[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{testimonial.author}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SponsorshipTestimonials;
