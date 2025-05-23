
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import StartupCard from "@/components/investments/equity/StartupCard";
import { allStartups } from "@/data/startups";

const StartupList = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [industry, setIndustry] = useState("all");
  const [minInvestment, setMinInvestment] = useState(25);
  
  // Filter startups based on search, industry, and minimum investment
  const filteredStartups = allStartups.filter(startup => {
    const matchesSearch = startup.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         startup.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesIndustry = industry === "all" || startup.industry.toLowerCase() === industry.toLowerCase();
    const matchesInvestment = startup.minInvestment <= minInvestment;
    
    return matchesSearch && matchesIndustry && matchesInvestment;
  });
  
  return (
    <div className="max-w-6xl mx-auto">
      <Card className="p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="text-sm font-medium mb-1 block">Search</label>
            <Input 
              type="text"
              placeholder="Search startups"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div>
            <label className="text-sm font-medium mb-1 block">Industry</label>
            <Select value={industry} onValueChange={setIndustry}>
              <SelectTrigger>
                <SelectValue placeholder="Select industry" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="all">All Industries</SelectItem>
                  <SelectItem value="tech">Technology</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                  <SelectItem value="health">Healthcare</SelectItem>
                  <SelectItem value="education">Education</SelectItem>
                  <SelectItem value="retail">Retail</SelectItem>
                  <SelectItem value="food">Food & Beverage</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <div className="flex justify-between mb-1">
              <label className="text-sm font-medium">Max Investment</label>
              <span className="text-sm">${minInvestment}</span>
            </div>
            <Slider 
              defaultValue={[25]} 
              max={1000} 
              step={25}
              value={[minInvestment]}
              onValueChange={(value) => setMinInvestment(value[0])}
            />
            <div className="flex justify-between mt-1 text-xs text-gray-500">
              <span>$25</span>
              <span>$1,000</span>
            </div>
          </div>
        </div>
      </Card>
      
      {filteredStartups.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStartups.map((startup) => (
            <StartupCard key={startup.id} startup={startup} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10">
          <h3 className="text-xl font-medium mb-2">No startups found</h3>
          <p className="text-gray-500">Try adjusting your search criteria</p>
        </div>
      )}
    </div>
  );
};

export default StartupList;
