
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const TeamMembers = () => {
  // Sample team members - replace with actual team data
  const teamMembers = [
    {
      name: "Dr. Maya Johnson",
      role: "Founder & Executive Director",
      image: "/placeholder.svg",
      bio: "Dr. Johnson has over 15 years of experience in economic policy and community development."
    },
    {
      name: "Marcus Williams",
      role: "Data Science Director",
      image: "/placeholder.svg",
      bio: "Marcus leads our data collection and analysis efforts, bringing 10+ years of experience in statistical analysis."
    },
    {
      name: "Keisha Robinson",
      role: "Investment Strategist",
      image: "/placeholder.svg",
      bio: "With a background in finance and investment banking, Keisha guides our investment opportunities and strategies."
    },
    {
      name: "Anthony Parker",
      role: "Community Engagement Manager",
      image: "/placeholder.svg",
      bio: "Anthony works directly with community organizations to ensure our initiatives address real community needs."
    },
    {
      name: "Tasha Washington",
      role: "Education Program Director",
      image: "/placeholder.svg",
      bio: "Tasha develops our educational resources and financial literacy programs for the community."
    },
    {
      name: "James Carter",
      role: "Technology Director",
      image: "/placeholder.svg",
      bio: "James oversees our digital platforms and ensures our data is accessible and user-friendly."
    }
  ];

  return (
    <div>
      <div className="text-center mb-12">
        <h3 className="text-2xl font-bold mb-4">Meet Our Team</h3>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Our diverse team of experts is passionate about empowering the Black community 
          through data-driven insights and strategic investments.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teamMembers.map((member, index) => (
          <Card key={index} className="overflow-hidden">
            <CardContent className="p-0">
              <div className="bg-green-100 p-6 flex justify-center">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={member.image} alt={member.name} />
                  <AvatarFallback className="bg-green-700 text-white text-xl">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
              </div>
              <div className="p-6">
                <h4 className="text-lg font-bold">{member.name}</h4>
                <p className="text-green-700 mb-3">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TeamMembers;
