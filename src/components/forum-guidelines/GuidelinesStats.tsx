
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, Shield, Users, AlertTriangle, CheckCircle, Clock, MessageSquare, Ban } from 'lucide-react';

const GuidelinesStats = () => {
  const stats = [
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      title: "Active Members",
      value: "12,450",
      change: "+8.3%",
      trend: "up",
      description: "Community members following guidelines"
    },
    {
      icon: <Shield className="h-8 w-8 text-green-600" />,
      title: "Compliance Rate",
      value: "98.2%",
      change: "+0.5%",
      trend: "up",
      description: "Posts meeting community standards"
    },
    {
      icon: <MessageSquare className="h-8 w-8 text-purple-600" />,
      title: "Posts Moderated",
      value: "2,847",
      change: "-12%",
      trend: "down",
      description: "Monthly moderation actions"
    },
    {
      icon: <AlertTriangle className="h-8 w-8 text-amber-600" />,
      title: "Active Reports",
      value: "23",
      change: "-18%",
      trend: "down",
      description: "Pending violation reports"
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-teal-600" />,
      title: "Resolved Cases",
      value: "1,256",
      change: "+3.2%",
      trend: "up",
      description: "Successfully resolved violations"
    },
    {
      icon: <Clock className="h-8 w-8 text-indigo-600" />,
      title: "Response Time",
      value: "4.2 hrs",
      change: "-0.8 hrs",
      trend: "up",
      description: "Average response to reports"
    },
    {
      icon: <Ban className="h-8 w-8 text-red-600" />,
      title: "Permanent Bans",
      value: "18",
      change: "-67%",
      trend: "down",
      description: "This quarter vs last quarter"
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-emerald-600" />,
      title: "Community Health",
      value: "94%",
      change: "+2%",
      trend: "up",
      description: "Overall community satisfaction"
    }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Community Health Metrics</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Real-time statistics showing how our community guidelines are working to maintain a healthy forum environment.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                {stat.icon}
                <div className={`flex items-center gap-1 text-sm ${
                  stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  <TrendingUp className={`h-4 w-4 ${stat.trend === 'down' ? 'rotate-180' : ''}`} />
                  {stat.change}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
              <h4 className="font-semibold text-gray-700 mb-1">{stat.title}</h4>
              <p className="text-sm text-gray-500">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default GuidelinesStats;
