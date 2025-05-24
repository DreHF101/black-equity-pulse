
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";
import { Heart, Coins, DollarSign, Lightbulb, Users, GraduationCap } from "lucide-react";
import SponsorEducationCard from "@/components/education/SponsorEducationCard";

const ContributeOptions = [
  {
    id: "donate",
    title: "Donate",
    description: "Make a direct financial contribution to support our work",
    icon: <Heart className="h-6 w-6 text-rose-500" />,
    link: "/donate",
    buttonText: "Make a Donation"
  },
  {
    id: "invest",
    title: "Invest",
    description: "Invest in Black-owned businesses and community projects",
    icon: <Coins className="h-6 w-6 text-amber-500" />,
    link: "/investments",
    buttonText: "Explore Investments"
  },
  {
    id: "sponsor",
    title: "Sponsor",
    description: "Support specific initiatives like education and events",
    icon: <DollarSign className="h-6 w-6 text-green-500" />,
    link: "/contribute", // Updated to stay on contribute page since education-sponsorship doesn't exist
    buttonText: "Sponsor Programs"
  },
  {
    id: "volunteer",
    title: "Volunteer",
    description: "Contribute your time and skills to our initiatives",
    icon: <Users className="h-6 w-6 text-blue-500" />,
    link: "/forum", // Updated to forum since volunteer page doesn't exist
    buttonText: "Join Community"
  },
  {
    id: "ideas",
    title: "Submit Ideas",
    description: "Share your revolutionary ideas for community investment and empowerment",
    icon: <Lightbulb className="h-6 w-6 text-purple-500" />,
    link: "/submit-project", // Updated to submit-project page
    buttonText: "Submit Your Idea"
  }
];

const Contribute = () => {
  const [activeTab, setActiveTab] = useState("ways");
  
  return (
    <div className="container max-w-7xl mx-auto py-10 px-4 md:px-6">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Contribute to Economic Empowerment
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Join our mission to flip the Black-White wealth gap by 2040 through education, 
          investment, and community empowerment.
        </p>
      </div>
      
      <Tabs defaultValue="ways" className="mb-16">
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
          <TabsTrigger value="ways" onClick={() => setActiveTab("ways")}>
            Ways to Help
          </TabsTrigger>
          <TabsTrigger value="featured" onClick={() => setActiveTab("featured")}>
            Featured Initiative
          </TabsTrigger>
          <TabsTrigger value="impact" onClick={() => setActiveTab("impact")}>
            Your Impact
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="ways" className="mt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ContributeOptions.map((option) => (
              <div 
                key={option.id}
                className="border rounded-lg p-6 shadow-sm hover:shadow transition-shadow duration-200"
              >
                <div className="flex items-center mb-4">
                  {option.icon}
                  <h3 className="text-xl font-bold ml-3">{option.title}</h3>
                </div>
                <p className="text-gray-600 mb-6">{option.description}</p>
                <Button asChild>
                  <Link to={option.link}>{option.buttonText}</Link>
                </Button>
              </div>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="featured" className="mt-8">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-8">
            <div className="flex items-center mb-6">
              <GraduationCap className="h-10 w-10 text-green-600" />
              <h3 className="text-2xl font-bold ml-4">Featured: Education Sponsorship</h3>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <p className="text-lg mb-4">
                  Education is the foundation of economic empowerment. By sponsoring our financial 
                  literacy and investment education programs, you directly contribute to building 
                  wealth in the Black community.
                </p>
                
                <div className="bg-white rounded-lg p-6 mb-6">
                  <h4 className="text-lg font-semibold mb-3">Your sponsorship will:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center mr-2 mt-0.5">
                        <svg className="h-3 w-3 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span>Fund financial literacy workshops in communities with limited resources</span>
                    </li>
                    <li className="flex items-start">
                      <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center mr-2 mt-0.5">
                        <svg className="h-3 w-3 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span>Create educational materials on investing, saving, and building credit</span>
                    </li>
                    <li className="flex items-start">
                      <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center mr-2 mt-0.5">
                        <svg className="h-3 w-3 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span>Support youth financial education programs in schools</span>
                    </li>
                    <li className="flex items-start">
                      <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center mr-2 mt-0.5">
                        <svg className="h-3 w-3 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span>Train community educators on financial empowerment</span>
                    </li>
                  </ul>
                </div>
                
                <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
                  <Link to="/contribute">Learn More About Sponsorship</Link>
                </Button>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-md">
                <div className="aspect-video bg-gray-100 rounded flex items-center justify-center mb-4">
                  <GraduationCap className="h-16 w-16 text-gray-400" />
                </div>
                <h4 className="text-lg font-semibold mb-2">Educational Impact</h4>
                <p>
                  Over the past year, our education initiatives have reached more than 5,000 
                  individuals across 25 cities, resulting in:
                </p>
                <ul className="mt-4 space-y-2">
                  <li className="flex items-center">
                    <span className="font-semibold text-green-600 mr-2">78%</span>
                    <span>of participants opening investment accounts</span>
                  </li>
                  <li className="flex items-center">
                    <span className="font-semibold text-green-600 mr-2">65%</span>
                    <span>increase in financial confidence scores</span>
                  </li>
                  <li className="flex items-center">
                    <span className="font-semibold text-green-600 mr-2">42%</span>
                    <span>reduction in high-interest debt among participants</span>
                  </li>
                  <li className="flex items-center">
                    <span className="font-semibold text-green-600 mr-2">350+</span>
                    <span>new small business plans developed</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="impact" className="mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <div className="bg-blue-50 rounded-lg p-6 text-center">
              <h3 className="text-3xl font-bold text-blue-600 mb-2">$2.4M</h3>
              <p>Raised for community investment</p>
            </div>
            <div className="bg-green-50 rounded-lg p-6 text-center">
              <h3 className="text-3xl font-bold text-green-600 mb-2">5,200+</h3>
              <p>People reached through education</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-6 text-center">
              <h3 className="text-3xl font-bold text-purple-600 mb-2">42</h3>
              <p>Black-owned businesses funded</p>
            </div>
            <div className="bg-amber-50 rounded-lg p-6 text-center">
              <h3 className="text-3xl font-bold text-amber-600 mb-2">18%</h3>
              <p>Increase in community wealth</p>
            </div>
          </div>
          
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold mb-4">How Your Contribution Makes a Difference</h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Every dollar contributed directly supports our mission to close the wealth gap through
              investment, education, and community empowerment.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SponsorEducationCard />
            
            <div className="border rounded-lg p-6 shadow-sm">
              <div className="mb-4">
                <Coins className="h-10 w-10 text-amber-500" />
              </div>
              <h3 className="text-xl font-bold mb-2">Direct Investment</h3>
              <p className="text-gray-600 mb-6">
                Invest directly in Black-owned businesses and community development projects.
              </p>
              <Button asChild>
                <Link to="/investments">Invest Now</Link>
              </Button>
            </div>
            
            <div className="border rounded-lg p-6 shadow-sm">
              <div className="mb-4">
                <Users className="h-10 w-10 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold mb-2">Join Community</h3>
              <p className="text-gray-600 mb-6">
                Share your knowledge and skills to support our mission and community.
              </p>
              <Button asChild>
                <Link to="/forum">Join Forum</Link>
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Contribute;
