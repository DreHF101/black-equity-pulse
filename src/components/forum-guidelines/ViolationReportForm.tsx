
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { AlertTriangle, Send } from 'lucide-react';

const ViolationReportForm = () => {
  const [formData, setFormData] = useState({
    reporterName: '',
    reporterEmail: '',
    violationType: '',
    postUrl: '',
    description: '',
    urgency: ''
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    toast({
      title: "Report Submitted",
      description: "Thank you for helping maintain our community standards. We'll review this report within 24 hours.",
    });
    
    setFormData({
      reporterName: '',
      reporterEmail: '',
      violationType: '',
      postUrl: '',
      description: '',
      urgency: ''
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-red-600" />
          Report a Violation
        </CardTitle>
        <p className="text-gray-600">
          Help us maintain community standards by reporting inappropriate content or behavior.
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="reporterName">Your Name</Label>
              <Input
                id="reporterName"
                value={formData.reporterName}
                onChange={(e) => handleChange('reporterName', e.target.value)}
                placeholder="Your name (optional)"
              />
            </div>
            <div>
              <Label htmlFor="reporterEmail">Your Email</Label>
              <Input
                id="reporterEmail"
                type="email"
                value={formData.reporterEmail}
                onChange={(e) => handleChange('reporterEmail', e.target.value)}
                placeholder="your.email@example.com"
                required
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="violationType">Violation Type</Label>
              <Select value={formData.violationType} onValueChange={(value) => handleChange('violationType', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select violation type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="spam">Spam/Self-promotion</SelectItem>
                  <SelectItem value="harassment">Harassment/Bullying</SelectItem>
                  <SelectItem value="discrimination">Discriminatory Language</SelectItem>
                  <SelectItem value="misinformation">Misinformation</SelectItem>
                  <SelectItem value="off-topic">Off-topic Content</SelectItem>
                  <SelectItem value="privacy">Privacy Violation</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="urgency">Urgency Level</Label>
              <Select value={formData.urgency} onValueChange={(value) => handleChange('urgency', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select urgency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low - Can wait 48+ hours</SelectItem>
                  <SelectItem value="medium">Medium - Review within 24 hours</SelectItem>
                  <SelectItem value="high">High - Needs immediate attention</SelectItem>
                  <SelectItem value="critical">Critical - Emergency response needed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div>
            <Label htmlFor="postUrl">Post/Content URL</Label>
            <Input
              id="postUrl"
              value={formData.postUrl}
              onChange={(e) => handleChange('postUrl', e.target.value)}
              placeholder="https://forum.example.com/topic/123"
              required
            />
          </div>
          
          <div>
            <Label htmlFor="description">Description of Violation</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Please provide specific details about how this content violates our community guidelines..."
              rows={4}
              required
            />
          </div>
          
          <Button type="submit" className="w-full">
            <Send className="mr-2 h-4 w-4" />
            Submit Report
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default ViolationReportForm;
