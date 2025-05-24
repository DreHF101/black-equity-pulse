
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Users, MessageSquare, Clock, CheckCircle } from 'lucide-react';

const ContactStats = () => {
  const stats = [
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      title: "Community Members",
      value: "12,450+",
      description: "Active members in our community"
    },
    {
      icon: <MessageSquare className="h-8 w-8 text-green-600" />,
      title: "Messages Received",
      value: "3,280",
      description: "This month across all channels"
    },
    {
      icon: <Clock className="h-8 w-8 text-amber-600" />,
      title: "Response Time",
      value: "< 4 hours",
      description: "Average response time"
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-purple-600" />,
      title: "Resolution Rate",
      value: "98.5%",
      description: "Successfully resolved inquiries"
    }
  ];

  return (
    <div className="mb-16">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Contact Statistics</h2>
        <p className="text-lg text-gray-600">Our commitment to responsive communication</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex justify-center mb-4">
                {stat.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{stat.value}</h3>
              <h4 className="font-semibold text-gray-700 mb-1">{stat.title}</h4>
              <p className="text-sm text-gray-500">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ContactStats;
