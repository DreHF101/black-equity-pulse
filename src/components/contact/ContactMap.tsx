
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin } from 'lucide-react';

const ContactMap = () => {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5" />
          Our Location
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="bg-gray-100 rounded-lg p-8 text-center">
          <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Interactive Map</h3>
          <p className="text-gray-600 mb-4">
            123 Peachtree Street<br />
            Atlanta, GA 30309
          </p>
          <p className="text-sm text-gray-500">
            Interactive map integration would be implemented here in production
          </p>
        </div>
        
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Public Transportation</h4>
            <p className="text-gray-600">MARTA Red/Gold Line - Peachtree Center Station (0.3 miles)</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Parking</h4>
            <p className="text-gray-600">Visitor parking available in building garage</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ContactMap;
