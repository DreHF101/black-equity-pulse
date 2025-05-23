
import { ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { TeamMember } from "@/types/investments";

interface TeamTabProps {
  team?: TeamMember[];
}

const TeamTab = ({ team = [] }: TeamTabProps) => {
  const displayTeam = team.length > 0 ? team : defaultTeam;
  
  return (
    <div className="py-6">
      <h2 className="text-2xl font-semibold mb-6">Leadership Team</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {displayTeam.map((member, index) => (
          <Card key={index} className="overflow-hidden">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/3">
                <img 
                  src={member.photoUrl || "/placeholder.svg"} 
                  alt={member.name} 
                  className="w-full h-40 md:h-full object-cover"
                />
              </div>
              <div className="md:w-2/3 p-4">
                <h3 className="font-bold text-lg mb-1">{member.name}</h3>
                <p className="text-purple-600 text-sm mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
                
                {member.linkedin && (
                  <a 
                    href={member.linkedin} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-purple-600 hover:text-purple-800 mt-2 text-sm"
                  >
                    LinkedIn Profile
                    <ExternalLink className="h-3 w-3 ml-1" />
                  </a>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

const defaultTeam = [
  {
    name: "Jasmine Williams",
    role: "CEO & Founder",
    bio: "Serial entrepreneur with 10+ years of experience in the tech industry. Previously founded two successful startups.",
    photoUrl: "/placeholder.svg",
    linkedin: "https://linkedin.com"
  },
  {
    name: "Marcus Johnson",
    role: "CTO",
    bio: "Former senior engineer at Google with expertise in AI and machine learning. MS in Computer Science from MIT.",
    photoUrl: "/placeholder.svg",
    linkedin: "https://linkedin.com"
  },
  {
    name: "Aisha Thompson",
    role: "COO",
    bio: "Operations expert with background in scaling startups from seed to Series B. MBA from Wharton.",
    photoUrl: "/placeholder.svg",
    linkedin: "https://linkedin.com"
  }
];

export default TeamTab;
