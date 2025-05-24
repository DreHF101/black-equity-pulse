
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, MapPin } from 'lucide-react';

const ContactHero = () => {
  return (
    <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-16">
      <div className="container mx-auto px-4 text-center">
        <Badge className="mb-4 bg-white/20 text-white border-white/30">
          <Mail className="h-4 w-4 mr-2" />
          Get In Touch
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Contact Black Equity Pulse
        </h1>
        <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
          We're here to answer your questions, discuss partnership opportunities, 
          and support your journey toward economic empowerment.
        </p>
        
        <div className="flex flex-wrap justify-center gap-8 mt-12">
          <div className="flex items-center gap-3">
            <Phone className="h-6 w-6" />
            <span className="text-lg">+1 (555) 123-4567</span>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="h-6 w-6" />
            <span className="text-lg">contact@blackequitypulse.org</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="h-6 w-6" />
            <span className="text-lg">Atlanta, GA</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactHero;
