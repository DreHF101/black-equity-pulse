
import { useState } from "react";
import StartupCard from "@/components/investments/equity/StartupCard";
import { allStartups } from "@/data/startups";
import InvestmentFilters from "@/components/investments/shared/InvestmentFilters";
import InvestmentGrid from "@/components/investments/shared/InvestmentGrid";
import NoResultsFound from "@/components/investments/shared/NoResultsFound";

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

  const resetFilters = () => {
    setSearchQuery("");
    setIndustry("all");
    setMinInvestment(25);
  };
  
  const categoryOptions = [
    { value: "all", label: "All Industries" },
    { value: "tech", label: "Technology" },
    { value: "finance", label: "Finance" },
    { value: "health", label: "Healthcare" },
    { value: "education", label: "Education" },
    { value: "retail", label: "Retail" },
    { value: "food", label: "Food & Beverage" },
  ];
  
  return (
    <div className="max-w-6xl mx-auto">
      <InvestmentFilters
        searchPlaceholder="Search startups"
        onSearchChange={setSearchQuery}
        categoryLabel="Industry"
        categoryOptions={categoryOptions}
        onCategoryChange={setIndustry}
        hasSlider={true}
        sliderLabel="Max Investment"
        sliderMin={25}
        sliderMax={1000}
        sliderStep={25}
        sliderDefaultValue={25}
        onSliderChange={setMinInvestment}
      />
      
      {filteredStartups.length > 0 ? (
        <InvestmentGrid columns={3}>
          {filteredStartups.map((startup) => (
            <StartupCard key={startup.id} startup={startup} />
          ))}
        </InvestmentGrid>
      ) : (
        <NoResultsFound resetFilters={resetFilters} />
      )}
    </div>
  );
};

export default StartupList;
