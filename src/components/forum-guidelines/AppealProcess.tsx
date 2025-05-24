
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Scale, FileText, Clock, CheckCircle } from 'lucide-react';

const AppealProcess = () => {
  const [appealForm, setAppealForm] = useState({
    username: '',
    email: '',
    actionType: '',
    actionDate: '',
    caseId: '',
    reason: ''
  });
  const { toast } = useToast();

  const handleAppealSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    toast({
      title: "Appeal Submitted",
      description: "Your appeal has been submitted and will be reviewed within 48 hours. You'll receive an email update.",
    });
    
    setAppealForm({
      username: '',
      email: '',
      actionType: '',
      actionDate: '',
      caseId: '',
      reason: ''
    });
  };

  const handleAppealChange = (field: string, value: string) => {
    setAppealForm(prev => ({ ...prev, [field]: value }));
  };

  const appealSteps = [
    {
      icon: <FileText className="h-6 w-6 text-blue-600" />,
      title: "Submit Appeal",
      description: "Fill out the appeal form with details about your case"
    },
    {
      icon: <Clock className="h-6 w-6 text-yellow-600" />,
      title: "Review Process",
      description: "Our team reviews your appeal within 48 hours"
    },
    {
      icon: <CheckCircle className="h-6 w-6 text-green-600" />,
      title: "Decision",
      description: "Receive notification of the appeal decision via email"
    }
  ];

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Scale className="h-5 w-5 text-blue-600" />
          Appeal Process
        </CardTitle>
        <p className="text-gray-600">
          If you believe a moderation action was taken in error, you can submit an appeal.
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {appealSteps.map((step, index) => (
            <div key={index} className="text-center space-y-2">
              <div className="flex justify-center">{step.icon}</div>
              <h4 className="font-semibold">{step.title}</h4>
              <p className="text-sm text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
        
        <form onSubmit={handleAppealSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                value={appealForm.username}
                onChange={(e) => handleAppealChange('username', e.target.value)}
                placeholder="Your forum username"
                required
              />
            </div>
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={appealForm.email}
                onChange={(e) => handleAppealChange('email', e.target.value)}
                placeholder="your.email@example.com"
                required
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="actionType">Type of Action</Label>
              <Select value={appealForm.actionType} onValueChange={(value) => handleAppealChange('actionType', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select action type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="warning">Warning</SelectItem>
                  <SelectItem value="post-removal">Post Removal</SelectItem>
                  <SelectItem value="temporary-suspension">Temporary Suspension</SelectItem>
                  <SelectItem value="permanent-ban">Permanent Ban</SelectItem>
                  <SelectItem value="content-restriction">Content Restriction</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="actionDate">Date of Action</Label>
              <Input
                id="actionDate"
                type="date"
                value={appealForm.actionDate}
                onChange={(e) => handleAppealChange('actionDate', e.target.value)}
                required
              />
            </div>
          </div>
          
          <div>
            <Label htmlFor="caseId">Case ID (if available)</Label>
            <Input
              id="caseId"
              value={appealForm.caseId}
              onChange={(e) => handleAppealChange('caseId', e.target.value)}
              placeholder="MOD-001 (optional)"
            />
          </div>
          
          <div>
            <Label htmlFor="reason">Reason for Appeal</Label>
            <Textarea
              id="reason"
              value={appealForm.reason}
              onChange={(e) => handleAppealChange('reason', e.target.value)}
              placeholder="Please explain why you believe this action was taken in error. Include any relevant context or evidence..."
              rows={4}
              required
            />
          </div>
          
          <Button type="submit" className="w-full">
            Submit Appeal
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default AppealProcess;
