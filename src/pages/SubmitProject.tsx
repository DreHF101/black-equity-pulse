
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Lightbulb, Upload, DollarSign, Users } from "lucide-react";

const SubmitProject = () => {
  const [formData, setFormData] = useState({
    projectName: "",
    category: "",
    description: "",
    fundingNeeded: "",
    timeline: "",
    impact: "",
    contact: "",
    email: "",
    termsAccepted: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Project submitted:", formData);
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4">Submit Your Project</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Have a project that can help empower the Black community? Submit it for 
          potential funding and support through our community investment platform.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-6 w-6 text-yellow-500" />
                Project Submission Form
              </CardTitle>
              <CardDescription>
                Tell us about your project and how it will benefit the community
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="projectName">Project Name *</Label>
                  <Input
                    id="projectName"
                    value={formData.projectName}
                    onChange={(e) => setFormData(prev => ({...prev, projectName: e.target.value}))}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="category">Project Category *</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({...prev, category: value}))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="education">Education & Training</SelectItem>
                      <SelectItem value="business">Black Business Development</SelectItem>
                      <SelectItem value="housing">Housing & Real Estate</SelectItem>
                      <SelectItem value="technology">Technology & Innovation</SelectItem>
                      <SelectItem value="healthcare">Healthcare & Wellness</SelectItem>
                      <SelectItem value="finance">Financial Services</SelectItem>
                      <SelectItem value="community">Community Development</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="description">Project Description *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({...prev, description: e.target.value}))}
                    rows={4}
                    placeholder="Describe your project, its goals, and how it will benefit the Black community..."
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fundingNeeded">Funding Needed</Label>
                    <Input
                      id="fundingNeeded"
                      value={formData.fundingNeeded}
                      onChange={(e) => setFormData(prev => ({...prev, fundingNeeded: e.target.value}))}
                      placeholder="e.g., $50,000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="timeline">Project Timeline</Label>
                    <Input
                      id="timeline"
                      value={formData.timeline}
                      onChange={(e) => setFormData(prev => ({...prev, timeline: e.target.value}))}
                      placeholder="e.g., 6 months"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="impact">Expected Community Impact *</Label>
                  <Textarea
                    id="impact"
                    value={formData.impact}
                    onChange={(e) => setFormData(prev => ({...prev, impact: e.target.value}))}
                    rows={3}
                    placeholder="How will this project specifically benefit the Black community? Include measurable outcomes if possible..."
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="contact">Contact Name *</Label>
                    <Input
                      id="contact"
                      value={formData.contact}
                      onChange={(e) => setFormData(prev => ({...prev, contact: e.target.value}))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                      required
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="terms"
                    checked={formData.termsAccepted}
                    onCheckedChange={(checked) => setFormData(prev => ({...prev, termsAccepted: !!checked}))}
                  />
                  <Label htmlFor="terms" className="text-sm">
                    I agree to the terms and conditions and understand that my project will be reviewed by our team
                  </Label>
                </div>

                <Button type="submit" className="w-full" disabled={!formData.termsAccepted}>
                  Submit Project for Review
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5 text-blue-600" />
                Submission Process
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-3 text-sm">
                <li className="flex items-start">
                  <span className="font-bold text-blue-600 mr-2">1.</span>
                  <span>Submit your project details</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-blue-600 mr-2">2.</span>
                  <span>Our team reviews your submission</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-blue-600 mr-2">3.</span>
                  <span>We may request additional information</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-blue-600 mr-2">4.</span>
                  <span>Approved projects are featured for funding</span>
                </li>
              </ol>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-green-600" />
                Funding Types
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>• Community crowdfunding</li>
                <li>• Direct investment opportunities</li>
                <li>• Grant-based funding</li>
                <li>• Revenue-sharing partnerships</li>
                <li>• Equity investment</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SubmitProject;
