
import { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Book, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import SponsorshipOptions from "@/components/education/SponsorshipOptions";
import SponsorshipImpact from "@/components/education/SponsorshipImpact";
import SponsorshipTestimonials from "@/components/education/SponsorshipTestimonials";

const EducationSponsorship = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
    sponsorshipType: "",
    amount: "",
    agreeToTerms: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (checked: boolean) => {
    setFormData(prev => ({ ...prev, agreeToTerms: checked }));
  };

  const handleTypeSelection = (type: string) => {
    setFormData(prev => ({ ...prev, sponsorshipType: type }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.agreeToTerms) {
      toast.error("Please agree to the terms before submitting");
      return;
    }
    
    // In a real app, you'd submit to your backend here
    console.log("Sponsorship submission:", formData);
    
    toast.success("Thank you for your sponsorship interest!", {
      description: "Our team will contact you shortly to discuss next steps."
    });
    
    // Reset form
    setFormData({
      name: "",
      email: "",
      company: "",
      message: "",
      sponsorshipType: "",
      amount: "",
      agreeToTerms: false
    });
  };

  return (
    <div className="container max-w-7xl mx-auto py-10 px-4 md:px-6">
      {/* Hero Section */}
      <div className="mb-12 text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Education Sponsorship</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Help close the wealth gap by supporting financial literacy and investment 
          education programs in the Black community
        </p>
      </div>
      
      {/* Sponsorship Options Cards */}
      <SponsorshipOptions onSelectType={handleTypeSelection} selectedType={formData.sponsorshipType} />
      
      {/* Impact Statistics */}
      <SponsorshipImpact />
      
      {/* Testimonials */}
      <SponsorshipTestimonials />
      
      {/* Sponsorship Form */}
      <div className="mt-16 bg-gray-50 p-8 rounded-lg border">
        <h2 className="text-2xl font-bold mb-6">Become a Sponsor</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input 
                id="name" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name" 
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input 
                id="email" 
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com" 
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="company">Organization/Company (Optional)</Label>
              <Input 
                id="company" 
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Your organization" 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="amount">Sponsorship Amount ($)</Label>
              <Input 
                id="amount" 
                name="amount"
                type="number"
                value={formData.amount}
                onChange={handleChange}
                placeholder="1000" 
                required
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="message">How would you like to help?</Label>
            <Textarea 
              id="message" 
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your interest in sponsoring education initiatives..." 
              rows={4}
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Checkbox 
              id="terms" 
              checked={formData.agreeToTerms}
              onCheckedChange={handleCheckboxChange}
            />
            <label 
              htmlFor="terms" 
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              I agree to the sponsorship terms and conditions
            </label>
          </div>
          
          <Button type="submit" className="w-full md:w-auto bg-green-600 hover:bg-green-700">
            Submit Sponsorship Interest
          </Button>
        </form>
      </div>
    </div>
  );
};

export default EducationSponsorship;
