
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface Document {
  title: string;
  description: string;
  link: string;
}

interface InvestmentDocumentsProps {
  documents: Document[];
}

const InvestmentDocuments = ({ documents }: InvestmentDocumentsProps) => {
  if (!documents || documents.length === 0) return null;
  
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Investment Documents</CardTitle>
        <CardDescription>Essential documentation and resources</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {documents.map((doc, index) => (
            <div key={index} className="border-b pb-4 last:border-b-0 last:pb-0">
              <h3 className="font-medium mb-1">{doc.title}</h3>
              <p className="text-gray-600 mb-2">{doc.description}</p>
              <Button variant="outline" size="sm" asChild>
                <a href={doc.link} target="_blank" rel="noopener noreferrer">
                  Download Document
                </a>
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default InvestmentDocuments;
