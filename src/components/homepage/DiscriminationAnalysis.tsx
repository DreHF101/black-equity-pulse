
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, ArrowRight } from 'lucide-react';

const DiscriminationAnalysis = () => {
  const discriminationAreas = [
    {
      title: "Racial Profiling & Disproportionate Stops",
      description: "Black individuals are 2.5x more likely to be stopped by police than White individuals",
      impact: "Creates systemic mistrust and perpetuates inequality",
      statistic: "2.5x higher stop rate"
    },
    {
      title: "Disproportionate Searches & Lower Success Rates",
      description: "Higher search rates for Black individuals despite lower contraband discovery rates",
      impact: "Indicates bias in search decisions and waste of resources",
      statistic: "3x more searches, 29% lower success rate"
    },
    {
      title: "Use of Force & Fatal Encounters",
      description: "Black Americans face disproportionate use of force and fatal police encounters",
      impact: "Causes community trauma and breakdown of police relations",
      statistic: "3x more likely to experience force"
    },
    {
      title: "Systemic Accountability Issues",
      description: "Limited accountability measures for discriminatory practices",
      impact: "Perpetuates cycle of discrimination and erodes justice system trust",
      statistic: "<2% of officers charged"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Addressing Systemic Discrimination
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Police discrimination against Black Americans manifests in various ways, rooted in systemic issues 
            and implicit biases within law enforcement. Understanding these patterns is crucial for reform.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {discriminationAreas.map((area, index) => (
            <Card key={index} className="border-red-100">
              <CardHeader>
                <CardTitle className="text-red-800 flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  {area.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-red-50 rounded-lg">
                  <p className="text-sm font-bold text-red-800">{area.statistic}</p>
                </div>
                <p className="text-sm text-gray-700">{area.description}</p>
                <div className="p-3 bg-orange-50 rounded-lg">
                  <p className="text-sm font-medium text-orange-800">Impact:</p>
                  <p className="text-sm text-orange-700">{area.impact}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center">
          <Button asChild className="bg-red-700 hover:bg-red-800 text-white font-semibold">
            <Link to="/statistics?category=crime">
              View Full Police Discrimination Analysis <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default DiscriminationAnalysis;
