
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Upload, DollarSign, Users, Target, FileText } from "lucide-react";

const ProjectSubmissionForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    projectName: "",
    description: "",
    category: "",
    fundingGoal: [50000],
    duration: "",
    location: "",
    contactEmail: "",
    contactName: "",
    businessRegistered: false,
    taxExempt: false,
    previousFunding: "",
    teamSize: [1],
    communityImpact: "",
    businessPlan: null as File | null,
    financials: null as File | null,
  });

  const categories = [
    "Technology",
    "Real Estate", 
    "Business Development",
    "Education",
    "Health & Wellness",
    "Finance",
    "Art & Culture",
    "Food & Agriculture",
    "Community Services",
    "Environmental",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Project Submitted Successfully!",
      description: "Thank you for your submission. Our team will review your project and contact you within 5-7 business days.",
    });
    
    // Reset form
    setFormData({
      projectName: "",
      description: "",
      category: "",
      fundingGoal: [50000],
      duration: "",
      location: "",
      contactEmail: "",
      contactName: "",
      businessRegistered: false,
      taxExempt: false,
      previousFunding: "",
      teamSize: [1],
      communityImpact: "",
      businessPlan: null,
      financials: null,
    });
  };

  const handleFileUpload = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, [field]: file }));
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-6 w-6 text-green-600" />
            Submit Your Project for Community Investment
          </CardTitle>
          <CardDescription>
            Join our mission to build wealth within the Black community. 
            Submit your project for potential crowdfunding and investment opportunities.
          </CardDescription>
        </CardHeader>
      </Card>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Project Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Project Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="projectName">Project Name *</Label>
                <Input
                  id="projectName"
                  value={formData.projectName}
                  onChange={(e) => setFormData(prev => ({ ...prev, projectName: e.target.value }))}
                  placeholder="Enter your project name"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="category">Category *</Label>
                <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select project category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="description">Project Description *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Provide a detailed description of your project, its goals, and how it will benefit the Black community"
                rows={5}
                required
              />
            </div>

            <div>
              <Label htmlFor="communityImpact">Community Impact *</Label>
              <Textarea
                id="communityImpact"
                value={formData.communityImpact}
                onChange={(e) => setFormData(prev => ({ ...prev, communityImpact: e.target.value }))}
                placeholder="Describe the specific impact your project will have on the Black community"
                rows={4}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                  placeholder="City, State"
                />
              </div>
              
              <div>
                <Label htmlFor="duration">Project Duration</Label>
                <Select value={formData.duration} onValueChange={(value) => setFormData(prev => ({ ...prev, duration: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3-6 months">3-6 months</SelectItem>
                    <SelectItem value="6-12 months">6-12 months</SelectItem>
                    <SelectItem value="1-2 years">1-2 years</SelectItem>
                    <SelectItem value="2+ years">2+ years</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Funding Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Funding Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label>Funding Goal: ${formData.fundingGoal[0].toLocaleString()}</Label>
              <Slider
                value={formData.fundingGoal}
                onValueChange={(value) => setFormData(prev => ({ ...prev, fundingGoal: value }))}
                max={1000000}
                min={5000}
                step={5000}
                className="mt-2"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span>$5,000</span>
                <span>$1,000,000</span>
              </div>
            </div>

            <div>
              <Label htmlFor="previousFunding">Previous Funding</Label>
              <Select value={formData.previousFunding} onValueChange={(value) => setFormData(prev => ({ ...prev, previousFunding: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Have you received previous funding?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No previous funding</SelectItem>
                  <SelectItem value="under-50k">Under $50,000</SelectItem>
                  <SelectItem value="50k-250k">$50,000 - $250,000</SelectItem>
                  <SelectItem value="over-250k">Over $250,000</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Team Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Team Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label>Team Size: {formData.teamSize[0]} people</Label>
              <Slider
                value={formData.teamSize}
                onValueChange={(value) => setFormData(prev => ({ ...prev, teamSize: value }))}
                max={50}
                min={1}
                step={1}
                className="mt-2"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span>1 person</span>
                <span>50+ people</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="contactName">Contact Name *</Label>
                <Input
                  id="contactName"
                  value={formData.contactName}
                  onChange={(e) => setFormData(prev => ({ ...prev, contactName: e.target.value }))}
                  placeholder="Primary contact person"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="contactEmail">Contact Email *</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  value={formData.contactEmail}
                  onChange={(e) => setFormData(prev => ({ ...prev, contactEmail: e.target.value }))}
                  placeholder="contact@example.com"
                  required
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Legal & Compliance */}
        <Card>
          <CardHeader>
            <CardTitle>Legal & Compliance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="businessRegistered"
                checked={formData.businessRegistered}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, businessRegistered: checked as boolean }))}
              />
              <Label htmlFor="businessRegistered">Business is legally registered</Label>
            </div>
            
            <div className="flex items-center space-x-2">
              <Checkbox
                id="taxExempt"
                checked={formData.taxExempt}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, taxExempt: checked as boolean }))}
              />
              <Label htmlFor="taxExempt">Tax-exempt organization (501c3)</Label>
            </div>
          </CardContent>
        </Card>

        {/* Document Upload */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Supporting Documents
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="businessPlan">Business Plan (PDF)</Label>
              <Input
                id="businessPlan"
                type="file"
                accept=".pdf"
                onChange={handleFileUpload('businessPlan')}
                className="mt-2"
              />
              {formData.businessPlan && (
                <p className="text-sm text-green-600 mt-1">✓ {formData.businessPlan.name}</p>
              )}
            </div>
            
            <div>
              <Label htmlFor="financials">Financial Statements (PDF)</Label>
              <Input
                id="financials"
                type="file"
                accept=".pdf"
                onChange={handleFileUpload('financials')}
                className="mt-2"
              />
              {formData.financials && (
                <p className="text-sm text-green-600 mt-1">✓ {formData.financials.name}</p>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-center">
          <Button type="submit" size="lg" className="bg-green-700 hover:bg-green-800 px-12">
            Submit Project for Review
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ProjectSubmissionForm;
