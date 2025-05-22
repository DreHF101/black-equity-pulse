
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { InvestmentOpportunity, investmentOpportunities } from "@/components/investments/InvestmentData";
import InvestmentDetailHeader from "@/components/investments/InvestmentDetailHeader";
import InvestmentOverview from "@/components/investments/InvestmentOverview";
import InvestmentSectors from "@/components/investments/InvestmentSectors";
import InvestmentDocuments from "@/components/investments/InvestmentDocuments";
import InvestmentSidebar from "@/components/investments/InvestmentSidebar";

const InvestmentDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [investment, setInvestment] = useState<InvestmentOpportunity | null>(null);

  useEffect(() => {
    if (id) {
      // Find the investment with the matching ID
      const foundInvestment = investmentOpportunities.find(
        (item) => item.id === parseInt(id)
      );
      setInvestment(foundInvestment || null);
    }
  }, [id]);

  if (!investment) {
    return (
      <div className="container mx-auto py-10 text-center">
        <h2 className="text-2xl font-bold">Investment opportunity not found</h2>
        <Button className="mt-4" asChild>
          <Link to="/investments">Back to Investments</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <InvestmentDetailHeader 
        title={investment.title}
        category={investment.category}
        id={investment.id}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <InvestmentOverview
            description={investment.fullDescription || investment.description}
            minInvestment={investment.minInvestment}
            projectedReturn={investment.projectedReturn}
            teamSize={investment.teamSize}
            duration={investment.duration}
          />

          <InvestmentSectors sectors={investment.sectors} />
          
          <InvestmentDocuments documents={investment.documents} />
        </div>

        <div className="lg:col-span-1">
          <InvestmentSidebar
            riskLevel={investment.riskLevel}
            investmentType={investment.investmentType}
            minInvestment={investment.minInvestment}
            projectedReturn={investment.projectedReturn}
          />
        </div>
      </div>
    </div>
  );
};

export default InvestmentDetails;
