
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Search, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { resources } from "@/components/investments/education/EducationData";

const AllArticles = () => {
  const [searchTerm, setSearchTerm] = useState("");
  
  // Filter articles based on search term
  const filteredArticles = resources.articles.filter(article => 
    article.title.toLowerCase().includes(searchTerm.toLowerCase())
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
          <h1 className="text-3xl font-bold">Financial Education Articles</h1>
        </div>
        
        <div className="mb-8">
          <p className="text-gray-600 mb-4">
            Explore our collection of articles designed to help build financial literacy 
            and investment knowledge specifically tailored for the Black community.
          </p>
          
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search articles..."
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
                <TableHead>Article</TableHead>
                <TableHead className="w-24">Category</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredArticles.length > 0 ? (
                filteredArticles.map((article, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <a 
                        href={article.url} 
                        className="flex items-start gap-3 hover:text-green-700"
                      >
                        <FileText className="h-5 w-5 mt-0.5 flex-shrink-0" />
                        <span className="font-medium">{article.title}</span>
                      </a>
                    </TableCell>
                    <TableCell className="text-sm text-gray-500">
                      Investing
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={2} className="text-center py-8 text-gray-500">
                    No articles found matching your search.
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

export default AllArticles;
