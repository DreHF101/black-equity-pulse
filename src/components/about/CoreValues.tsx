
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, HeartHandshake, LineChart, Target, Users } from "lucide-react";

const CoreValues = () => {
  const values = [
    {
      icon: <LineChart className="h-6 w-6 text-green-700" />,
      title: "Data-Driven",
      description: "We believe in the power of accurate, comprehensive data to inform decisions, drive change, and measure progress."
    },
    {
      icon: <Users className="h-6 w-6 text-green-700" />,
      title: "Community-Focused",
      description: "Everything we do is centered around empowering the Black community and addressing its specific needs and challenges."
    },
    {
      icon: <HeartHandshake className="h-6 w-6 text-green-700" />,
      title: "Equity & Justice",
      description: "We are committed to promoting equity, addressing systemic inequalities, and working toward economic justice."
    },
    {
      icon: <Target className="h-6 w-6 text-green-700" />,
      title: "Transparency",
      description: "We maintain transparency in our data collection, analysis, and reporting, ensuring accountability and trust."
    },
    {
      icon: <CheckCircle className="h-6 w-6 text-green-700" />,
      title: "Integrity",
      description: "We uphold the highest standards of integrity in our work, ensuring accuracy, honesty, and ethical practices."
    }
  ];

  return (
    <div>
      <div className="text-center mb-12">
        <h3 className="text-2xl font-bold mb-4">The Values That Guide Our Work</h3>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Our core values reflect our commitment to empowering the Black community 
          through data-driven insights, strategic investments, and educational resources.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {values.map((value, index) => (
          <Card key={index} className="bg-white">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="mt-1">
                  {value.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2">{value.title}</h4>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CoreValues;
