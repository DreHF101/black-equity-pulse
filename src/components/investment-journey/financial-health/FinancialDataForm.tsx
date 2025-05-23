
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MockFinancialData } from "../utils/mockDataGenerator";

interface FinancialDataFormProps {
  financialData: MockFinancialData;
  setFinancialData: React.Dispatch<React.SetStateAction<MockFinancialData>>;
  isCalculated: boolean;
  onCalculate: () => void;
  onRecalculate: () => void;
}

const FinancialDataForm = ({ 
  financialData, 
  setFinancialData, 
  isCalculated, 
  onCalculate, 
  onRecalculate 
}: FinancialDataFormProps) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="monthlyIncome">Monthly Income</Label>
          <Input
            id="monthlyIncome"
            type="number"
            placeholder="5000"
            value={financialData.monthlyIncome}
            onChange={(e) => setFinancialData(prev => ({ ...prev, monthlyIncome: e.target.value }))}
          />
        </div>
        <div>
          <Label htmlFor="monthlyExpenses">Monthly Expenses</Label>
          <Input
            id="monthlyExpenses"
            type="number"
            placeholder="3500"
            value={financialData.monthlyExpenses}
            onChange={(e) => setFinancialData(prev => ({ ...prev, monthlyExpenses: e.target.value }))}
          />
        </div>
        <div>
          <Label htmlFor="savings">Current Savings</Label>
          <Input
            id="savings"
            type="number"
            placeholder="15000"
            value={financialData.savings}
            onChange={(e) => setFinancialData(prev => ({ ...prev, savings: e.target.value }))}
          />
        </div>
        <div>
          <Label htmlFor="debt">Total Debt</Label>
          <Input
            id="debt"
            type="number"
            placeholder="25000"
            value={financialData.debt}
            onChange={(e) => setFinancialData(prev => ({ ...prev, debt: e.target.value }))}
          />
        </div>
        <div>
          <Label htmlFor="emergencyFund">Emergency Fund</Label>
          <Input
            id="emergencyFund"
            type="number"
            placeholder="10000"
            value={financialData.emergencyFund}
            onChange={(e) => setFinancialData(prev => ({ ...prev, emergencyFund: e.target.value }))}
          />
        </div>
        <div>
          <Label htmlFor="creditScore">Credit Score</Label>
          <Input
            id="creditScore"
            type="number"
            placeholder="720"
            value={financialData.creditScore}
            onChange={(e) => setFinancialData(prev => ({ ...prev, creditScore: e.target.value }))}
          />
        </div>
      </div>
      
      <div className="flex gap-4">
        <Button onClick={onCalculate} className="flex-1">
          Calculate Financial Health Score
        </Button>
        {isCalculated && (
          <Button onClick={onRecalculate} variant="outline" className="flex-1">
            Recalculate Financial Health Score
          </Button>
        )}
      </div>
    </div>
  );
};

export default FinancialDataForm;
