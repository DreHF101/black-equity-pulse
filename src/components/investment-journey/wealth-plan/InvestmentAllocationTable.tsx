
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AssessmentFormData } from "../types";

interface InvestmentAllocationTableProps {
  assessmentData: AssessmentFormData;
}

const InvestmentAllocationTable = ({ assessmentData }: InvestmentAllocationTableProps) => {
  const generateAllocationData = () => {
    const totalAmount = assessmentData.investmentAmount[0] || 1000;
    const riskLevel = assessmentData.riskTolerance;
    
    let allocations;
    if (riskLevel === 'conservative') {
      allocations = [
        { category: "Black-owned Banks", percentage: 30, amount: totalAmount * 0.3, risk: "Low" },
        { category: "Community Development", percentage: 25, amount: totalAmount * 0.25, risk: "Low" },
        { category: "Black Business Bonds", percentage: 20, amount: totalAmount * 0.2, risk: "Low" },
        { category: "Education Funds", percentage: 15, amount: totalAmount * 0.15, risk: "Medium" },
        { category: "Tech Startups", percentage: 10, amount: totalAmount * 0.1, risk: "High" }
      ];
    } else if (riskLevel === 'moderate') {
      allocations = [
        { category: "Black-owned Banks", percentage: 20, amount: totalAmount * 0.2, risk: "Low" },
        { category: "Community Development", percentage: 25, amount: totalAmount * 0.25, risk: "Low" },
        { category: "Black Business Equity", percentage: 25, amount: totalAmount * 0.25, risk: "Medium" },
        { category: "Tech Startups", percentage: 20, amount: totalAmount * 0.2, risk: "High" },
        { category: "Real Estate", percentage: 10, amount: totalAmount * 0.1, risk: "Medium" }
      ];
    } else {
      allocations = [
        { category: "Tech Startups", percentage: 35, amount: totalAmount * 0.35, risk: "High" },
        { category: "Black Business Equity", percentage: 30, amount: totalAmount * 0.3, risk: "High" },
        { category: "Community Development", percentage: 15, amount: totalAmount * 0.15, risk: "Low" },
        { category: "Real Estate", percentage: 15, amount: totalAmount * 0.15, risk: "Medium" },
        { category: "Black-owned Banks", percentage: 5, amount: totalAmount * 0.05, risk: "Low" }
      ];
    }
    
    return allocations;
  };

  const allocations = generateAllocationData();

  const getRiskBadgeColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'High': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Investment Allocation Strategy</CardTitle>
        <CardDescription>
          Personalized allocation based on your {assessmentData.riskTolerance} risk tolerance
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Investment Category</TableHead>
              <TableHead className="text-right">Percentage</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-center">Risk Level</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {allocations.map((allocation, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{allocation.category}</TableCell>
                <TableCell className="text-right">{allocation.percentage}%</TableCell>
                <TableCell className="text-right">${allocation.amount.toLocaleString()}</TableCell>
                <TableCell className="text-center">
                  <Badge className={getRiskBadgeColor(allocation.risk)}>
                    {allocation.risk}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default InvestmentAllocationTable;
