
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Shield, Users, BookOpen } from 'lucide-react';

const ForumGuidelinesHero = () => {
  return (
    <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-16">
      <div className="container mx-auto px-4 text-center">
        <Badge className="mb-4 bg-white/20 text-white border-white/30">
          <Shield className="h-4 w-4 mr-2" />
          Community Standards
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
          Forum Community Guidelines
        </h1>
        <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
          Building a respectful, inclusive, and productive community space for meaningful 
          discussions about economic empowerment and social justice.
        </p>
        
        <div className="flex flex-wrap justify-center gap-8 mt-12">
          <div className="flex items-center gap-3">
            <Users className="h-6 w-6" />
            <span className="text-lg">12,450+ Members</span>
          </div>
          <div className="flex items-center gap-3">
            <BookOpen className="h-6 w-6" />
            <span className="text-lg">8 Core Guidelines</span>
          </div>
          <div className="flex items-center gap-3">
            <Shield className="h-6 w-6" />
            <span className="text-lg">98.2% Compliance Rate</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForumGuidelinesHero;
