
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText, ChevronRight } from "lucide-react";

interface Document {
  name: string;
  url: string;
}

interface InvestmentDocumentsProps {
  documents?: Document[];
}

const InvestmentDocuments = ({ documents }: InvestmentDocumentsProps) => {
  if (!documents || documents.length === 0) return null;
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Documents</CardTitle>
        <CardDescription>Review these documents before investing</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {documents.map((doc, index) => (
            <li key={index}>
              <Link 
                to={doc.url} 
                className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-md border border-gray-100"
              >
                <div className="flex items-center">
                  <FileText className="h-5 w-5 text-gray-500 mr-3" />
                  <span>{doc.name}</span>
                </div>
                <ChevronRight className="h-4 w-4 text-gray-400" />
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

export default InvestmentDocuments;
