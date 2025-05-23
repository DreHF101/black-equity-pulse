
import { ArrowLeft } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';

interface InvestmentDetailHeaderProps {
  title: string;
  category: string;
  id: number;
}

const InvestmentDetailHeader = ({ title, category, id }: InvestmentDetailHeaderProps) => {
  return (
    <div className="mb-8">
      <Link to="/investments/all" className="flex items-center text-gray-600 hover:text-black mb-4">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to All Investments
      </Link>
      
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold">{title}</h1>
        <Badge className="w-fit">{category}</Badge>
      </div>
    </div>
  );
};

export default InvestmentDetailHeader;
