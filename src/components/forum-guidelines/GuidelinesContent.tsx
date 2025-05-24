
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, MessageSquare, Shield, Users, BookOpen, AlertTriangle, CheckCircle, Globe } from 'lucide-react';

const GuidelinesContent = () => {
  const guidelines = [
    {
      icon: <Heart className="h-6 w-6 text-red-600" />,
      title: "Respect and Inclusion",
      description: "Treat all community members with dignity and respect. Embrace diversity of thoughts, experiences, and backgrounds.",
      details: [
        "Use inclusive language that welcomes all community members",
        "Avoid discriminatory language based on race, gender, religion, or other characteristics",
        "Respect different perspectives and lived experiences",
        "Foster an environment where everyone feels safe to participate"
      ]
    },
    {
      icon: <MessageSquare className="h-6 w-6 text-blue-600" />,
      title: "Constructive Dialogue",
      description: "Engage in thoughtful, solution-oriented discussions that advance our collective goals.",
      details: [
        "Focus on issues and ideas rather than personal attacks",
        "Provide constructive feedback and suggestions",
        "Ask clarifying questions when you don't understand",
        "Build upon others' ideas rather than dismissing them"
      ]
    },
    {
      icon: <BookOpen className="h-6 w-6 text-green-600" />,
      title: "Evidence-Based Discussions",
      description: "Support your claims with credible sources and data when possible.",
      details: [
        "Cite reliable sources for statistical claims",
        "Distinguish between facts and opinions",
        "Acknowledge when information is anecdotal or based on personal experience",
        "Be open to changing your mind when presented with new evidence"
      ]
    },
    {
      icon: <Users className="h-6 w-6 text-purple-600" />,
      title: "Community-Focused Solutions",
      description: "Prioritize discussions that build community wealth and address systemic issues.",
      details: [
        "Focus on solutions that benefit the broader community",
        "Consider long-term impact over short-term gains",
        "Discuss strategies for collective economic empowerment",
        "Share resources and opportunities with the community"
      ]
    },
    {
      icon: <Shield className="h-6 w-6 text-amber-600" />,
      title: "Privacy Protection",
      description: "Protect your own and others' privacy and personal information.",
      details: [
        "Never share personal financial information publicly",
        "Respect others' privacy when sharing experiences",
        "Use discretion when discussing specific companies or individuals",
        "Report any attempts to solicit personal information"
      ]
    },
    {
      icon: <CheckCircle className="h-6 w-6 text-teal-600" />,
      title: "Stay On Topic",
      description: "Keep discussions relevant to the forum category and community mission.",
      details: [
        "Post in the appropriate forum category",
        "Keep discussions relevant to economic empowerment themes",
        "Use clear, descriptive titles for your posts",
        "Search existing topics before creating duplicates"
      ]
    },
    {
      icon: <AlertTriangle className="h-6 w-6 text-orange-600" />,
      title: "Report Violations",
      description: "Help maintain community standards by reporting inappropriate content.",
      details: [
        "Use the report function for posts that violate guidelines",
        "Provide specific details about guideline violations",
        "Don't engage with trolls or inflammatory content",
        "Trust the moderation process to handle violations"
      ]
    },
    {
      icon: <Globe className="h-6 w-6 text-indigo-600" />,
      title: "No Spam or Self-Promotion",
      description: "Avoid excessive self-promotion and maintain focus on community value.",
      details: [
        "Limit promotional content to designated areas",
        "Ensure all shared content provides value to the community",
        "Don't repeatedly post the same content",
        "Disclose any financial interests in recommended products/services"
      ]
    }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Community Guidelines</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          These guidelines help us maintain a productive, respectful, and inclusive environment 
          for all community members to engage in meaningful discussions.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {guidelines.map((guideline, index) => (
          <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3 mb-2">
                {guideline.icon}
                <Badge variant="secondary">{index + 1}</Badge>
              </div>
              <CardTitle className="text-xl">{guideline.title}</CardTitle>
              <p className="text-gray-600">{guideline.description}</p>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {guideline.details.map((detail, detailIndex) => (
                  <li key={detailIndex} className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{detail}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default GuidelinesContent;
