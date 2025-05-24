
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Clock, Users, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

const ContactInfo = () => {
  return (
    <div className="space-y-6">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl text-gray-900">Get In Touch</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-start gap-4">
            <Phone className="h-6 w-6 text-green-600 mt-1" />
            <div>
              <h3 className="font-semibold text-gray-900">Phone</h3>
              <p className="text-gray-600">+1 (555) 123-4567</p>
              <p className="text-sm text-gray-500">Monday - Friday, 9 AM - 6 PM EST</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <Mail className="h-6 w-6 text-green-600 mt-1" />
            <div>
              <h3 className="font-semibold text-gray-900">Email</h3>
              <p className="text-gray-600">contact@blackequitypulse.org</p>
              <p className="text-sm text-gray-500">We respond within 24 hours</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <MapPin className="h-6 w-6 text-green-600 mt-1" />
            <div>
              <h3 className="font-semibold text-gray-900">Office</h3>
              <p className="text-gray-600">123 Peachtree Street</p>
              <p className="text-gray-600">Atlanta, GA 30309</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <Clock className="h-6 w-6 text-green-600 mt-1" />
            <div>
              <h3 className="font-semibold text-gray-900">Business Hours</h3>
              <p className="text-gray-600">Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p className="text-gray-600">Saturday: 10:00 AM - 2:00 PM</p>
              <p className="text-gray-600">Sunday: Closed</p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl text-gray-900">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button asChild variant="outline" className="w-full justify-start">
            <Link to="/forum">
              <Users className="h-4 w-4 mr-2" />
              Join Community Forum
            </Link>
          </Button>
          
          <Button asChild variant="outline" className="w-full justify-start">
            <Link to="/investments">
              <Briefcase className="h-4 w-4 mr-2" />
              Explore Investments
            </Link>
          </Button>
          
          <Button asChild variant="outline" className="w-full justify-start">
            <Link to="/contribute">
              <Mail className="h-4 w-4 mr-2" />
              Support Our Mission
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default ContactInfo;
