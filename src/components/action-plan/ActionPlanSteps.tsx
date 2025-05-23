
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Target, 
  DollarSign, 
  TrendingUp, 
  Calendar, 
  Building2, 
  GraduationCap,
  Shield,
  Users
} from "lucide-react";
import { AssessmentFormData } from "@/components/investment-journey/types";

interface ActionPlanStepsProps {
  assessmentData: AssessmentFormData;
  completedSteps: string[];
  onStepComplete: (stepId: string) => void;
}

const ActionPlanSteps = ({ assessmentData, completedSteps, onStepComplete }: ActionPlanStepsProps) => {
  const [expandedStep, setExpandedStep] = useState<string | null>(null);
  
  const monthlyInvestment = Math.round((assessmentData.investmentAmount[0] || 1000) / 12);
  
  const actionSteps = [
    {
      id: "emergency-fund",
      icon: <Shield className="h-6 w-6 text-blue-600" />,
      title: "Set Up Emergency Fund",
      description: "Build 3-6 months of expenses in a Black-owned bank",
      timeline: "Month 1-2",
      priority: "High",
      progress: 0,
      details: [
        "Research Black-owned banks and credit unions in your area",
        "Calculate 3-6 months of essential expenses",
        "Open a high-yield savings account",
        "Set up automatic transfers",
        "Reach target emergency fund amount"
      ],
      resources: [
        "List of Black-owned banks",
        "Emergency fund calculator",
        "Budgeting worksheets"
      ]
    },
    {
      id: "investment-account",
      icon: <DollarSign className="h-6 w-6 text-green-600" />,
      title: "Open Investment Account",
      description: "Start with community development financial institutions (CDFIs)",
      timeline: "Month 1",
      priority: "High", 
      progress: 0,
      details: [
        "Research CDFIs and Black-owned investment platforms",
        "Compare fees and investment options",
        "Complete account application and verification",
        "Fund your account with initial investment",
        "Set up automatic monthly contributions"
      ],
      resources: [
        "CDFI directory",
        "Investment platform comparison",
        "Account setup guides"
      ]
    },
    {
      id: "monthly-investing",
      icon: <TrendingUp className="h-6 w-6 text-purple-600" />,
      title: "Begin Monthly Investing",
      description: `Invest $${monthlyInvestment} monthly in Black businesses`,
      timeline: "Ongoing",
      priority: "High",
      progress: 0,
      details: [
        "Set up automatic monthly investment transfers",
        "Research Black-owned businesses and funds",
        "Diversify across different sectors",
        "Monitor investment performance",
        "Increase contributions as income grows"
      ],
      resources: [
        "Black business directory",
        "Investment tracking tools",
        "Portfolio diversification guide"
      ]
    },
    {
      id: "portfolio-review",
      icon: <Calendar className="h-6 w-6 text-orange-600" />,
      title: "Quarterly Portfolio Review",
      description: "Review performance and community impact assessment",
      timeline: "Quarterly",
      priority: "Medium",
      progress: 0,
      details: [
        "Review investment performance",
        "Assess community impact metrics",
        "Rebalance portfolio if needed",
        "Update investment goals",
        "Plan for next quarter"
      ],
      resources: [
        "Performance tracking templates",
        "Impact measurement tools",
        "Rebalancing guides"
      ]
    },
    {
      id: "community-involvement",
      icon: <Users className="h-6 w-6 text-indigo-600" />,
      title: "Join Investment Community",
      description: "Connect with other Black investors and mentors",
      timeline: "Month 2-3",
      priority: "Medium",
      progress: 0,
      details: [
        "Join Black investor networks and forums",
        "Attend local investment meetups",
        "Find an investment mentor",
        "Share your journey and learnings",
        "Mentor others starting their journey"
      ],
      resources: [
        "Investor community directories",
        "Mentorship programs",
        "Event calendars"
      ]
    },
    {
      id: "financial-education",
      icon: <GraduationCap className="h-6 w-6 text-red-600" />,
      title: "Continuous Financial Education",
      description: "Expand your investment knowledge and skills",
      timeline: "Ongoing",
      priority: "Medium",
      progress: 0,
      details: [
        "Complete investment education courses",
        "Read financial books and resources",
        "Attend webinars and workshops",
        "Stay updated on market trends",
        "Learn about advanced investment strategies"
      ],
      resources: [
        "Recommended reading list",
        "Online course platforms",
        "Educational webinar calendar"
      ]
    },
    {
      id: "business-support",
      icon: <Building2 className="h-6 w-6 text-teal-600" />,
      title: "Support Black Businesses",
      description: "Actively support and invest in Black-owned businesses",
      timeline: "Ongoing",
      priority: "High",
      progress: 0,
      details: [
        "Shop at Black-owned businesses",
        "Invest in Black-owned startups",
        "Use Black-owned financial services",
        "Promote businesses in your network",
        "Consider starting your own business"
      ],
      resources: [
        "Black business directories",
        "Startup investment platforms",
        "Business development resources"
      ]
    },
    {
      id: "wealth-planning",
      icon: <Target className="h-6 w-6 text-pink-600" />,
      title: "Long-term Wealth Planning",
      description: "Plan for generational wealth transfer",
      timeline: "Year 1+",
      priority: "Medium",
      progress: 0,
      details: [
        "Create or update your will and estate plan",
        "Set up trusts for family members",
        "Plan for children's education funding",
        "Consider life insurance needs",
        "Develop succession planning for investments"
      ],
      resources: [
        "Estate planning guides",
        "Trust setup resources",
        "Education savings plans"
      ]
    }
  ];

  const handleStepToggle = (stepId: string) => {
    if (completedSteps.includes(stepId)) {
      return; // Don't allow unchecking completed steps
    }
    onStepComplete(stepId);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High": return "bg-red-100 text-red-800";
      case "Medium": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Your Step-by-Step Action Plan</CardTitle>
          <CardDescription>
            Follow these steps to build wealth within the Black community and achieve your financial goals
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {actionSteps.map((step, index) => (
              <Card key={step.id} className="border-l-4 border-l-green-500">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <Checkbox
                      id={step.id}
                      checked={completedSteps.includes(step.id)}
                      onCheckedChange={() => handleStepToggle(step.id)}
                      className="mt-1"
                    />
                    
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center space-x-3">
                        {step.icon}
                        <h3 className="text-lg font-semibold">{step.title}</h3>
                        <Badge className={getPriorityColor(step.priority)}>
                          {step.priority}
                        </Badge>
                        <Badge variant="outline">
                          Step {index + 1}
                        </Badge>
                      </div>
                      
                      <p className="text-gray-600">{step.description}</p>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>Timeline: {step.timeline}</span>
                        <span>•</span>
                        <span>Priority: {step.priority}</span>
                      </div>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setExpandedStep(expandedStep === step.id ? null : step.id)}
                      >
                        {expandedStep === step.id ? "Hide Details" : "View Details"}
                      </Button>
                      
                      {expandedStep === step.id && (
                        <div className="mt-4 p-4 bg-gray-50 rounded-lg space-y-4">
                          <div>
                            <h4 className="font-semibold mb-2">Action Items:</h4>
                            <ul className="space-y-1">
                              {step.details.map((detail, i) => (
                                <li key={i} className="text-sm text-gray-600 flex items-center">
                                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                                  {detail}
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold mb-2">Resources:</h4>
                            <ul className="space-y-1">
                              {step.resources.map((resource, i) => (
                                <li key={i} className="text-sm text-blue-600 hover:underline cursor-pointer">
                                  • {resource}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ActionPlanSteps;
