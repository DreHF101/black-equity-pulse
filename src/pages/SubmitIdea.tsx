
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Lightbulb, Zap, Target, Rocket } from "lucide-react";

const SubmitIdea = () => {
  const [formData, setFormData] = useState({
    ideaTitle: "",
    category: "",
    description: "",
    solution: "",
    impact: "",
    implementation: "",
    contact: "",
    email: "",
    anonymous: false,
    termsAccepted: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Idea submitted:", formData);
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4">Submit Your Revolutionary Idea</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Have an innovative idea for community investment, empowerment, or closing the wealth gap? 
          Share your vision with us and help shape the future of Black economic empowerment.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-6 w-6 text-yellow-500" />
                Revolutionary Idea Submission
              </CardTitle>
              <CardDescription>
                Share your innovative ideas for community empowerment and wealth building
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="ideaTitle">Idea Title *</Label>
                  <Input
                    id="ideaTitle"
                    value={formData.ideaTitle}
                    onChange={(e) => setFormData(prev => ({...prev, ideaTitle: e.target.value}))}
                    placeholder="Give your idea a compelling title"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="category">Category *</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({...prev, category: value}))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select the best category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="investment">Investment Innovation</SelectItem>
                      <SelectItem value="education">Financial Education</SelectItem>
                      <SelectItem value="technology">Technology Solutions</SelectItem>
                      <SelectItem value="community">Community Building</SelectItem>
                      <SelectItem value="business">Black Business Support</SelectItem>
                      <SelectItem value="policy">Policy & Advocacy</SelectItem>
                      <SelectItem value="wealth">Wealth Circulation</SelectItem>
                      <SelectItem value="other">Other Revolutionary Ideas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="description">What's the Problem? *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({...prev, description: e.target.value}))}
                    rows={3}
                    placeholder="What specific problem or challenge are you addressing in the Black community?"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="solution">Your Revolutionary Solution *</Label>
                  <Textarea
                    id="solution"
                    value={formData.solution}
                    onChange={(e) => setFormData(prev => ({...prev, solution: e.target.value}))}
                    rows={4}
                    placeholder="Describe your innovative solution. Be as detailed and creative as possible..."
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="impact">Expected Impact *</Label>
                  <Textarea
                    id="impact"
                    value={formData.impact}
                    onChange={(e) => setFormData(prev => ({...prev, impact: e.target.value}))}
                    rows={3}
                    placeholder="How will this idea help close the wealth gap and empower the Black community?"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="implementation">Implementation Vision</Label>
                  <Textarea
                    id="implementation"
                    value={formData.implementation}
                    onChange={(e) => setFormData(prev => ({...prev, implementation: e.target.value}))}
                    rows={3}
                    placeholder="How do you envision this idea being implemented? What resources would be needed?"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="contact">Your Name</Label>
                    <Input
                      id="contact"
                      value={formData.contact}
                      onChange={(e) => setFormData(prev => ({...prev, contact: e.target.value}))}
                      placeholder="Leave blank to submit anonymously"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                      placeholder="For follow-up (optional)"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="anonymous"
                      checked={formData.anonymous}
                      onCheckedChange={(checked) => setFormData(prev => ({...prev, anonymous: !!checked}))}
                    />
                    <Label htmlFor="anonymous" className="text-sm">
                      Submit this idea anonymously
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="terms"
                      checked={formData.termsAccepted}
                      onCheckedChange={(checked) => setFormData(prev => ({...prev, termsAccepted: !!checked}))}
                    />
                    <Label htmlFor="terms" className="text-sm">
                      I agree that my idea may be shared with the community for feedback and potential development
                    </Label>
                  </div>
                </div>

                <Button type="submit" className="w-full" disabled={!formData.termsAccepted}>
                  Submit Revolutionary Idea
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-purple-600" />
                What We're Looking For
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start">
                  <Target className="h-4 w-4 text-purple-600 mt-0.5 mr-2 flex-shrink-0" />
                  <span>Innovative solutions for wealth building</span>
                </li>
                <li className="flex items-start">
                  <Target className="h-4 w-4 text-purple-600 mt-0.5 mr-2 flex-shrink-0" />
                  <span>Creative approaches to community investment</span>
                </li>
                <li className="flex items-start">
                  <Target className="h-4 w-4 text-purple-600 mt-0.5 mr-2 flex-shrink-0" />
                  <span>Technology solutions for financial empowerment</span>
                </li>
                <li className="flex items-start">
                  <Target className="h-4 w-4 text-purple-600 mt-0.5 mr-2 flex-shrink-0" />
                  <span>Novel educational and outreach methods</span>
                </li>
                <li className="flex items-start">
                  <Target className="h-4 w-4 text-purple-600 mt-0.5 mr-2 flex-shrink-0" />
                  <span>Policy innovations and advocacy strategies</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Rocket className="h-5 w-5 text-blue-600" />
                Idea Development Process
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-3 text-sm">
                <li className="flex items-start">
                  <span className="font-bold text-blue-600 mr-2">1.</span>
                  <span>Submit your revolutionary idea</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-blue-600 mr-2">2.</span>
                  <span>Community review and feedback</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-blue-600 mr-2">3.</span>
                  <span>Feasibility assessment</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-blue-600 mr-2">4.</span>
                  <span>Development and implementation planning</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-blue-600 mr-2">5.</span>
                  <span>Potential funding and support</span>
                </li>
              </ol>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-50 to-pink-50">
            <CardHeader>
              <CardTitle className="text-purple-800">Revolutionary Impact</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-purple-700">
                The best ideas have the potential to be developed into actual programs, 
                receive funding, and create lasting change in the Black community.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SubmitIdea;
