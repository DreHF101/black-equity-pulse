
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle, Ban, Clock, MessageCircle } from 'lucide-react';

const CommunityStandards = () => {
  const violations = [
    {
      severity: 'Minor',
      color: 'bg-yellow-100 text-yellow-800',
      examples: ['Off-topic posts', 'Duplicate content', 'Minor language issues'],
      consequences: ['Warning', 'Post removal', 'Temporary mute (1-3 days)']
    },
    {
      severity: 'Moderate',
      color: 'bg-orange-100 text-orange-800',
      examples: ['Persistent spam', 'Disrespectful behavior', 'Sharing unverified information'],
      consequences: ['Temporary suspension (1-7 days)', 'Content removal', 'Probation period']
    },
    {
      severity: 'Severe',
      color: 'bg-red-100 text-red-800',
      examples: ['Harassment', 'Discriminatory language', 'Doxxing', 'Financial scams'],
      consequences: ['Permanent ban', 'Account termination', 'Legal action if necessary']
    }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Enforcement Standards</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          We enforce our community guidelines fairly and consistently to maintain a safe space for all members.
        </p>
      </div>
      
      <Alert className="border-amber-200 bg-amber-50">
        <AlertTriangle className="h-4 w-4 text-amber-600" />
        <AlertDescription className="text-amber-800">
          <strong>Progressive Enforcement:</strong> We believe in education and second chances. 
          Most violations result in warnings and opportunities to learn, with escalation only for repeated or severe violations.
        </AlertDescription>
      </Alert>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {violations.map((violation, index) => (
          <Card key={index} className="shadow-lg">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2">
                {index === 0 && <Clock className="h-5 w-5 text-yellow-600" />}
                {index === 1 && <MessageCircle className="h-5 w-5 text-orange-600" />}
                {index === 2 && <Ban className="h-5 w-5 text-red-600" />}
                {violation.severity} Violations
              </CardTitle>
              <div className={`inline-block px-2 py-1 rounded text-xs font-medium ${violation.color}`}>
                {violation.severity}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Examples:</h4>
                <ul className="space-y-1">
                  {violation.examples.map((example, exampleIndex) => (
                    <li key={exampleIndex} className="text-sm text-gray-600">
                      • {example}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Typical Consequences:</h4>
                <ul className="space-y-1">
                  {violation.consequences.map((consequence, consequenceIndex) => (
                    <li key={consequenceIndex} className="text-sm text-gray-600">
                      • {consequence}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CommunityStandards;
