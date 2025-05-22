
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Search, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { resources } from "@/components/investments/education/EducationData";

const AllTools = () => {
  const [searchTerm, setSearchTerm] = useState("");
  
  // Filter tools based on search term
  const filteredTools = resources.tools.filter(tool => 
    tool.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tool.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center mb-6">
          <Link to="/investments" className="mr-4">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-1 h-4 w-4" /> Back
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">Financial Tools</h1>
        </div>
        
        <div className="mb-8">
          <p className="text-gray-600 mb-4">
            Explore our collection of financial tools and calculators designed to help with budgeting, 
            investment planning, and wealth-building strategies tailored for the Black community.
          </p>
          
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search tools..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tool</TableHead>
                <TableHead className="w-1/3">Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTools.length > 0 ? (
                filteredTools.map((tool, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <a 
                        href={tool.url} 
                        className="flex items-start gap-3 hover:text-green-700"
                      >
                        <Wrench className="h-5 w-5 mt-0.5 flex-shrink-0" />
                        <span className="font-medium">{tool.title}</span>
                      </a>
                    </TableCell>
                    <TableCell className="text-sm text-gray-600">
                      {tool.description}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={2} className="text-center py-8 text-gray-500">
                    No tools found matching your search.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default AllTools;
