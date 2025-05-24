
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, Users, Briefcase } from 'lucide-react';

const CommunityImpact = () => {
  return (
    <section className="py-16 bg-green-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-green-800 mb-4">Community Impact</h2>
          <p className="text-xl text-green-700 max-w-3xl mx-auto">
            Together, we're building economic power and creating positive change in our community.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <Card className="text-center bg-white border-green-200">
            <CardHeader>
              <DollarSign className="h-12 w-12 mx-auto text-green-600 mb-2" />
              <CardTitle className="text-2xl text-green-800">$2.3M</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-green-700">Wealth circulated in community</p>
            </CardContent>
          </Card>
          
          <Card className="text-center bg-white border-green-200">
            <CardHeader>
              <Users className="h-12 w-12 mx-auto text-green-600 mb-2" />
              <CardTitle className="text-2xl text-green-800">15,400+</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-green-700">Active community members</p>
            </CardContent>
          </Card>
          
          <Card className="text-center bg-white border-green-200">
            <CardHeader>
              <Briefcase className="h-12 w-12 mx-auto text-green-600 mb-2" />
              <CardTitle className="text-2xl text-green-800">850+</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-green-700">Black-owned businesses supported</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default CommunityImpact;
