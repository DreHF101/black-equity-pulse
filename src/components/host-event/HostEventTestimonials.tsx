
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";

const HostEventTestimonials = () => {
  return (
    <div className="mb-12 bg-gray-50 p-8 rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">Host Testimonials</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="bg-white">
          <CardContent className="pt-6">
            <p className="italic text-gray-600 mb-4">
              "Hosting financial literacy workshops allowed me to share knowledge that wasn't available 
              in my community growing up. Seeing participants open their first investment accounts was 
              incredibly rewarding."
            </p>
            <div className="flex items-center">
              <div className="h-10 w-10 rounded-full bg-green-200 flex items-center justify-center text-green-800 font-semibold">
                MJ
              </div>
              <div className="ml-3">
                <p className="font-medium">Marcus Johnson</p>
                <p className="text-sm text-gray-500">Financial Advisor & Workshop Host</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white">
          <CardContent className="pt-6">
            <p className="italic text-gray-600 mb-4">
              "Our entrepreneurship panel connected aspiring business owners with successful Black entrepreneurs 
              who provided practical advice and mentorship opportunities that continue today."
            </p>
            <div className="flex items-center">
              <div className="h-10 w-10 rounded-full bg-green-200 flex items-center justify-center text-green-800 font-semibold">
                TW
              </div>
              <div className="ml-3">
                <p className="font-medium">Tanya Williams</p>
                <p className="text-sm text-gray-500">Business Incubator Director</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white">
          <CardContent className="pt-6">
            <p className="italic text-gray-600 mb-4">
              "The homeownership workshop series we hosted resulted in 12 families purchasing their first 
              homes within six months. This is how we build generational wealth in our community."
            </p>
            <div className="flex items-center">
              <div className="h-10 w-10 rounded-full bg-green-200 flex items-center justify-center text-green-800 font-semibold">
                DR
              </div>
              <div className="ml-3">
                <p className="font-medium">David Robinson</p>
                <p className="text-sm text-gray-500">Community Housing Advocate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default HostEventTestimonials;
