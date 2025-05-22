
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    id: 1,
    name: "Darnell Washington",
    role: "Small Business Owner",
    avatar: "DW",
    quote: "The quarterly updates on market trends have been invaluable for my business planning. I've implemented several strategies from the newsletter that have helped me secure funding and expand my operations."
  },
  {
    id: 2,
    name: "Tasha Johnson",
    role: "Community Organizer",
    avatar: "TJ",
    quote: "I use the statistics and research from this newsletter to advocate for policy changes in my community. The data is presented in an accessible way that makes it easy to understand complex economic issues."
  },
  {
    id: 3,
    name: "Marcus Brown",
    role: "Financial Advisor",
    avatar: "MB",
    quote: "As a financial advisor working primarily with Black clients, this newsletter provides me with crucial insights that I can share with my clients. The investment opportunities section has been particularly useful."
  },
  {
    id: 4,
    name: "Aisha Williams",
    role: "College Student",
    avatar: "AW",
    quote: "I started reading this newsletter in my senior year of college, and it has completely changed how I think about my financial future. I've learned so much about building wealth that wasn't taught in school."
  },
  {
    id: 5,
    name: "Kevin Roberts",
    role: "Real Estate Investor",
    avatar: "KR",
    quote: "The housing market analysis has guided several of my investment decisions. I appreciate how the newsletter connects economic data to practical action steps."
  },
  {
    id: 6,
    name: "LaTonya Davis",
    role: "Nonprofit Director",
    avatar: "LD",
    quote: "Our nonprofit uses the educational resources from the newsletter in our community workshops. The content is engaging and helps us explain financial concepts in relatable terms."
  }
];

const NewsletterTestimonials = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {testimonials.map((testimonial) => (
        <Card key={testimonial.id} className="bg-slate-50 border-none">
          <CardContent className="pt-6">
            <div className="mb-4">
              <svg
                className="h-8 w-8 text-slate-300"
                fill="currentColor"
                viewBox="0 0 32 32"
                aria-hidden="true"
              >
                <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
              </svg>
            </div>
            <p className="text-slate-700 italic">{testimonial.quote}</p>
          </CardContent>
          <CardFooter className="border-t border-slate-100 bg-slate-50 px-6 py-4">
            <div className="flex items-center space-x-4">
              <Avatar className="h-9 w-9 bg-green-700 text-white">
                <AvatarFallback>{testimonial.avatar}</AvatarFallback>
              </Avatar>
              <div>
                <div className="text-sm font-medium">{testimonial.name}</div>
                <div className="text-sm text-slate-500">{testimonial.role}</div>
              </div>
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
};

export default NewsletterTestimonials;
