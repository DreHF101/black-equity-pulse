
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Megaphone, Users, Calendar, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

const OutreachRolesApplication = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "",
    skills: [],
    availability: "",
    motivation: "",
    socialMedia: ""
  });

  const outreachSkills = [
    "Event Planning",
    "Social Media Management",
    "Content Creation",
    "Public Speaking",
    "Community Organizing",
    "Marketing",
    "Partnership Development",
    "Communications",
    "Video Production",
    "Graphic Design"
  ];

  const handleSkillChange = (skill: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      skills: checked 
        ? [...prev.skills, skill]
        : prev.skills.filter(s => s !== skill)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Outreach roles application submitted:", formData);
    // Handle form submission
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-6">
          <Link to="/volunteer" className="mr-4">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-1 h-4 w-4" /> Back to Volunteer
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">Apply for Community Outreach Roles</h1>
            <p className="text-gray-600 mt-2">Help spread awareness and build our community</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Application Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Application Form</CardTitle>
                <CardDescription>
                  Tell us about your outreach and community engagement experience
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({...prev, name: e.target.value}))}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({...prev, phone: e.target.value}))}
                    />
                  </div>

                  <div>
                    <Label htmlFor="experience">Outreach/Marketing Experience</Label>
                    <Select value={formData.experience} onValueChange={(value) => setFormData(prev => ({...prev, experience: value}))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your experience level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner (0-1 years)</SelectItem>
                        <SelectItem value="intermediate">Intermediate (2-5 years)</SelectItem>
                        <SelectItem value="advanced">Advanced (5+ years)</SelectItem>
                        <SelectItem value="expert">Expert (10+ years)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Relevant Skills (select all that apply)</Label>
                    <div className="grid grid-cols-2 gap-3 mt-2">
                      {outreachSkills.map((skill) => (
                        <div key={skill} className="flex items-center space-x-2">
                          <Checkbox
                            id={skill}
                            checked={formData.skills.includes(skill)}
                            onCheckedChange={(checked) => handleSkillChange(skill, !!checked)}
                          />
                          <Label htmlFor={skill} className="text-sm">{skill}</Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="availability">Weekly Availability</Label>
                    <Select value={formData.availability} onValueChange={(value) => setFormData(prev => ({...prev, availability: value}))}>
                      <SelectTrigger>
                        <SelectValue placeholder="How many hours per week?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-5">1-5 hours per week</SelectItem>
                        <SelectItem value="5-10">5-10 hours per week</SelectItem>
                        <SelectItem value="10-20">10-20 hours per week</SelectItem>
                        <SelectItem value="20+">20+ hours per week</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="motivation">Why do you want to help with community outreach and awareness?</Label>
                    <Textarea
                      id="motivation"
                      value={formData.motivation}
                      onChange={(e) => setFormData(prev => ({...prev, motivation: e.target.value}))}
                      rows={4}
                    />
                  </div>

                  <div>
                    <Label htmlFor="socialMedia">Social Media/Portfolio Links (optional)</Label>
                    <Textarea
                      id="socialMedia"
                      placeholder="Share links to your social media profiles, portfolio, or previous work"
                      value={formData.socialMedia}
                      onChange={(e) => setFormData(prev => ({...prev, socialMedia: e.target.value}))}
                      rows={3}
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    Submit Application
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Information */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Megaphone className="h-5 w-5" />
                  Role Responsibilities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start">
                    <div className="h-2 w-2 rounded-full bg-orange-500 mt-2 mr-3 flex-shrink-0"></div>
                    <span>Organize community events and workshops</span>
                  </li>
                  <li className="flex items-start">
                    <div className="h-2 w-2 rounded-full bg-orange-500 mt-2 mr-3 flex-shrink-0"></div>
                    <span>Manage social media and communications</span>
                  </li>
                  <li className="flex items-start">
                    <div className="h-2 w-2 rounded-full bg-orange-500 mt-2 mr-3 flex-shrink-0"></div>
                    <span>Build partnerships with organizations</span>
                  </li>
                  <li className="flex items-start">
                    <div className="h-2 w-2 rounded-full bg-orange-500 mt-2 mr-3 flex-shrink-0"></div>
                    <span>Support forum moderation</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Community Reach
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center p-3 bg-orange-50 rounded-lg">
                    <p className="text-2xl font-bold text-orange-600">50K+</p>
                    <p className="text-sm text-gray-600">Social Media Reach</p>
                  </div>
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <p className="text-2xl font-bold text-blue-600">85</p>
                    <p className="text-sm text-gray-600">Events Organized</p>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <p className="text-2xl font-bold text-green-600">25</p>
                    <p className="text-sm text-gray-600">Partner Organizations</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Share2 className="h-5 w-5" />
                  Growth Opportunities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Event planning certification</li>
                  <li>• Digital marketing training</li>
                  <li>• Public speaking opportunities</li>
                  <li>• Community leadership roles</li>
                  <li>• Professional networking</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OutreachRolesApplication;
