import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, FileText, Download, Eye } from "lucide-react";

const TermSheets = () => {
  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate(-1);
  };

  const termSheets = [
    {
      title: "Seed Round Term Sheet Template",
      description: "Standard term sheet for early-stage funding rounds",
      type: "Template",
      size: "2.3 MB",
      downloadUrl: "#",
      previewUrl: "#"
    },
    {
      title: "Series A Term Sheet Guide",
      description: "Comprehensive guide for Series A funding negotiations",
      type: "Guide",
      size: "1.8 MB",
      downloadUrl: "#",
      previewUrl: "#"
    },
    {
      title: "Convertible Note Term Sheet",
      description: "Template for convertible debt instruments",
      type: "Template",
      size: "1.2 MB",
      downloadUrl: "#",
      previewUrl: "#"
    },
    {
      title: "SAFE Agreement Template",
      description: "Simple Agreement for Future Equity template",
      type: "Legal Document",
      size: "890 KB",
      downloadUrl: "#",
      previewUrl: "#"
    }
  ];

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <div className="mb-8">
        <Button variant="outline" onClick={handleBackClick} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        
        <h1 className="text-4xl font-bold mb-4">Term Sheets & Legal Documents</h1>
        <p className="text-xl text-gray-600 max-w-4xl">
          Access essential legal documents and term sheet templates for investment deals and startup funding.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {termSheets.map((sheet, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="h-8 w-8 text-blue-600" />
                  <div>
                    <CardTitle className="text-lg">{sheet.title}</CardTitle>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        {sheet.type}
                      </span>
                      <span className="text-xs text-gray-500">{sheet.size}</span>
                    </div>
                  </div>
                </div>
              </div>
              <CardDescription>{sheet.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </Button>
                <Button size="sm" className="flex-1">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50">
        <CardHeader>
          <CardTitle className="text-blue-800">Need Legal Assistance?</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-blue-700 mb-6">
            These templates are provided for educational purposes. For actual investment deals, 
            we recommend consulting with qualified legal professionals who specialize in startup law.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild>
              <Link to="/legal-consultation">Find Legal Partners</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/investments?tab=education">More Resources</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TermSheets;
